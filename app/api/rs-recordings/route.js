import { randomUUID } from "node:crypto";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const BUCKET = "pte-rs-recordings";
const MAX_FILE_BYTES = 4 * 1024 * 1024;
const noStore = { "Cache-Control": "private, no-store" };
const json = (data, status = 200) => Response.json(data, { status, headers: noStore });
const validOrigin = (request) => request.headers.get("origin") === new URL(request.url).origin;

async function getContext() {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email?.trim().toLowerCase();
  if (!email) return { error: json({ error: "웹 녹음 저장은 Google 로그인 후 사용할 수 있습니다." }, 401) };
  const projectUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!projectUrl || !serviceKey) return { error: json({ error: "녹음 저장소 설정을 확인할 수 없습니다." }, 503) };
  return {
    email,
    storageUrl: `${projectUrl}/storage/v1`,
    headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` }
  };
}

async function ensureBucket(context) {
  const headers = { ...context.headers, "Content-Type": "application/json" };
  const check = await fetch(`${context.storageUrl}/bucket/${BUCKET}`, { headers: context.headers, cache: "no-store", signal: AbortSignal.timeout(10000) });
  if (check.ok) return;
  const checkDetails = await check.clone().json().catch(() => ({}));
  const missingBucket = check.status === 404 || (
    check.status === 400 &&
    (checkDetails.code === "NoSuchBucket" ||
      checkDetails.error === "Bucket not found" ||
      checkDetails.message === "Bucket not found" ||
      JSON.stringify(checkDetails).includes("NoSuchBucket"))
  );
  if (!missingBucket) throw new Error("녹음 저장소를 확인하지 못했습니다.");
  const create = await fetch(`${context.storageUrl}/bucket`, {
    method: "POST",
    headers,
    body: JSON.stringify({ id: BUCKET, name: BUCKET, public: false, file_size_limit: MAX_FILE_BYTES, allowed_mime_types: ["audio/mpeg"] }),
    signal: AbortSignal.timeout(10000)
  });
  if (create.ok || create.status === 409) return;
  throw new Error("비공개 녹음 저장소를 만들지 못했습니다.");
}

const encodePath = (value) => value.split("/").map(encodeURIComponent).join("/");
const validId = (value) => typeof value === "string" && /^rs-(?:v[1235]-)?set-(?:[1-9]|1[0-9]|2[0-5])-\d{8}-[0-9a-f-]{36}\.mp3$/i.test(value);

async function listFiles(context) {
  const response = await fetch(`${context.storageUrl}/object/list/${BUCKET}`, {
    method: "POST",
    headers: { ...context.headers, "Content-Type": "application/json" },
    body: JSON.stringify({ prefix: `${context.email}/`, limit: 100, offset: 0, sortBy: { column: "created_at", order: "desc" } }),
    cache: "no-store",
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error("저장된 녹음 목록을 불러오지 못했습니다.");
  const files = await response.json();
  return files.filter((file) => validId(file.name)).map((file) => {
    const match = file.name.match(/^rs-(?:v([1235])-)?set-(\d+)-(\d{8})-/i);
    return { id: file.name, version: Number(match?.[1] || 1), set: Number(match?.[2] || 0), date: match?.[3] || "", size: Number(file.metadata?.size || 0), created_at: file.created_at || null };
  });
}

export async function GET(request) {
  const context = await getContext();
  if (context.error) return context.error;
  try {
    await ensureBucket(context);
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return json({ entries: await listFiles(context) });
    if (!validId(id)) return json({ error: "녹음 파일 주소가 올바르지 않습니다." }, 400);
    const path = encodePath(`${context.email}/${id}`);
    const response = await fetch(`${context.storageUrl}/object/authenticated/${BUCKET}/${path}`, {
      headers: context.headers,
      cache: "no-store",
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) return json({ error: response.status === 404 ? "녹음 파일을 찾지 못했습니다." : "녹음 파일을 재생하지 못했습니다." }, response.status === 404 ? 404 : 502);
    const download = new URL(request.url).searchParams.get("download") === "1";
    const responseHeaders = new Headers({
      "Content-Type": "audio/mpeg",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${id}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff"
    });
    const contentLength = response.headers.get("content-length");
    if (contentLength) responseHeaders.set("Content-Length", contentLength);
    return new Response(response.body, { headers: responseHeaders });
  } catch (error) {
    return json({ error: error.message || "녹음 저장소에 연결하지 못했습니다." }, 502);
  }
}

export async function POST(request) {
  if (!validOrigin(request)) return json({ error: "허용되지 않은 요청입니다." }, 403);
  const context = await getContext();
  if (context.error) return context.error;
  const setNumber = Number(request.headers.get("x-rs-set"));
  const version = Number(request.headers.get("x-rs-version") || 1);
  const maxSet = version === 5 ? 21 : [1, 2, 3].includes(version) ? 25 : 0;
  if (!Number.isInteger(setNumber) || setNumber < 1 || setNumber > maxSet) return json({ error: "RS 버전과 세트 번호를 확인해 주세요." }, 400);
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_FILE_BYTES) return json({ error: "파일이 4MB를 넘습니다." }, 413);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("audio/mpeg")) return json({ error: "MP3 녹음 파일만 저장할 수 있습니다." }, 415);
  try {
    const data = await request.arrayBuffer();
    if (!data.byteLength || data.byteLength > MAX_FILE_BYTES) return json({ error: "MP3 파일 크기를 확인해 주세요." }, 413);
    await ensureBucket(context);
    const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
    const id = `rs-v${version}-set-${setNumber}-${date}-${randomUUID()}.mp3`;
    const path = encodePath(`${context.email}/${id}`);
    const response = await fetch(`${context.storageUrl}/object/${BUCKET}/${path}`, {
      method: "POST",
      headers: { ...context.headers, "Content-Type": "audio/mpeg", "x-upsert": "false" },
      body: data,
      signal: AbortSignal.timeout(25000)
    });
    if (!response.ok) return json({ error: "MP3를 서버에 저장하지 못했습니다." }, 502);
    return json({ recording: { id, version, set: setNumber, date, size: data.byteLength } }, 201);
  } catch (error) {
    return json({ error: error.message || "MP3를 서버에 저장하지 못했습니다." }, 502);
  }
}

export async function DELETE(request) {
  if (!validOrigin(request)) return json({ error: "허용되지 않은 요청입니다." }, 403);
  const context = await getContext();
  if (context.error) return context.error;
  let body;
  try { body = await request.json(); } catch { return json({ error: "잘못된 요청입니다." }, 400); }
  if (!validId(body?.id)) return json({ error: "녹음 파일 주소가 올바르지 않습니다." }, 400);
  try {
    const response = await fetch(`${context.storageUrl}/object/${BUCKET}`, {
      method: "DELETE",
      headers: { ...context.headers, "Content-Type": "application/json" },
      body: JSON.stringify({ prefixes: [`${context.email}/${body.id}`] }),
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) return json({ error: "녹음 파일을 삭제하지 못했습니다." }, 502);
    return json({ deleted: true });
  } catch {
    return json({ error: "녹음 저장소에 연결하지 못했습니다." }, 502);
  }
}
