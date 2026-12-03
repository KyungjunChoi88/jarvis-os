import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const BUCKET = "pte-rs-source";
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const COLLECTION_LIMITS = { "rs-all-24-1": 25, "rs-all-24-2": 25, "rs-all-24-3": 25, "rs-ff-9-0": 21 };
const DEFAULT_COLLECTION = "rs-all-24-1";
const noStore = { "Cache-Control": "private, no-store" };
const json = (data, status = 200) => Response.json(data, { status, headers: noStore });

async function getContext() {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email?.trim().toLowerCase();
  if (!email) return { error: json({ error: "RS 음원은 Google 로그인 후 사용할 수 있습니다." }, 401) };
  const projectUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!projectUrl || !serviceKey) return { error: json({ error: "음원 저장소 설정을 확인할 수 없습니다." }, 503) };
  return { storageUrl: `${projectUrl}/storage/v1`, headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` } };
}

async function ensureBucket(context) {
  const check = await fetch(`${context.storageUrl}/bucket/${BUCKET}`, { headers: context.headers, cache: "no-store", signal: AbortSignal.timeout(10000) });
  if (check.ok) return;
  if (check.status !== 404) throw new Error("RS 음원 저장소를 확인하지 못했습니다.");
  const create = await fetch(`${context.storageUrl}/bucket`, {
    method: "POST",
    headers: { ...context.headers, "Content-Type": "application/json" },
    body: JSON.stringify({ id: BUCKET, name: BUCKET, public: false, file_size_limit: MAX_FILE_BYTES, allowed_mime_types: ["audio/mpeg"] }),
    signal: AbortSignal.timeout(10000)
  });
  if (create.ok || create.status === 409) return;
  throw new Error("비공개 RS 음원 저장소를 만들지 못했습니다.");
}

const encodePath = (value) => value.split("/").map(encodeURIComponent).join("/");
const validFile = (value, collection) => Number.isInteger(Number(value)) && Number(value) >= 1 && Number(value) <= (COLLECTION_LIMITS[collection] || 0);

export async function GET(request) {
  const context = await getContext();
  if (context.error) return context.error;
  try {
    await ensureBucket(context);
    const url = new URL(request.url);
    const collection = url.searchParams.get("collection") || DEFAULT_COLLECTION;
    if (!COLLECTION_LIMITS[collection]) return json({ error: "등록되지 않은 RS 음원 세트입니다." }, 404);
    const file = url.searchParams.get("file");
    if (!file) {
      const response = await fetch(`${context.storageUrl}/object/list/${BUCKET}`, {
        method: "POST",
        headers: { ...context.headers, "Content-Type": "application/json" },
        body: JSON.stringify({ prefix: `${collection}/`, limit: 100, offset: 0, sortBy: { column: "name", order: "asc" } }),
        cache: "no-store",
        signal: AbortSignal.timeout(15000)
      });
      if (!response.ok) throw new Error("온라인 RS 음원 목록을 불러오지 못했습니다.");
      const files = await response.json();
      return json({ collection, files: files.map((item) => item.name.match(/^file-(\d+)\.mp3$/i)).filter(Boolean).map((match) => Number(match[1])).filter((file) => validFile(file, collection)).sort((a, b) => a - b) });
    }
    if (!validFile(file, collection)) return json({ error: "RS 음원 번호가 올바르지 않습니다." }, 400);
    const path = encodePath(`${collection}/file-${Number(file)}.mp3`);
    const headers = { ...context.headers };
    const range = request.headers.get("range");
    if (range) headers.Range = range;
    const response = await fetch(`${context.storageUrl}/object/authenticated/${BUCKET}/${path}`, { headers, cache: "no-store", signal: AbortSignal.timeout(20000) });
    if (!response.ok) return json({ error: response.status === 404 ? "해당 온라인 음원을 찾지 못했습니다." : "RS 음원을 재생하지 못했습니다." }, response.status === 404 ? 404 : 502);
    const responseHeaders = new Headers({ "Content-Type": "audio/mpeg", "Content-Disposition": `inline; filename="RS-${Number(file)}.mp3"`, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "Accept-Ranges": "bytes" });
    for (const name of ["content-length", "content-range"]) { const value = response.headers.get(name); if (value) responseHeaders.set(name, value); }
    return new Response(response.body, { status: response.status, headers: responseHeaders });
  } catch (error) {
    return json({ error: error.message || "RS 음원 저장소에 연결하지 못했습니다." }, 502);
  }
}

export async function POST(request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return json({ error: "허용되지 않은 요청입니다." }, 403);
  const context = await getContext();
  if (context.error) return context.error;
  const collection = request.headers.get("x-rs-collection");
  const file = Number(request.headers.get("x-rs-file"));
  if (!COLLECTION_LIMITS[collection] || !validFile(file, collection)) return json({ error: "음원 세트나 파일 번호를 확인해 주세요." }, 400);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("audio/mpeg")) return json({ error: "MP3 파일만 업로드할 수 있습니다." }, 415);
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_FILE_BYTES) return json({ error: "음원 파일이 5MB를 넘습니다." }, 413);
  try {
    const data = await request.arrayBuffer();
    if (!data.byteLength || data.byteLength > MAX_FILE_BYTES) return json({ error: "MP3 파일 크기를 확인해 주세요." }, 413);
    await ensureBucket(context);
    const path = encodePath(`${collection}/file-${file}.mp3`);
    const response = await fetch(`${context.storageUrl}/object/${BUCKET}/${path}`, {
      method: "POST",
      headers: { ...context.headers, "Content-Type": "audio/mpeg", "x-upsert": "true" },
      body: data,
      signal: AbortSignal.timeout(25000)
    });
    if (!response.ok) return json({ error: `음원 ${file}번을 온라인 저장소에 올리지 못했습니다.` }, 502);
    return json({ uploaded: file }, 201);
  } catch (error) {
    return json({ error: error.message || "RS 음원을 업로드하지 못했습니다." }, 502);
  }
}
