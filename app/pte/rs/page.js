"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ITEMS_V5 from "./items-v5.json";
import ITEMS_V2 from "./items-v2.json";
import ITEMS_V3 from "./items-v3.json";

const ITEMS = [
  {
    "file": 1,
    "seq": 1,
    "text": "Each statement or observation needs thorough investigation and verification."
  },
  {
    "file": 1,
    "seq": 2,
    "text": "There is an urgent need for people to help clean up the environment."
  },
  {
    "file": 1,
    "seq": 3,
    "text": "Students are competing for every place in the computer courses."
  },
  {
    "file": 1,
    "seq": 4,
    "text": "They vary in attributes such as age, occupation and educational background."
  },
  {
    "file": 1,
    "seq": 5,
    "text": "The initial results are intriguing , however, statistically speaking they are insignificant."
  },
  {
    "file": 1,
    "seq": 6,
    "text": "I would like to have one cheese sandwich with white bread."
  },
  {
    "file": 1,
    "seq": 7,
    "text": "Global warming would mean flooded rivers, submerged sea coasts and disruption in agriculture."
  },
  {
    "file": 1,
    "seq": 8,
    "text": "Tutorials are held for two hours every Thursday during semester."
  },
  {
    "file": 1,
    "seq": 9,
    "text": "The minimum number of students we need to run the course is fifteen."
  },
  {
    "file": 1,
    "seq": 10,
    "text": "The student welfare officer can help with questions about exam techniques."
  },
  {
    "file": 1,
    "seq": 11,
    "text": "All the essential books and materials can be bought from this library."
  },
  {
    "file": 1,
    "seq": 12,
    "text": "Students can Change their courses during registration period."
  },
  {
    "file": 1,
    "seq": 13,
    "text": "He had a sore throat so I gave him my bottle of water and told him to keep it."
  },
  {
    "file": 1,
    "seq": 14,
    "text": "I still don't understand the meaning of last sentence."
  },
  {
    "file": 1,
    "seq": 15,
    "text": "The trial experiment is to increase the interests of the issue and the jurisdiction clause."
  },
  {
    "file": 1,
    "seq": 16,
    "text": "Since he’s lost his money, he couldn’t go to the restaurant."
  },
  {
    "file": 1,
    "seq": 17,
    "text": "Computer broke and did save my work."
  },
  {
    "file": 1,
    "seq": 18,
    "text": "All students are encouraged to vote in the forthcoming elections."
  },
  {
    "file": 1,
    "seq": 19,
    "text": "However we've lost the match."
  },
  {
    "file": 1,
    "seq": 20,
    "text": "everyone wanted to meet the artists and discuss the work they were interested in."
  },
  {
    "file": 2,
    "seq": 21,
    "text": "More female than male graduated from college last year."
  },
  {
    "file": 2,
    "seq": 22,
    "text": "Handsome faces and corrupt hearts act a large portion of the drama of human life."
  },
  {
    "file": 2,
    "seq": 23,
    "text": "Students are not allowed to bring materials in the library."
  },
  {
    "file": 2,
    "seq": 24,
    "text": "Everyone must evacuate the premises during the fire drill."
  },
  {
    "file": 2,
    "seq": 25,
    "text": "I am going to tell you everything I know in less than 10 minutes."
  },
  {
    "file": 2,
    "seq": 26,
    "text": "Many species have yet to be described by biologists."
  },
  {
    "file": 2,
    "seq": 27,
    "text": "The painter is well-known for his abstract period."
  },
  {
    "file": 2,
    "seq": 28,
    "text": "Let's look at the economic costs first."
  },
  {
    "file": 2,
    "seq": 29,
    "text": "Critical literature theory broaden interpretation."
  },
  {
    "file": 2,
    "seq": 30,
    "text": "Milk is often turned sour by a thunderstorm."
  },
  {
    "file": 2,
    "seq": 31,
    "text": "The lecture theatre one is located on the ground floor of the Pack Building."
  },
  {
    "file": 2,
    "seq": 32,
    "text": "I’m sorry for being late for today’s lecture."
  },
  {
    "file": 2,
    "seq": 33,
    "text": "Generally, consumers trust friends more than commercial information, such as advertisements."
  },
  {
    "file": 2,
    "seq": 34,
    "text": "The beast stands for evil and darkness."
  },
  {
    "file": 2,
    "seq": 35,
    "text": "The car he was riding crashed into a train."
  },
  {
    "file": 2,
    "seq": 36,
    "text": "Immortals and deities didn't have the capacity to care for others."
  },
  {
    "file": 2,
    "seq": 37,
    "text": "Parents should provide guidance and examples to children's values."
  },
  {
    "file": 2,
    "seq": 38,
    "text": "The tallest skyscrapers are known as supertall skyscrapers."
  },
  {
    "file": 2,
    "seq": 39,
    "text": "Do you think new developments in science often cause more problems than they solve?."
  },
  {
    "file": 2,
    "seq": 40,
    "text": "Loans are only available for international students."
  },
  {
    "file": 3,
    "seq": 41,
    "text": "A warm current without which it would be much cooler."
  },
  {
    "file": 3,
    "seq": 42,
    "text": "Most students are not eligible to claim housing benefits."
  },
  {
    "file": 3,
    "seq": 43,
    "text": "Tomorrow's lunch time seminar on nuclear engineering has been postponed."
  },
  {
    "file": 3,
    "seq": 44,
    "text": "There are a range of housing options near university students."
  },
  {
    "file": 3,
    "seq": 45,
    "text": "Diagnosis is not a single event, but an evolving process."
  },
  {
    "file": 3,
    "seq": 46,
    "text": "The atmosphere is very important to our lives, and we cannot live without it."
  },
  {
    "file": 3,
    "seq": 47,
    "text": "Economy department is located at the ground of the building."
  },
  {
    "file": 3,
    "seq": 48,
    "text": "The original Olympic Games were celebrated as religious festivals."
  },
  {
    "file": 3,
    "seq": 49,
    "text": "Elephants spend some of their sleeping time standing up and some of it laying down."
  },
  {
    "file": 3,
    "seq": 50,
    "text": "Absolutely, I don't think anyone should try to interfere with nature."
  },
  {
    "file": 3,
    "seq": 51,
    "text": "He was thought to be merely amusing himself with politics."
  },
  {
    "file": 3,
    "seq": 52,
    "text": "If little action is taken, we could experience energy shortages."
  },
  {
    "file": 3,
    "seq": 53,
    "text": "It is important to take gender into account when discussing these figures."
  },
  {
    "file": 3,
    "seq": 54,
    "text": "He's shown an interest in exciting new art movements."
  },
  {
    "file": 3,
    "seq": 55,
    "text": "Most people feel lonely at some point in their lives."
  },
  {
    "file": 3,
    "seq": 56,
    "text": "Disgust helps us to avoid diseases and viruses."
  },
  {
    "file": 3,
    "seq": 57,
    "text": "The university celebrated the Earth Day by planting trees."
  },
  {
    "file": 3,
    "seq": 58,
    "text": "Folk tales are passed orally from generation to generation."
  },
  {
    "file": 3,
    "seq": 59,
    "text": "Fish is for sport, meat is for surviving."
  },
  {
    "file": 3,
    "seq": 60,
    "text": "To be graded distinction at least 80% of the score is needed."
  },
  {
    "file": 4,
    "seq": 61,
    "text": "There are lots of people competing for the places in computer courses."
  },
  {
    "file": 4,
    "seq": 62,
    "text": "The problems that science solves far outweigh the problems that it may bring."
  },
  {
    "file": 4,
    "seq": 63,
    "text": "Many students are so scared of writing essays, because they never learned how."
  },
  {
    "file": 4,
    "seq": 64,
    "text": "What you don't know about writing is also a form of knowledge."
  },
  {
    "file": 4,
    "seq": 65,
    "text": "Most students were not able to attend Professor Green's seminar."
  },
  {
    "file": 4,
    "seq": 66,
    "text": "We could invest in effective public transport."
  },
  {
    "file": 4,
    "seq": 67,
    "text": "Our professor is hosting a business development conference."
  },
  {
    "file": 4,
    "seq": 68,
    "text": "And they might only breath twice an hour."
  },
  {
    "file": 4,
    "seq": 69,
    "text": "Hemoglobin carries oxygen from lungs to other parts of the body."
  },
  {
    "file": 4,
    "seq": 70,
    "text": "He started his tutorial presentation right on time."
  },
  {
    "file": 4,
    "seq": 71,
    "text": "This essay examined the use of computer in the science classroom."
  },
  {
    "file": 4,
    "seq": 72,
    "text": "The professor Jones, used to work in the World Bank."
  },
  {
    "file": 4,
    "seq": 73,
    "text": "Every stranger comes with an opportunity."
  },
  {
    "file": 4,
    "seq": 74,
    "text": "If you need help maybe I can give you a hand."
  },
  {
    "file": 4,
    "seq": 75,
    "text": "We should divide the assignment into three parts and work together."
  },
  {
    "file": 4,
    "seq": 76,
    "text": "A bucket list is a list of things you need to do before you die."
  },
  {
    "file": 4,
    "seq": 77,
    "text": "All the milk was drunk by the cat."
  },
  {
    "file": 4,
    "seq": 78,
    "text": "A study shows that the people's mood can be affected by news and weather reports."
  },
  {
    "file": 4,
    "seq": 79,
    "text": "Weather here is unpredictable."
  },
  {
    "file": 4,
    "seq": 80,
    "text": "Our group is meeting tomorrow in the library conference room."
  },
  {
    "file": 5,
    "seq": 81,
    "text": "He is not always in his office."
  },
  {
    "file": 5,
    "seq": 82,
    "text": "Public transport is the best way to travel to university."
  },
  {
    "file": 5,
    "seq": 83,
    "text": "Students are held accountable for adhering to established community standards."
  },
  {
    "file": 5,
    "seq": 84,
    "text": "Sydney is Australia's largest city, chief port and cultural center."
  },
  {
    "file": 5,
    "seq": 85,
    "text": "As a student union member, we can influence the change of the university."
  },
  {
    "file": 5,
    "seq": 86,
    "text": "Without doubt his primary motive was economic growth."
  },
  {
    "file": 5,
    "seq": 87,
    "text": "All necessary information is in assignment."
  },
  {
    "file": 5,
    "seq": 88,
    "text": "Let's meet after class to discuss these issues in more detail."
  },
  {
    "file": 5,
    "seq": 89,
    "text": "The research looked at the neighborhood cooperative schemes such as community gardens."
  },
  {
    "file": 5,
    "seq": 90,
    "text": "The department has a higher proportion of postgraduate students."
  },
  {
    "file": 5,
    "seq": 91,
    "text": "The boys walked down the road and their parents waved from the house."
  },
  {
    "file": 5,
    "seq": 92,
    "text": "The older equipment has been put at the back of the building."
  },
  {
    "file": 5,
    "seq": 93,
    "text": "I would like a cheese and tomato sandwich on white bread with orange juice."
  },
  {
    "file": 5,
    "seq": 94,
    "text": "To be graded distinction a score of least 80 % is needed."
  },
  {
    "file": 5,
    "seq": 95,
    "text": "Corporations have to be more and more focused on instituting higher labor standards."
  },
  {
    "file": 5,
    "seq": 96,
    "text": "The majority of the hardware we are using was built for a customer."
  },
  {
    "file": 5,
    "seq": 97,
    "text": "Facebook is one of the most popular websites in the World today."
  },
  {
    "file": 5,
    "seq": 98,
    "text": "Being a vegan means not eating any other meat."
  },
  {
    "file": 5,
    "seq": 99,
    "text": "Free campus tours run daily in summer for prospective students."
  },
  {
    "file": 5,
    "seq": 100,
    "text": "Our logbooks make up five percent of total marks."
  },
  {
    "file": 6,
    "seq": 101,
    "text": "The commission of funds supported among authorities has raised an argument."
  },
  {
    "file": 6,
    "seq": 102,
    "text": "Students with queries about this term's timetables must speak to their tutor immediately."
  },
  {
    "file": 6,
    "seq": 103,
    "text": "Does the university have an ice hockey team?."
  },
  {
    "file": 6,
    "seq": 104,
    "text": "There's an hourly bus service from the campus into town."
  },
  {
    "file": 6,
    "seq": 105,
    "text": "We will discuss these two pictures in next lecture."
  },
  {
    "file": 6,
    "seq": 106,
    "text": "Most of the assignments should be submitted on the same day."
  },
  {
    "file": 6,
    "seq": 107,
    "text": "When I was in school, I had many of the same problems you do now."
  },
  {
    "file": 6,
    "seq": 108,
    "text": "With a little effort anything can be accomplished."
  },
  {
    "file": 6,
    "seq": 109,
    "text": "Please sign your name here if you want to join the social club."
  },
  {
    "file": 6,
    "seq": 110,
    "text": "A formal decision to call off the search was made on Wednesday."
  },
  {
    "file": 6,
    "seq": 111,
    "text": "My friend gave me a lift because it was raining."
  },
  {
    "file": 6,
    "seq": 112,
    "text": "The crisis is still a pivotal element in any constitutional law course."
  },
  {
    "file": 6,
    "seq": 113,
    "text": "Now that the task is finished, let’s hear Helen’s theory."
  },
  {
    "file": 6,
    "seq": 114,
    "text": "Assignment should be submitted before the due date."
  },
  {
    "file": 6,
    "seq": 115,
    "text": "Company software has changed a lot in the last year."
  },
  {
    "file": 6,
    "seq": 116,
    "text": "Safety divers were ready to rescue anyone who became stuck."
  },
  {
    "file": 6,
    "seq": 117,
    "text": "The biggest health problem in many places is lack of exercise."
  },
  {
    "file": 6,
    "seq": 118,
    "text": "An interesting feature of the show is that the performers are so young-the youngest is only fourteen."
  },
  {
    "file": 6,
    "seq": 119,
    "text": "Adults need to have more sleeping time."
  },
  {
    "file": 6,
    "seq": 120,
    "text": "I would like to drastically decrease the amount of time it takes me to clean the house."
  },
  {
    "file": 7,
    "seq": 121,
    "text": "The resources are provided as links on the home page."
  },
  {
    "file": 7,
    "seq": 122,
    "text": "England is parliamentary democracy and constitutional monarchy."
  },
  {
    "file": 7,
    "seq": 123,
    "text": "The lighting quick creatures have been used for over 50 years."
  },
  {
    "file": 7,
    "seq": 124,
    "text": "Staying near the place of work saves precious hours every day."
  },
  {
    "file": 7,
    "seq": 125,
    "text": "Scientific Laws demand induction from facts and not deduction from dogmas."
  },
  {
    "file": 7,
    "seq": 126,
    "text": "Will those happy days ever be forgotten by you?."
  },
  {
    "file": 7,
    "seq": 127,
    "text": "The library is located at the other side of the campus behind the student center."
  },
  {
    "file": 7,
    "seq": 128,
    "text": "Please write your name on the essay cover sheet."
  },
  {
    "file": 7,
    "seq": 129,
    "text": "Please have copies of your seminar papers in the library a week in advance."
  },
  {
    "file": 7,
    "seq": 130,
    "text": "The results of the study underscored the discoveries form early detection."
  },
  {
    "file": 7,
    "seq": 131,
    "text": "During that period, heavy industry grew rapidly in the north of the country."
  },
  {
    "file": 7,
    "seq": 132,
    "text": "Your watches are fast, you need to reset them."
  },
  {
    "file": 7,
    "seq": 133,
    "text": "I used to have a cup of coffee with one sugar."
  },
  {
    "file": 7,
    "seq": 134,
    "text": "Hand in the assignments to other people in the line."
  },
  {
    "file": 7,
    "seq": 135,
    "text": "Essays should be typed with double spaces on the white paper."
  },
  {
    "file": 7,
    "seq": 136,
    "text": "We should take gender into account when analyzing the data."
  },
  {
    "file": 7,
    "seq": 137,
    "text": "Most of the visitors to the library are simply looking for hope and inspiration."
  },
  {
    "file": 7,
    "seq": 138,
    "text": "Cells are the smallest units of an organism."
  },
  {
    "file": 7,
    "seq": 139,
    "text": "In most cases quality products don't need much advertising."
  },
  {
    "file": 7,
    "seq": 140,
    "text": "University students pay a lot of money for their education."
  },
  {
    "file": 8,
    "seq": 141,
    "text": "No more than four people are allowed in the lab at once."
  },
  {
    "file": 8,
    "seq": 142,
    "text": "When I called his residence in the morning, he was still in bed."
  },
  {
    "file": 8,
    "seq": 143,
    "text": "I've had a very happy childhood so I sometimes forget that others haven't."
  },
  {
    "file": 8,
    "seq": 144,
    "text": "When we talk, we use tone and expressions to understand."
  },
  {
    "file": 8,
    "seq": 145,
    "text": "Sleep science is a very active area of research."
  },
  {
    "file": 8,
    "seq": 146,
    "text": "Science is knowledge of certain phenomena found under certain conditions."
  },
  {
    "file": 8,
    "seq": 147,
    "text": "A remarkable shrine with fetish idols was also discovered."
  },
  {
    "file": 8,
    "seq": 148,
    "text": "Conservation is the survival of future generations."
  },
  {
    "file": 8,
    "seq": 149,
    "text": "She sold all of her furniture, so she could afford to feed herself and her dog."
  },
  {
    "file": 8,
    "seq": 150,
    "text": "The country achieved its prosperity by opening the port for trade."
  },
  {
    "file": 8,
    "seq": 151,
    "text": "The chemistry building is still open during vacation."
  },
  {
    "file": 8,
    "seq": 152,
    "text": "Could you please pass the handouts along to the rest of people in your row?."
  },
  {
    "file": 8,
    "seq": 153,
    "text": "You should include your name and identification number in the registration form."
  },
  {
    "file": 8,
    "seq": 154,
    "text": "You need to give a better example to support your argument."
  },
  {
    "file": 8,
    "seq": 155,
    "text": "Evironment friendliness is a new category in which campuses are competing."
  },
  {
    "file": 8,
    "seq": 156,
    "text": "In consultation with your supervisor, your thesis is approved by the faculty committee."
  },
  {
    "file": 8,
    "seq": 157,
    "text": "If their aspiration are not achieved, they become gloomy."
  },
  {
    "file": 8,
    "seq": 158,
    "text": "Becoming a great leader is impossible without enthusiasm."
  },
  {
    "file": 8,
    "seq": 159,
    "text": "Before choosing your university course, you should consider your career."
  },
  {
    "file": 8,
    "seq": 160,
    "text": "Some details underlying the issue must be addressed first."
  },
  {
    "file": 9,
    "seq": 161,
    "text": "Do you know how to ride a snowboard?."
  },
  {
    "file": 9,
    "seq": 162,
    "text": "Newspapers around the world are reporting the stories of the president."
  },
  {
    "file": 9,
    "seq": 163,
    "text": "Is the hypothesis on black holes rendered moot as the explanation of gravity?."
  },
  {
    "file": 9,
    "seq": 164,
    "text": "Here is only example, but there are lots of others."
  },
  {
    "file": 9,
    "seq": 165,
    "text": "This part of session is not supported by documentation."
  },
  {
    "file": 9,
    "seq": 166,
    "text": "I've got a tutorial in an hour and I haven't had any time to prepare for it."
  },
  {
    "file": 9,
    "seq": 167,
    "text": "Students can avoid viruses by eating lots of fruits and vegetables."
  },
  {
    "file": 9,
    "seq": 168,
    "text": "The elephant is the largest land mammal."
  },
  {
    "file": 9,
    "seq": 169,
    "text": "The problem with it is that it fails to answer basic question."
  },
  {
    "file": 9,
    "seq": 170,
    "text": "Elephant is the largest land living mammal."
  },
  {
    "file": 9,
    "seq": 171,
    "text": "This part of the story is the story of my father."
  },
  {
    "file": 9,
    "seq": 172,
    "text": "Usually but not always reviews provide an unbiased source of information."
  },
  {
    "file": 9,
    "seq": 173,
    "text": "Parental expectations are a major cause of stress among students."
  },
  {
    "file": 9,
    "seq": 174,
    "text": "Having a shower before going to bed can help you sleep."
  },
  {
    "file": 9,
    "seq": 175,
    "text": "The registration for courses is open for new students."
  },
  {
    "file": 9,
    "seq": 176,
    "text": "Newspapers across the world are reporting stories of presidents."
  },
  {
    "file": 9,
    "seq": 177,
    "text": "Could you please prepare PowerPoint slides for tomorrow's meeting?."
  },
  {
    "file": 9,
    "seq": 178,
    "text": "Politicians can make better decisions if they listen to the public opinion."
  },
  {
    "file": 9,
    "seq": 179,
    "text": "It gradually spread to many places throughout Europe by the 1600s."
  },
  {
    "file": 9,
    "seq": 180,
    "text": "She is a specialist of the 18th century French literature."
  },
  {
    "file": 10,
    "seq": 181,
    "text": "Assignment will be due on Friday next week."
  },
  {
    "file": 10,
    "seq": 182,
    "text": "I really don't think so.Scientists should be free to do what they like."
  },
  {
    "file": 10,
    "seq": 183,
    "text": "The large number of forensic tests failed to find any substantial evidence."
  },
  {
    "file": 10,
    "seq": 184,
    "text": "America's foreign aid is 28 percent of GDP."
  },
  {
    "file": 10,
    "seq": 185,
    "text": "Parent should provide guidance and examples to children's values."
  },
  {
    "file": 10,
    "seq": 186,
    "text": "Care needs to be taken for vulnerable groups during the periods of turmoil."
  },
  {
    "file": 10,
    "seq": 187,
    "text": "Without doubt, his primary motive was economic growth."
  },
  {
    "file": 10,
    "seq": 188,
    "text": "I'd like to get a place of my own as soon as I can."
  },
  {
    "file": 10,
    "seq": 189,
    "text": "Despite their differences, all forms of life share the same characteristics."
  },
  {
    "file": 10,
    "seq": 190,
    "text": "We can't accept the assignment submitted after the due date on Friday."
  },
  {
    "file": 10,
    "seq": 191,
    "text": "Anyone who has a problem with their accommodation should speak to the welfare officer."
  },
  {
    "file": 10,
    "seq": 192,
    "text": "Please make sure all works follow the department deadlines."
  },
  {
    "file": 10,
    "seq": 193,
    "text": "No crop response more readily to the care of husbandry and skillful cultivation."
  },
  {
    "file": 10,
    "seq": 194,
    "text": "There is no guarantee that you will get your first choice."
  },
  {
    "file": 10,
    "seq": 195,
    "text": "You cannot complete your test at this rate of writing progress."
  },
  {
    "file": 10,
    "seq": 196,
    "text": "Introverts as well as extroverts can be inspiring managers."
  },
  {
    "file": 10,
    "seq": 197,
    "text": "Rules of breaks and lunchtime vary from one country to another."
  },
  {
    "file": 10,
    "seq": 198,
    "text": "It is confidence and it's an optimism that I now have."
  },
  {
    "file": 10,
    "seq": 199,
    "text": "A few trees fell down in our neighborhood during the storm last week."
  },
  {
    "file": 10,
    "seq": 200,
    "text": "In market, short time thought often lead to disaster."
  },
  {
    "file": 11,
    "seq": 201,
    "text": "A new report outlines ways in which cities should address transport issues."
  },
  {
    "file": 11,
    "seq": 202,
    "text": "In my free time, I would like to read books and newspapers."
  },
  {
    "file": 11,
    "seq": 203,
    "text": "Children, for example, are often exposed to negative role models at peer pressure."
  },
  {
    "file": 11,
    "seq": 204,
    "text": "In our consortium, students have access to 13 libraries."
  },
  {
    "file": 11,
    "seq": 205,
    "text": "The clear evidence between brain events and behavioral events is fascinating."
  },
  {
    "file": 11,
    "seq": 206,
    "text": "The medical center is located near the supermarket on North Street."
  },
  {
    "file": 11,
    "seq": 207,
    "text": "Organic food is growing without applying chemicals and no artificial additives."
  },
  {
    "file": 11,
    "seq": 208,
    "text": "The real reason for global hunger is not the lack of food, but poverty."
  },
  {
    "file": 11,
    "seq": 209,
    "text": "Do you know any family that needs help?."
  },
  {
    "file": 11,
    "seq": 210,
    "text": "The future of English is in the hands ofcountries where non-native speakers live."
  },
  {
    "file": 11,
    "seq": 211,
    "text": "My band-aid wasn't sticky any more so it fell off on the way to school."
  },
  {
    "file": 11,
    "seq": 212,
    "text": "In 1868 he became editor of the Dublin Review."
  },
  {
    "file": 11,
    "seq": 213,
    "text": "The Reference materials in the library can be borrowed for up to 3 hours."
  },
  {
    "file": 11,
    "seq": 214,
    "text": "The result of the study will be published next month."
  },
  {
    "file": 11,
    "seq": 215,
    "text": "Conservation is the survival of future generation."
  },
  {
    "file": 11,
    "seq": 216,
    "text": "The first person in space was from the Soviet Union."
  },
  {
    "file": 11,
    "seq": 217,
    "text": "The timetable will be posted on the website after the class starting."
  },
  {
    "file": 11,
    "seq": 218,
    "text": "A computer virus has destroyed all my files."
  },
  {
    "file": 11,
    "seq": 219,
    "text": "The hardest arithmetic to master is that which enables us to count our blessings."
  },
  {
    "file": 11,
    "seq": 220,
    "text": "If she doesn't speak the language, she will not sit around and wait for a translator."
  },
  {
    "file": 12,
    "seq": 221,
    "text": "The foundation of every state is the education of its youth."
  },
  {
    "file": 12,
    "seq": 222,
    "text": "Words can’t express how sad we are to hear your loss."
  },
  {
    "file": 12,
    "seq": 223,
    "text": "Sarah prepared an elaborate breakfast in the morning."
  },
  {
    "file": 12,
    "seq": 224,
    "text": "There will be an open book exam on Monday, the twenty-eighth."
  },
  {
    "file": 12,
    "seq": 225,
    "text": "Rules of breaks and lunch time vary from one company to another."
  },
  {
    "file": 12,
    "seq": 226,
    "text": "Despite the differences, all forms of lives share the same characteristics."
  },
  {
    "file": 12,
    "seq": 227,
    "text": "Market research surveys might be given by telephone, the internet or in person."
  },
  {
    "file": 12,
    "seq": 228,
    "text": "Things are there on the horizon."
  },
  {
    "file": 12,
    "seq": 229,
    "text": "Some people suggest a levy on junk food to discourage its consumption."
  },
  {
    "file": 12,
    "seq": 230,
    "text": "Students can download the materials on the website."
  },
  {
    "file": 12,
    "seq": 231,
    "text": "If you want to sell all your books, it must have a list of bibliography."
  },
  {
    "file": 12,
    "seq": 232,
    "text": "Information is being given to readers in a format that looks familiar."
  },
  {
    "file": 12,
    "seq": 233,
    "text": "Hand in the assignment to other people in the line."
  },
  {
    "file": 12,
    "seq": 234,
    "text": "The books reserved in the library can be borrowed for up to 3 hours."
  },
  {
    "file": 12,
    "seq": 235,
    "text": "Free people establish government to protect their rights."
  },
  {
    "file": 12,
    "seq": 236,
    "text": "I'm going to attend the briefing for students."
  },
  {
    "file": 12,
    "seq": 237,
    "text": "Students who selected two or three courses may need an extension."
  },
  {
    "file": 12,
    "seq": 238,
    "text": "I've always been interested in biology and physics."
  },
  {
    "file": 12,
    "seq": 239,
    "text": "People with active lifestyle are less likely to die early or to have major illness."
  },
  {
    "file": 12,
    "seq": 240,
    "text": "He need to talk to you about your industrial architecture class."
  },
  {
    "file": 13,
    "seq": 241,
    "text": "We acquire disgust through our genes and culture."
  },
  {
    "file": 13,
    "seq": 242,
    "text": "Exam results will be available next week from the course office."
  },
  {
    "file": 13,
    "seq": 243,
    "text": "The gallery has shown many Chinese paintings."
  },
  {
    "file": 13,
    "seq": 244,
    "text": "The new hypothesis needs to be tested."
  },
  {
    "file": 13,
    "seq": 245,
    "text": "Almost every representative of a new idea has to struggle and suffer similar difficulties."
  },
  {
    "file": 13,
    "seq": 246,
    "text": "Negative discourse continues to be predominantin discussion of gender."
  },
  {
    "file": 13,
    "seq": 247,
    "text": "And that creates difficult situations for people."
  },
  {
    "file": 13,
    "seq": 248,
    "text": "Remember keep the medicine in the fridge."
  },
  {
    "file": 13,
    "seq": 249,
    "text": "I have tried to keep up with the year's event."
  },
  {
    "file": 13,
    "seq": 250,
    "text": "Some teenagers in my schoole are not very well-behaved but fortunately all my friends are."
  },
  {
    "file": 13,
    "seq": 251,
    "text": "The university welcomes postgraduate students from all over the world."
  },
  {
    "file": 13,
    "seq": 252,
    "text": "He's showing his work at the London Gallery of Art."
  },
  {
    "file": 13,
    "seq": 253,
    "text": "I don’t think they support that version of the program anymore."
  },
  {
    "file": 13,
    "seq": 254,
    "text": "We don't have enough evidence to draw conclusions."
  },
  {
    "file": 13,
    "seq": 255,
    "text": "Studies suggest there may be a correlation between educational achievement and family size."
  },
  {
    "file": 13,
    "seq": 256,
    "text": "Fees, results, and schedules will be available online on the university website."
  },
  {
    "file": 13,
    "seq": 257,
    "text": "Very little of the work of today's knowledge firm is repetitive for mechanical."
  },
  {
    "file": 13,
    "seq": 258,
    "text": "The glass is not real solid, because it doesn't have crystal structure."
  },
  {
    "file": 13,
    "seq": 259,
    "text": "Public projects include mass transit, electricity networks and water utility."
  },
  {
    "file": 13,
    "seq": 260,
    "text": "But we have confirmed the date and planned the optional extra visits."
  },
  {
    "file": 14,
    "seq": 261,
    "text": "Organic food is grown without applying chemicals and the process is without artificial additives."
  },
  {
    "file": 14,
    "seq": 262,
    "text": "In 1830, periodicals appeared in large numbers in America."
  },
  {
    "file": 14,
    "seq": 263,
    "text": "She doesn't pay much attention to how she dresses."
  },
  {
    "file": 14,
    "seq": 264,
    "text": "This is orientation week for all the new students."
  },
  {
    "file": 14,
    "seq": 265,
    "text": "I don't agree with the author's point of view, but his presentation is good."
  },
  {
    "file": 14,
    "seq": 266,
    "text": "The maximum production of chocolate is in the U.S."
  },
  {
    "file": 14,
    "seq": 267,
    "text": "People who carry on eating junk food may suffer negative health consequences."
  },
  {
    "file": 14,
    "seq": 268,
    "text": "I could not save my work as my computer got crashed."
  },
  {
    "file": 14,
    "seq": 269,
    "text": "In spite of the lateness of the hour, the rest of us were far too hyper for sleep."
  },
  {
    "file": 14,
    "seq": 270,
    "text": "Animals with bigger size and strength can hunt easily."
  },
  {
    "file": 14,
    "seq": 271,
    "text": "One creates individual in Japan has made a similar protest for decades."
  },
  {
    "file": 14,
    "seq": 272,
    "text": "Would you pass the material text book on the table?."
  },
  {
    "file": 14,
    "seq": 273,
    "text": "He was a master printer and an artist of the first order."
  },
  {
    "file": 14,
    "seq": 274,
    "text": "The chief executive reads several new books every month."
  },
  {
    "file": 14,
    "seq": 275,
    "text": "You can find all the materials on the university website."
  },
  {
    "file": 14,
    "seq": 276,
    "text": "I don't like cheese tomato sandwich on white bread."
  },
  {
    "file": 14,
    "seq": 277,
    "text": "I’m quite aware of my own inadequacies."
  },
  {
    "file": 14,
    "seq": 278,
    "text": "Diagnosis is not a discrete or limited process."
  },
  {
    "file": 14,
    "seq": 279,
    "text": "Does the professor keep regular office hours?."
  },
  {
    "file": 14,
    "seq": 280,
    "text": "They say Professor Jones's lectures are always interesting, and funny."
  },
  {
    "file": 15,
    "seq": 281,
    "text": "Don’t forget to hand in your assignment by next Friday."
  },
  {
    "file": 15,
    "seq": 282,
    "text": "The inherent tension between these two features remains to be addressed."
  },
  {
    "file": 15,
    "seq": 283,
    "text": "The artist's early work was a good buy."
  },
  {
    "file": 15,
    "seq": 284,
    "text": "Our log books make up five percent of total marks."
  },
  {
    "file": 15,
    "seq": 285,
    "text": "Her knowledge of the forest is what he saved her life."
  },
  {
    "file": 15,
    "seq": 286,
    "text": "The director of gallery was grateful for the anonymous donation."
  },
  {
    "file": 15,
    "seq": 287,
    "text": "Cellular engineering strategies are highly desirable."
  },
  {
    "file": 15,
    "seq": 288,
    "text": "Give me a shout when you're ready to go."
  },
  {
    "file": 15,
    "seq": 289,
    "text": "Let's all meet at four, not three we agreed before."
  },
  {
    "file": 15,
    "seq": 290,
    "text": "Generally, students have unusual problems in school, you can pay by cash or using a credit card."
  },
  {
    "file": 15,
    "seq": 291,
    "text": "She had a great exhibition last year."
  },
  {
    "file": 15,
    "seq": 292,
    "text": "Nowadays persuasion is an important area of research within social psychology."
  },
  {
    "file": 15,
    "seq": 293,
    "text": "When I arrived the big dog barked because it was lonely."
  },
  {
    "file": 15,
    "seq": 294,
    "text": "He would yell if he was interrupted while painting."
  },
  {
    "file": 15,
    "seq": 295,
    "text": "To measure distance could take as much as three weeks."
  },
  {
    "file": 15,
    "seq": 296,
    "text": "I think it’s a shame that some foreign language teachers were able to graduate from college without ever having studied with a native speaker."
  },
  {
    "file": 15,
    "seq": 297,
    "text": "We would use his brushes in new and interesting ways."
  },
  {
    "file": 15,
    "seq": 298,
    "text": "We drove the car until the tank ran dry."
  },
  {
    "file": 15,
    "seq": 299,
    "text": "I used to have coffee with milk and one sugar."
  },
  {
    "file": 15,
    "seq": 300,
    "text": "The development was mainly included in chapter nine."
  },
  {
    "file": 16,
    "seq": 301,
    "text": "The pharmacy was closed when I went passed this morning."
  },
  {
    "file": 16,
    "seq": 302,
    "text": "The café will close soon but you can still access the snack machine which is running overnight."
  },
  {
    "file": 16,
    "seq": 303,
    "text": "Advertisements are all around us wherever we go whatever we do."
  },
  {
    "file": 16,
    "seq": 304,
    "text": "It is mostly important that don't rely on translation online."
  },
  {
    "file": 16,
    "seq": 305,
    "text": "The new professor used to work in a world bank."
  },
  {
    "file": 16,
    "seq": 306,
    "text": "Please do not bring food into the classroom."
  },
  {
    "file": 16,
    "seq": 307,
    "text": "Don’t forget to do a library tour on the first week of your semester."
  },
  {
    "file": 16,
    "seq": 308,
    "text": "The college welcomes postgraduate students from all over the world."
  },
  {
    "file": 16,
    "seq": 309,
    "text": "Most people dislike advertisements but appear to be influenced by them anyway."
  },
  {
    "file": 16,
    "seq": 310,
    "text": "It was the knowledge that his work was groundbreaking."
  },
  {
    "file": 16,
    "seq": 311,
    "text": "Natural selection is a very complex phenomenon and has baffled the smartest of brains."
  },
  {
    "file": 16,
    "seq": 312,
    "text": "Many of the most popular courses are available online."
  },
  {
    "file": 16,
    "seq": 313,
    "text": "Mary has nobody to talk with, but she doesn’t feel lonely."
  },
  {
    "file": 16,
    "seq": 314,
    "text": "In the past, students were required to complete two long written assignments."
  },
  {
    "file": 16,
    "seq": 315,
    "text": "The amount of sleep that adults need doesn't change as they get older."
  },
  {
    "file": 16,
    "seq": 316,
    "text": "After a long day at work, nothing is better than a good night's sleep."
  },
  {
    "file": 16,
    "seq": 317,
    "text": "A happy marriage is a long conversation that always seems too short."
  },
  {
    "file": 16,
    "seq": 318,
    "text": "Take your mobile with you in case you miss the bus."
  },
  {
    "file": 16,
    "seq": 319,
    "text": "There is a position available for a Junior Lecturer in Media Studies."
  },
  {
    "file": 16,
    "seq": 320,
    "text": "Applications for the course preferably have a preference over English or journalism."
  },
  {
    "file": 17,
    "seq": 321,
    "text": "Export trade finance companies or agencies also provide information and support for exportworking capital."
  },
  {
    "file": 17,
    "seq": 322,
    "text": "Basketball was created in 1891 by a physician in physical structure."
  },
  {
    "file": 17,
    "seq": 323,
    "text": "The coffee house menu featured coffee, sandwiches and toast."
  },
  {
    "file": 17,
    "seq": 324,
    "text": "I think we should get together over the weekend to discuss this assignment."
  },
  {
    "file": 17,
    "seq": 325,
    "text": "Would you like to videotape our lecture?."
  },
  {
    "file": 17,
    "seq": 326,
    "text": "Protective clothing must always be worn in the laboratory."
  },
  {
    "file": 17,
    "seq": 327,
    "text": "Interpreters are not readily available in this department."
  },
  {
    "file": 17,
    "seq": 328,
    "text": "The investigation aims to establish stains of the problem."
  },
  {
    "file": 17,
    "seq": 329,
    "text": "We do a lot less exercise than our ancestors did."
  },
  {
    "file": 17,
    "seq": 330,
    "text": "It is hard to anticipate all the characters that were in react."
  },
  {
    "file": 17,
    "seq": 331,
    "text": "At the 1830, periodicals appeared in large numbers in America."
  },
  {
    "file": 17,
    "seq": 332,
    "text": "The doctor was not here today."
  },
  {
    "file": 17,
    "seq": 333,
    "text": "Color bacteria thrive in warm water where the sanitation is poor."
  },
  {
    "file": 17,
    "seq": 334,
    "text": "Feelings of nerves are common to all university freshers."
  },
  {
    "file": 17,
    "seq": 335,
    "text": "First of all, courses are listed on our website before registration."
  },
  {
    "file": 17,
    "seq": 336,
    "text": "Many of his research objectives are driven by his natural curiosity and instincts."
  },
  {
    "file": 17,
    "seq": 337,
    "text": "Critical literature theory tends to broaden one’s perspective."
  },
  {
    "file": 17,
    "seq": 338,
    "text": "I spent my life really studying human beings."
  },
  {
    "file": 17,
    "seq": 339,
    "text": "The minimum mark for Distinction is no less than 75%."
  },
  {
    "file": 17,
    "seq": 340,
    "text": "You will find the economic section on the second floor of the library."
  },
  {
    "file": 18,
    "seq": 341,
    "text": "The lecture will deal with the influence of technology on music."
  },
  {
    "file": 18,
    "seq": 342,
    "text": "There's been far more research on conventional crime and far more data is available."
  },
  {
    "file": 18,
    "seq": 343,
    "text": "Don't forget to hand in your assignments by next Tuesday."
  },
  {
    "file": 18,
    "seq": 344,
    "text": "The college welcomes students from all over the world."
  },
  {
    "file": 18,
    "seq": 345,
    "text": "Unfortunately, the two most interesting economic electives clash on my timetable."
  },
  {
    "file": 18,
    "seq": 346,
    "text": "This lecture was meant to start at 10."
  },
  {
    "file": 18,
    "seq": 347,
    "text": "We require a large land mass to give more settled weather."
  },
  {
    "file": 18,
    "seq": 348,
    "text": "This article covers the who, where and when of the conflict."
  },
  {
    "file": 18,
    "seq": 349,
    "text": "The men’s and women’s unemployment rates reached the same level."
  },
  {
    "file": 18,
    "seq": 350,
    "text": "Most of the lectures begin promptly, so do not be late."
  },
  {
    "file": 18,
    "seq": 351,
    "text": "Detoxification of the contaminated sites is expensive and time consuming."
  },
  {
    "file": 18,
    "seq": 352,
    "text": "Often the point of advertisements is to raise awareness, rather than give information."
  },
  {
    "file": 18,
    "seq": 353,
    "text": "Good weather is the main ingredient of an enjoyable holiday."
  },
  {
    "file": 18,
    "seq": 354,
    "text": "Your enrollment information, results and fees will be available online."
  },
  {
    "file": 18,
    "seq": 355,
    "text": "Half of the marks in mathematics are allocated to the correct working."
  },
  {
    "file": 18,
    "seq": 356,
    "text": "She used to be an editor of the students' newspaper."
  },
  {
    "file": 18,
    "seq": 357,
    "text": "Many undergraduate students go back home to stay with their parents after graduation."
  },
  {
    "file": 18,
    "seq": 358,
    "text": "I had a sandwich and milk for my breakfast."
  },
  {
    "file": 18,
    "seq": 359,
    "text": "Target could raise the price on the remaining copies because of the increased demand."
  },
  {
    "file": 18,
    "seq": 360,
    "text": "The knight was gallant not only in war, but also in love."
  },
  {
    "file": 19,
    "seq": 361,
    "text": "In Europe, the political pressure is similar regarding globalization."
  },
  {
    "file": 19,
    "seq": 362,
    "text": "I am pleased to report that many topics have been involved in this lecture."
  },
  {
    "file": 19,
    "seq": 363,
    "text": "She likes swimming, even in winter."
  },
  {
    "file": 19,
    "seq": 364,
    "text": "On behalf of our department, I would like to thank you for your participation."
  },
  {
    "file": 19,
    "seq": 365,
    "text": "What will happen if there’s power failure now?."
  },
  {
    "file": 19,
    "seq": 366,
    "text": "Any text or references you make should be cited appropriately in the footnotes."
  },
  {
    "file": 19,
    "seq": 367,
    "text": "The nepotism in which the pope indulged is especially inexcusable."
  },
  {
    "file": 19,
    "seq": 368,
    "text": "Our university has strong partnerships with industry as well as collaborative relatonships with government bodies."
  },
  {
    "file": 19,
    "seq": 369,
    "text": "Exam results will be available next week on the course website."
  },
  {
    "file": 19,
    "seq": 370,
    "text": "A rapid transformation of existing conditions may lead to an economic crisis."
  },
  {
    "file": 19,
    "seq": 371,
    "text": "The biggest danger for food security is over-dependence on the single species of crops."
  },
  {
    "file": 19,
    "seq": 372,
    "text": "That country’s economy is primarily based on tourism."
  },
  {
    "file": 19,
    "seq": 373,
    "text": "Note-taking methods work great both on paper and digitally."
  },
  {
    "file": 19,
    "seq": 374,
    "text": "We didn't mean to ask him to do it because he cannot manage it."
  },
  {
    "file": 19,
    "seq": 375,
    "text": "There are many good methods that can be used."
  },
  {
    "file": 19,
    "seq": 376,
    "text": "These aquatic mammals are trained to patrol the coast."
  },
  {
    "file": 19,
    "seq": 377,
    "text": "Chocolate is used for beverages and confectionary."
  },
  {
    "file": 19,
    "seq": 378,
    "text": "That topic for discussion is usually related to the topic for speech."
  },
  {
    "file": 19,
    "seq": 379,
    "text": "The author expressed an idea that modern readers definitely cannot accept."
  },
  {
    "file": 19,
    "seq": 380,
    "text": "The vocabulary with particular meaning is jargon."
  },
  {
    "file": 20,
    "seq": 381,
    "text": "During the 1960s, several biologists made decisive contributions to the development of theoretical biology."
  },
  {
    "file": 20,
    "seq": 382,
    "text": "The computer viruses have destroyed all my files."
  },
  {
    "file": 20,
    "seq": 383,
    "text": "Don’t drink any alcohol even if you drive carefully."
  },
  {
    "file": 20,
    "seq": 384,
    "text": "The contradiction demonstrates a need for further research in this field."
  },
  {
    "file": 20,
    "seq": 385,
    "text": "Generally, consumers don't trust advertisements."
  },
  {
    "file": 20,
    "seq": 386,
    "text": "One of hardest things about starting University is finding your way around."
  },
  {
    "file": 20,
    "seq": 387,
    "text": "She used to be everywhere but she is missed today."
  },
  {
    "file": 20,
    "seq": 388,
    "text": "We often err when it comes to concentration and perception."
  },
  {
    "file": 20,
    "seq": 389,
    "text": "The current statistical evidence indicates the need of further research."
  },
  {
    "file": 20,
    "seq": 390,
    "text": "My house is in the northern part of the city."
  },
  {
    "file": 20,
    "seq": 391,
    "text": "It provides an opportunity to work with other disciplines."
  },
  {
    "file": 20,
    "seq": 392,
    "text": "He told me it was the most important assignment of all."
  },
  {
    "file": 20,
    "seq": 393,
    "text": "Eating too much can lead to many healthy problems."
  },
  {
    "file": 20,
    "seq": 394,
    "text": "Living organism adapt to changing environmental conditions."
  },
  {
    "file": 20,
    "seq": 395,
    "text": "Don't hesitate to ask if you have any questions."
  },
  {
    "file": 20,
    "seq": 396,
    "text": "I look for the day when a billion planets are populated with a billion people each."
  },
  {
    "file": 20,
    "seq": 397,
    "text": "Fatigue is a factor in the significant proportion of road accidents."
  },
  {
    "file": 20,
    "seq": 398,
    "text": "It’s the words of common occurrence that have different referential values."
  },
  {
    "file": 20,
    "seq": 399,
    "text": "Students are instructed to hand in their assignments by the end of this week."
  },
  {
    "file": 20,
    "seq": 400,
    "text": "It was evident that Prince Andrew was not interested in such abstract conversation."
  },
  {
    "file": 21,
    "seq": 401,
    "text": "There has been a rapid growth in the commercial market."
  },
  {
    "file": 21,
    "seq": 402,
    "text": "In the end, it's what people like to eat that's important."
  },
  {
    "file": 21,
    "seq": 403,
    "text": "The moms and dads all sat around drinking coffee and eating donuts."
  },
  {
    "file": 21,
    "seq": 404,
    "text": "With security and comfort came leisure, and the mind of early Man."
  },
  {
    "file": 21,
    "seq": 405,
    "text": "They worked hard for the test, however, they failed."
  },
  {
    "file": 21,
    "seq": 406,
    "text": "All source of materials must be included in your bibliography."
  },
  {
    "file": 21,
    "seq": 407,
    "text": "If they were older, they could go to the party."
  },
  {
    "file": 21,
    "seq": 408,
    "text": "Blurred visuals usually come when either we are in deep thoughts or are otherwise distracted."
  },
  {
    "file": 21,
    "seq": 409,
    "text": "The nearest automatic teller is in front of the anatomy labs."
  },
  {
    "file": 21,
    "seq": 410,
    "text": "Some of the worst accidents in history have been linked to sleep deprivation."
  },
  {
    "file": 21,
    "seq": 411,
    "text": "All I want to do is sit here and drink this bottle of wine with you."
  },
  {
    "file": 21,
    "seq": 412,
    "text": "Without the dialogue, we will keep repeating the same mistakes."
  },
  {
    "file": 21,
    "seq": 413,
    "text": "The well-known economist was supposed to reread the subscription before 8."
  },
  {
    "file": 21,
    "seq": 414,
    "text": "There is a workshop on the other side of the campus behind the library."
  },
  {
    "file": 21,
    "seq": 415,
    "text": "Even during leisure time you can hear attempts to persuade or influence."
  },
  {
    "file": 21,
    "seq": 416,
    "text": "If you are working after 11 O'clock, who will drive you home?."
  },
  {
    "file": 21,
    "seq": 417,
    "text": "The latest version of the operating system has many flaws."
  },
  {
    "file": 21,
    "seq": 418,
    "text": "We must not be discouraged by setbacks in life."
  },
  {
    "file": 21,
    "seq": 419,
    "text": "Extra seminar's to be scheduled to assist you with revision."
  },
  {
    "file": 21,
    "seq": 420,
    "text": "They can tutor other students who need help for the preparation of the course and the test."
  },
  {
    "file": 22,
    "seq": 421,
    "text": "Email increases the chances of miscommunication."
  },
  {
    "file": 22,
    "seq": 422,
    "text": "Meteorology is the accurate study of earth's atmosphere."
  },
  {
    "file": 22,
    "seq": 423,
    "text": "History is not a collection of dates and events."
  },
  {
    "file": 22,
    "seq": 424,
    "text": "Smoke from these contributed a great deal to the air pollution."
  },
  {
    "file": 22,
    "seq": 425,
    "text": "His tone tonight was nothing short of jealousy."
  },
  {
    "file": 22,
    "seq": 426,
    "text": "Well, words come out of the culture that they represent and they describe."
  },
  {
    "file": 22,
    "seq": 427,
    "text": "There is a welcome party for all new students each term."
  },
  {
    "file": 22,
    "seq": 428,
    "text": "The portfolio is due to the internal review office no later than Tuesday."
  },
  {
    "file": 22,
    "seq": 429,
    "text": "A verdict is required for the jurisdiction in the court."
  },
  {
    "file": 22,
    "seq": 430,
    "text": "Opposition to the government's tax policies was widespread across business sectors."
  },
  {
    "file": 22,
    "seq": 431,
    "text": "If you like to take notes you can, but there will be handouts."
  },
  {
    "file": 22,
    "seq": 432,
    "text": "Research has found that there is no correlation between diet and intelligence."
  },
  {
    "file": 22,
    "seq": 433,
    "text": "Please come to the next seminar properly prepared."
  },
  {
    "file": 22,
    "seq": 434,
    "text": "Are there any English magazines in this library?."
  },
  {
    "file": 22,
    "seq": 435,
    "text": "This semester we plan to specialize in educational psychology."
  },
  {
    "file": 22,
    "seq": 436,
    "text": "Higher numbers of patients were infected than during previous outbreaks of the illness."
  },
  {
    "file": 22,
    "seq": 437,
    "text": "I didn't agree with the author's argument, but his presentation is good."
  },
  {
    "file": 22,
    "seq": 438,
    "text": "Dr Green's office has been moved to the second floor of the building."
  },
  {
    "file": 22,
    "seq": 439,
    "text": "This hypothesis on black hole is rendered moot as the explanation of the explosion."
  },
  {
    "file": 22,
    "seq": 440,
    "text": "Companies need to satisfy customers' needs if they want to be successful."
  },
  {
    "file": 23,
    "seq": 441,
    "text": "Students' assignment should be submitted before the deadline."
  },
  {
    "file": 23,
    "seq": 442,
    "text": "Student should take advantages of the online resources before attending the lecture."
  },
  {
    "file": 23,
    "seq": 443,
    "text": "My name is James Gordon and i'm going to talk about socioeconomic problems today."
  },
  {
    "file": 23,
    "seq": 444,
    "text": "Make sure the financial director knows the full details of the pay agreement."
  },
  {
    "file": 23,
    "seq": 445,
    "text": "New technology has a role to play in innovation."
  },
  {
    "file": 23,
    "seq": 446,
    "text": "People get product information from advertisements, friends, family and product reviews."
  },
  {
    "file": 23,
    "seq": 447,
    "text": "This argument relies on huge advances in computer translation and speech recognition."
  },
  {
    "file": 23,
    "seq": 448,
    "text": "Meeting with mentors could be arranged for students who need additional help."
  },
  {
    "file": 23,
    "seq": 449,
    "text": "Vegans do not use any animal products."
  },
  {
    "file": 23,
    "seq": 450,
    "text": "The generic biology technology lab is located at the North Wing of the library."
  },
  {
    "file": 23,
    "seq": 451,
    "text": "Books which are overdue will incur daily fine."
  },
  {
    "file": 23,
    "seq": 452,
    "text": "I think the University’s main campus is closed."
  },
  {
    "file": 23,
    "seq": 453,
    "text": "There is a limited amount of department funding which is available for qualified students."
  },
  {
    "file": 23,
    "seq": 454,
    "text": "The largest department in this university is history department."
  },
  {
    "file": 23,
    "seq": 455,
    "text": "A renowned economist is selected to have a speech tonight at eight."
  },
  {
    "file": 23,
    "seq": 456,
    "text": "First of all, a lot of students don't even know how to type very fast."
  },
  {
    "file": 23,
    "seq": 457,
    "text": "This is a chance to take a risk, try something new and something that you like."
  },
  {
    "file": 23,
    "seq": 458,
    "text": "The ability to write clear, correct and concise is bigotry."
  },
  {
    "file": 23,
    "seq": 459,
    "text": "In the art galleries main hall there is a nice sculpture carved from stone."
  },
  {
    "file": 23,
    "seq": 460,
    "text": "All the assignments are based on class discussion."
  },
  {
    "file": 24,
    "seq": 461,
    "text": "The laboratory is located near the supermarket behind the campus."
  },
  {
    "file": 24,
    "seq": 462,
    "text": "It's unusual that the university should offer only one anthropology course."
  },
  {
    "file": 24,
    "seq": 463,
    "text": "Once more under the pressure of economic necessity, practice outstripped theory."
  },
  {
    "file": 24,
    "seq": 464,
    "text": "It's good for the environment and it's good for your electric bill."
  },
  {
    "file": 24,
    "seq": 465,
    "text": "Do analysts really think that producing energy is largely responsible for current environmental problems?."
  },
  {
    "file": 24,
    "seq": 466,
    "text": "We must hand in our assignments by the end of this week."
  },
  {
    "file": 24,
    "seq": 467,
    "text": "I have enough acreage and cattle to absorb some of the loss."
  },
  {
    "file": 24,
    "seq": 468,
    "text": "The seminar will now take place once a week on Tuesday."
  },
  {
    "file": 24,
    "seq": 469,
    "text": "Under normal conditions, markets will allocate resources efficiently."
  },
  {
    "file": 24,
    "seq": 470,
    "text": "In English, the month of the year is always capitalized."
  },
  {
    "file": 24,
    "seq": 471,
    "text": "Academics need to go outside the university gates and communicate with ordinary people."
  },
  {
    "file": 24,
    "seq": 472,
    "text": "The professor will be the latest speaker this evening."
  },
  {
    "file": 24,
    "seq": 473,
    "text": "Establishing and retaining intellectual leadership clearly takes strong management skills."
  },
  {
    "file": 24,
    "seq": 474,
    "text": "He studied for many years with the expert painter."
  },
  {
    "file": 24,
    "seq": 475,
    "text": "The flexibility is the key factor in this course this semester."
  },
  {
    "file": 24,
    "seq": 476,
    "text": "Marxism includes a theory of history with prescriptive prognoses for the future."
  },
  {
    "file": 24,
    "seq": 477,
    "text": "You can find the students service desk located on the ground floor of the whole building."
  },
  {
    "file": 24,
    "seq": 478,
    "text": "The verdict depends on which side was more convincing to the jury."
  },
  {
    "file": 24,
    "seq": 479,
    "text": "Put the knife and fork next to the spoon near the edge of the table."
  },
  {
    "file": 24,
    "seq": 480,
    "text": "Cities need to invest more money in road systems."
  },
  {
    "file": 25,
    "seq": 481,
    "text": "The final exam will test materials from what class covered in this term."
  },
  {
    "file": 25,
    "seq": 482,
    "text": "Americans eat more bananas than they eat any other fruit."
  },
  {
    "file": 25,
    "seq": 483,
    "text": "If I were an animal I'd be a lion."
  },
  {
    "file": 25,
    "seq": 484,
    "text": "Student resident’s accommodation hall is very close to the academic building in a walking distance."
  },
  {
    "file": 25,
    "seq": 485,
    "text": "The winter Olympics are only two months away with the start being made on 12th of February."
  },
  {
    "file": 25,
    "seq": 486,
    "text": "She told the faculty to be very supportive."
  },
  {
    "file": 25,
    "seq": 487,
    "text": "There will be a conference here next summer on using the web for academic research."
  },
  {
    "file": 25,
    "seq": 488,
    "text": "Advertisements have to appeal to people of different ages, socioeconomic groups and sexes."
  },
  {
    "file": 25,
    "seq": 489,
    "text": "His turn tonight was nothing short of jealousy."
  },
  {
    "file": 25,
    "seq": 490,
    "text": "Globalization has been overwhelming organization phenomenon."
  },
  {
    "file": 25,
    "seq": 491,
    "text": "History is not a simple collection of dates and events."
  },
  {
    "file": 25,
    "seq": 492,
    "text": "The aesthetic implications of the study have not yet been fully explored."
  },
  {
    "file": 25,
    "seq": 493,
    "text": "Anne has always read voraciously."
  },
  {
    "file": 25,
    "seq": 494,
    "text": "History is not the simple collection of dates and events."
  },
  {
    "file": 25,
    "seq": 495,
    "text": "The politics combine both the legislative and the political authorities."
  },
  {
    "file": 25,
    "seq": 496,
    "text": "Make sure you correctly cite all your sources."
  },
  {
    "file": 25,
    "seq": 497,
    "text": "My mission is to help people be happier and healthier."
  },
  {
    "file": 25,
    "seq": 498,
    "text": "Opposition leaders described the government's plan as farcical."
  },
  {
    "file": 25,
    "seq": 499,
    "text": "His body was pulped by the impact of the train."
  },
  {
    "file": 25,
    "seq": 500,
    "text": "You can get to the college by bus, train or car."
  }
];
const VERSION_CONFIG = {
  1: { collection: "rs-all-24-1", fileCount: 25, questionCount: 500, audioPrefix: "RS all 24 1 - ", items: ITEMS },
  2: { collection: "rs-all-24-2", fileCount: 25, questionCount: 500, audioPrefix: "RS all 24 2 - ", items: ITEMS_V2 },
  3: { collection: "rs-all-24-3", fileCount: 25, questionCount: 500, audioPrefix: "RS all 24 3 - ", items: ITEMS_V3 },
  5: { collection: "rs-ff-9-0", fileCount: 21, questionCount: 420, audioPrefix: "RS FF 9.0 ", items: ITEMS_V5 }
};
const VERSION_OPTIONS = [1, 2, 3, 4, 5];
const DB_NAME = "jarvis-rs-audio-v1";
const STORE_NAME = "audio";

function openAudioDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME, { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readAllAudio() {
  const db = await openAudioDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAll();
    request.onsuccess = () => { db.close(); resolve(request.result); };
    request.onerror = () => { db.close(); reject(request.error); };
  });
}

async function saveAudioFiles(records) {
  const db = await openAudioDb();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    records.forEach((record) => store.put(record));
    transaction.oncomplete = () => { db.close(); resolve(); };
    transaction.onerror = () => { db.close(); reject(transaction.error); };
  });
}

function loadMp3Encoder() {
  if (window.lamejs?.Mp3Encoder) return Promise.resolve(window.lamejs);
  if (window.__jarvisLameLoading) return window.__jarvisLameLoading;
  window.__jarvisLameLoading = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js";
    script.onload = () => window.lamejs?.Mp3Encoder ? resolve(window.lamejs) : reject(new Error("MP3 인코더를 불러오지 못했습니다."));
    script.onerror = () => reject(new Error("MP3 인코더를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요."));
    document.head.appendChild(script);
  });
  return window.__jarvisLameLoading;
}

async function encodeMp3(blob) {
  const lame = await loadMp3Encoder();
  const context = new AudioContext();
  try {
    const buffer = await context.decodeAudioData(await blob.arrayBuffer());
    const sampleRate = buffer.sampleRate;
    const encoder = new lame.Mp3Encoder(1, sampleRate, 96);
    const mono = new Float32Array(buffer.length);
    const left = buffer.getChannelData(0);
    const right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : null;
    for (let i = 0; i < buffer.length; i += 1) mono[i] = right ? (left[i] + right[i]) * 0.5 : left[i];
    const parts = [];
    const frameSize = 1152;
    for (let offset = 0; offset < mono.length; offset += frameSize) {
      const length = Math.min(frameSize, mono.length - offset);
      const pcm = new Int16Array(length);
      for (let i = 0; i < length; i += 1) {
        const value = Math.max(-1, Math.min(1, mono[offset + i]));
        pcm[i] = value < 0 ? value * 32768 : value * 32767;
      }
      const encoded = encoder.encodeBuffer(pcm);
      if (encoded.length) parts.push(new Uint8Array(encoded));
    }
    const tail = encoder.flush();
    if (tail.length) parts.push(new Uint8Array(tail));
    return { blob: new Blob(parts, { type: "audio/mpeg" }), duration: buffer.duration };
  } finally {
    await context.close();
  }
}

const css = `
  :root{color-scheme:dark;--bg:#0b0e13;--panel:#171d26;--panel2:#10161f;--line:#2b3645;--text:#eef3f8;--muted:#9aa7b8;--blue:#6ea8ff;--green:#62d394;--red:#ff8792}
  *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.55 Inter,Pretendard,"Noto Sans KR",system-ui,sans-serif}button,input{font:inherit}button{cursor:pointer;min-height:44px;border-radius:9px;font-weight:800}.rs-shell{max-width:1080px;margin:0 auto;padding:26px 20px 54px}.rs-top{display:flex;justify-content:space-between;gap:16px;align-items:center;margin-bottom:24px}.rs-back{color:var(--muted);text-decoration:none}.rs-top h1{margin:8px 0 2px;font-size:32px}.rs-sub{margin:0;color:var(--muted)}.rs-card{padding:22px;border:1px solid var(--line);border-radius:14px;background:var(--panel);margin:16px 0}.rs-title{display:flex;justify-content:space-between;gap:16px;align-items:flex-start}.rs-title h2{font-size:20px;margin:0}.rs-title p{margin:5px 0 0;color:var(--muted);font-size:14px}.rs-status{font-size:13px;color:var(--muted)}.rs-status.ready{color:var(--green)}.rs-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px}.rs-button{padding:9px 14px;border:1px solid var(--line);background:#202a37;color:var(--text)}.rs-button.primary{background:var(--green);border-color:var(--green);color:#10151d}.rs-button:disabled{opacity:.5;cursor:not-allowed}.rs-button.stop{background:#3a222a;color:#ffd7dc;border-color:#68414a}.rs-note{font-size:13px;color:var(--muted);margin:10px 0 0}.rs-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-top:18px}.rs-set{padding:13px 10px;text-align:left;border:1px solid var(--line);background:var(--panel2);color:var(--text)}.rs-set.selected{border-color:var(--blue);box-shadow:0 0 0 1px var(--blue) inset}.rs-set small{display:block;color:var(--muted);font-weight:500;margin-top:4px}.rs-meter{height:7px;background:#25303e;border-radius:99px;overflow:hidden;margin:18px 0}.rs-meter span{display:block;height:100%;background:var(--green);transition:width .2s}.rs-live{padding:18px;border:1px solid var(--line);border-radius:10px;background:var(--panel2);text-align:center;font-size:18px;font-weight:800;color:var(--blue)}.rs-live.recording{color:#ff9aa3}.rs-live.done{color:var(--green)}.rs-player{width:100%;margin-top:14px}.rs-list{display:grid;gap:8px;margin-top:14px}.rs-item{padding:10px 12px;border:1px solid var(--line);border-radius:8px;background:var(--panel2)}.rs-item b{color:var(--blue);margin-right:8px}.rs-review-panel{margin-top:18px;padding:18px;border:1px solid var(--line);border-radius:12px;background:var(--panel2)}.rs-review-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.rs-score-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:16px 0}.rs-score-box{display:flex;flex-direction:column;gap:5px;padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--panel)}.rs-score-box strong{font-size:22px;color:var(--blue)}.rs-score-box span{font-size:13px;color:var(--muted)}.rs-review-row{padding:12px;border:1px solid var(--line);border-radius:9px;background:var(--panel)}.rs-review-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.rs-review-head b{color:var(--blue)}.rs-review-head span{font-size:13px;color:var(--muted)}.rs-review-words{line-height:2}.rs-word{padding:1px 2px;border:0;border-radius:4px;background:transparent;color:var(--text);font:inherit;cursor:pointer}.rs-word:hover{background:#293749}.rs-word.is-correct{color:#ff5968;background:#3a2029;font-weight:800}.rs-word:disabled{cursor:default}.rs-small{font-size:13px;color:var(--muted)}.rs-badge{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:6px 10px;color:var(--muted);font-size:13px}.rs-version-controls{display:flex;flex-direction:column;align-items:flex-end;gap:10px}.rs-version-tabs{display:flex;gap:6px;flex-wrap:wrap}.rs-version-tab{min-height:38px;padding:6px 11px;border:1px solid var(--line);background:var(--panel2);color:var(--muted);border-radius:9px;font-weight:800;font-size:14px}.rs-version-tab.active{color:var(--text);border-color:var(--blue);background:#1c2b3e}.rs-version-tab:disabled:not(.active){opacity:.45;cursor:not-allowed}
  @media(max-width:700px){.rs-score-summary{grid-template-columns:1fr}.rs-review-panel{padding:14px}.rs-review-actions{margin-top:10px}.rs-shell{padding:16px 12px 36px}.rs-top{align-items:flex-start;flex-direction:column}.rs-top h1{font-size:27px}.rs-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.rs-card{padding:16px}.rs-title{display:block}.rs-badge{margin-top:9px}.rs-version-controls{align-items:flex-start}.rs-version-tabs{margin-top:10px}}
`;

export default function RsPage() {
  const [audioFiles, setAudioFiles] = useState({});
  const [selectedVersion, setSelectedVersion] = useState(1);
  const [selectedSet, setSelectedSet] = useState(1);
  const [status, setStatus] = useState("온라인 음원 저장소를 확인하는 중입니다.");
  const [phase, setPhase] = useState("20문항을 선택하고 녹음을 시작하세요.");
  const [isRecording, setIsRecording] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resultUrl, setResultUrl] = useState("");
  const [resultName, setResultName] = useState("");
  const [recordings, setRecordings] = useState([]);
  const [recordingsStatus, setRecordingsStatus] = useState("서버 녹음 목록을 확인하는 중입니다.");
  const [isUploading, setIsUploading] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [correctWords, setCorrectWords] = useState({});
  const [scoreLoadedKey, setScoreLoadedKey] = useState("");
  const inputRef = useRef(null);
  const audioRef = useRef(null);
  const contextRef = useRef(null);
  const recorderRef = useRef(null);
  const micRef = useRef(null);
  const sourceRef = useRef(null);
  const questionGainRef = useRef(null);
  const compressorRef = useRef(null);
  const micSourceRef = useRef(null);
  const micGainRef = useRef(null);
  const mixRef = useRef(null);
  const sourceUrlRef = useRef("");
  const runRef = useRef(false);
  const activeVersion = VERSION_CONFIG[selectedVersion];
  const SETS = Array.from({ length: activeVersion.fileCount }, (_, index) => index + 1);
  const setQuestions = useMemo(() => activeVersion.items.filter((item) => item.file === selectedSet).sort((a, b) => a.seq - b.seq), [activeVersion, selectedSet]);
  const scoreKey = `jarvis-rs-score-v1:${selectedVersion}:${selectedSet}`;
  const scoreReady = scoreLoadedKey === scoreKey;
  const displayedCorrectWords = scoreReady ? correctWords : {};
  const scoreRows = useMemo(() => setQuestions.map((item) => {
    const selected = new Set(displayedCorrectWords[item.seq] || []);
    return { item, words: item.text.trim().split(/\s+/), selected, correctCount: selected.size };
  }), [setQuestions, displayedCorrectWords]);
  const totalCorrectWords = scoreRows.reduce((total, row) => total + row.correctCount, 0);
  const questionsWithThreePlus = scoreRows.filter((row) => row.correctCount >= 3).length;
  const questionsWithFourPlus = scoreRows.filter((row) => row.correctCount >= 4).length;

  useEffect(() => {
    let saved = {};
    try {
      const parsed = JSON.parse(window.localStorage.getItem(scoreKey) || "{}");
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) saved = parsed;
    } catch {}
    setCorrectWords(saved);
    setScoreLoadedKey(scoreKey);
  }, [scoreKey]);

  useEffect(() => {
    if (scoreLoadedKey !== scoreKey) return;
    try { window.localStorage.setItem(scoreKey, JSON.stringify(correctWords)); } catch {}
  }, [scoreKey, scoreLoadedKey, correctWords]);

  function toggleCorrectWord(sequence, wordIndex) {
    setCorrectWords((current) => {
      const selected = current[sequence] || [];
      const next = selected.includes(wordIndex)
        ? selected.filter((index) => index !== wordIndex)
        : [...selected, wordIndex];
      return { ...current, [sequence]: next };
    });
  }

  function resetCurrentScore() {
    if (!window.confirm(`버전 ${selectedVersion} 세트 ${selectedSet}의 단어 체크를 모두 지울까요?`)) return;
    setCorrectWords({});
  }

  async function refreshSourceFiles(version = selectedVersion) {
    const config = VERSION_CONFIG[version];
    try {
      const response = await fetch(`/api/rs-source?collection=${encodeURIComponent(config.collection)}`, { cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "온라인 음원 목록을 불러오지 못했습니다.");
      const map = Object.fromEntries((data.files || []).map((file) => [file, { file, name: `${config.audioPrefix}${file}.mp3` }]));
      setAudioFiles(map);
      const count = Object.keys(map).length;
      setStatus(count === config.fileCount ? `${config.fileCount}개 음원이 준비됐습니다. 다른 기기에서도 재생할 수 있습니다.` : `${count}/${config.fileCount}개 음원이 있습니다. 버전 ${version} MP3 파일을 선택해 업로드해 주세요.`);
    } catch (error) {
      setStatus(error.message || "Google 로그인 후 온라인 음원을 불러올 수 있습니다.");
    }
  }

  async function refreshRecordings() {
    try {
      const response = await fetch("/api/rs-recordings", { cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "웹 저장소에 연결하지 못했습니다.");
      setRecordings(data.entries || []);
      setRecordingsStatus("Google 계정의 비공개 웹 저장소에 연결됐습니다.");
    } catch (error) {
      setRecordingsStatus(error.message || "Google 로그인 후 웹 녹음을 사용할 수 있습니다.");
    }
  }

  async function deleteRecording(id) {
    if (!window.confirm("이 RS 녹음을 웹 저장소에서 삭제할까요? 삭제한 파일은 복구할 수 없습니다.")) return;
    try {
      const response = await fetch("/api/rs-recordings", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "삭제하지 못했습니다.");
      setRecordings((current) => current.filter((entry) => entry.id !== id));
      setRecordingsStatus("녹음을 웹 저장소에서 삭제했습니다.");
    } catch (error) {
      setRecordingsStatus(error.message || "삭제하지 못했습니다.");
    }
  }

  function displayDate(value) {
    const match = String(value || "").match(/^(\d{4})(\d{2})(\d{2})$/);
    return match ? `${match[1]}-${match[2]}-${match[3]}` : value || "날짜 미상";
  }

  useEffect(() => {
    refreshRecordings();
    return () => {
      runRef.current = false;
      if (audioRef.current) audioRef.current.pause();
      if (micRef.current) micRef.current.getTracks().forEach((track) => track.stop());
      if (contextRef.current) contextRef.current.close().catch(() => {});
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
      if (resultUrl.startsWith("blob:")) URL.revokeObjectURL(resultUrl);
    };
  }, []);

  useEffect(() => {
    setAudioFiles({});
    refreshSourceFiles(selectedVersion);
  }, [selectedVersion]);

  async function importFolder(event) {
    const files = Array.from(event.target.files || []);
    const records = [];
    for (const file of files) {
      const match = file.name.match(/(?:-|\s)(\d+)\.mp3$/i);
      if (!match) continue;
      const fileNumber = Number(match[1]);
      if (fileNumber >= 1 && fileNumber <= activeVersion.fileCount) records.push({ id: `set-${fileNumber}`, file: fileNumber, name: file.name, blob: file });
    }
    if (!records.length) {
      setStatus(`선택한 파일에서 버전 ${selectedVersion}의 번호가 있는 MP3를 찾지 못했습니다.`);
      return;
    }
    try {
      let uploaded = 0;
      for (const record of records.sort((a, b) => a.file - b.file)) {
        const response = await fetch("/api/rs-source", {
          method: "POST",
          headers: { "Content-Type": "audio/mpeg", "x-rs-collection": activeVersion.collection, "x-rs-file": String(record.file) },
          body: record.blob
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || `음원 ${record.file}번 업로드에 실패했습니다.`);
        uploaded += 1;
        setStatus(`${uploaded}/${records.length}개 음원을 버전 ${selectedVersion} 온라인 저장소에 업로드했습니다.`);
      }
      await refreshSourceFiles(selectedVersion);
    } catch (error) {
      setStatus(`온라인 음원 업로드 실패: ${error.message || "로그인 상태와 인터넷 연결을 확인해 주세요."}`);
    }
    event.target.value = "";
  }

  function stopAndFinish() {
    runRef.current = false;
    if (audioRef.current) audioRef.current.pause();
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") recorder.stop();
    setIsRecording(false);
    setPhase("녹음을 MP3로 정리하는 중입니다…");
  }

  async function startSession() {
    if (!audioFiles[selectedSet]) {
      setStatus(`세트 ${selectedSet} 음원이 없습니다. 먼저 음원 폴더를 불러오세요.`);
      return;
    }
    if (setQuestions.length !== 20) {
      setStatus(`엑셀 문항 ${setQuestions.length}개를 찾았습니다. 이 세트는 20문항인지 확인이 필요합니다.`);
      return;
    }
    try {
      if (resultUrl.startsWith("blob:")) URL.revokeObjectURL(resultUrl);
      setResultUrl("");
      setResultName("");
      setProgress(0);
      setShowAnswers(false);
      setPhase("마이크 권한을 확인하는 중입니다…");
      const mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      micRef.current = mic;
      const context = contextRef.current || new AudioContext();
      contextRef.current = context;
      await context.resume();
      const audio = audioRef.current;
      if (!sourceRef.current) {
        sourceRef.current = context.createMediaElementSource(audio);
        questionGainRef.current = context.createGain();
        questionGainRef.current.gain.value = 0.82;
        sourceRef.current.connect(questionGainRef.current);
        questionGainRef.current.connect(context.destination);
      }
      const micSource = context.createMediaStreamSource(mic);
      const micGain = context.createGain();
      micGain.gain.value = 1;
      const mix = context.createMediaStreamDestination();
      const compressor = context.createDynamicsCompressor();
      compressor.threshold.value = -6;
      compressor.knee.value = 0;
      compressor.ratio.value = 12;
      compressor.attack.value = 0.003;
      compressor.release.value = 0.12;
      questionGainRef.current.connect(compressor);
      micSource.connect(micGain);
      micGain.connect(compressor);
      compressor.connect(mix);
      micSourceRef.current = micSource;
      micGainRef.current = micGain;
      mixRef.current = mix;
      compressorRef.current = compressor;
      const mimeType = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((type) => MediaRecorder.isTypeSupported(type));
      const recorder = new MediaRecorder(mix.stream, mimeType ? { mimeType } : undefined);
      const chunks = [];
      const recordingSet = selectedSet;
      let expectedDuration = 0;
      recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = async () => {
        try {
          const mixedBlob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
          const encoded = await encodeMp3(mixedBlob);
          const mp3 = encoded.blob;
          const url = URL.createObjectURL(mp3);
          const name = `RS_V${selectedVersion}_${String(recordingSet).padStart(2, "0")}_${new Date().toISOString().slice(0, 10)}.mp3`;
          setResultUrl(url);
          setResultName(name);
          setShowAnswers(true);
          if (expectedDuration > 0 && encoded.duration < expectedDuration * 0.85) {
            setRecordingsStatus(`녹음 길이(${Math.round(encoded.duration)}초)가 원본 음원(${Math.round(expectedDuration)}초)보다 너무 짧아 웹 저장을 건너뛰었습니다. MP3를 다운로드한 뒤 다시 녹음해 주세요.`);
            setPhase("녹음 파일이 너무 짧아 저장하지 않았습니다. 아래 MP3 길이를 확인해 주세요.");
            return;
          }
          setIsUploading(true);
          setRecordingsStatus("MP3를 Google 계정의 비공개 웹 저장소에 올리는 중입니다.");
          setPhase("20문항 녹음 완료 · 웹 저장 중입니다…");
          try {
            const upload = await fetch("/api/rs-recordings", {
              method: "POST",
              headers: { "Content-Type": "audio/mpeg", "x-rs-set": String(recordingSet), "x-rs-version": String(selectedVersion) },
              body: mp3
            });
            const payload = await upload.json().catch(() => ({}));
            if (!upload.ok) throw new Error(payload.error || "서버 저장에 실패했습니다.");
            const entry = payload.recording;
            const remoteUrl = `/api/rs-recordings?id=${encodeURIComponent(entry.id)}`;
            setResultUrl(remoteUrl);
            setRecordings((current) => [entry, ...current.filter((item) => item.id !== entry.id)]);
            setRecordingsStatus("녹음 MP3가 계정의 비공개 웹 저장소에 저장됐습니다.");
            setPhase("저장 완료 · 다른 기기에서도 Google 로그인 후 들을 수 있습니다.");
            URL.revokeObjectURL(url);
          } catch (error) {
            setRecordingsStatus(error.message || "웹 저장에 실패했습니다.");
            setPhase("녹음은 완료됐지만 웹 저장에 실패했습니다. MP3를 다운로드해 주세요.");
          } finally {
            setIsUploading(false);
          }
        } catch (error) {
          setPhase(`MP3 변환 실패: ${error.message || "녹음은 브라우저 형식으로 완료되었습니다."}`);
        } finally {
          if (micRef.current) micRef.current.getTracks().forEach((track) => track.stop());
          micRef.current = null;
          micSourceRef.current?.disconnect();
          micGainRef.current?.disconnect();
          compressorRef.current?.disconnect();
          if (compressorRef.current && questionGainRef.current) questionGainRef.current.disconnect(compressorRef.current);
          if (compressorRef.current && micGainRef.current) micGainRef.current.disconnect(compressorRef.current);
          micSourceRef.current = null;
          micGainRef.current = null;
          mixRef.current = null;
          compressorRef.current = null;
          recorderRef.current = null;
        }
      };
      recorderRef.current = recorder;
      // A single finalized recording avoids truncated decoding of fragmented WebM timeslice chunks.
      recorder.start();
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
      sourceUrlRef.current = `/api/rs-source?collection=${encodeURIComponent(activeVersion.collection)}&file=${selectedSet}`;
      audio.src = sourceUrlRef.current;
      audio.currentTime = 0;
      audio.onended = () => {
        if (!runRef.current) return;
        expectedDuration = Number.isFinite(audio.duration) ? audio.duration : 0;
        setProgress(100);
        setPhase("20문항 완료. MP3를 만드는 중입니다…");
        stopAndFinish();
      };
      audio.ontimeupdate = () => {
        if (audio.duration) setProgress(Math.min(99, Math.round((audio.currentTime / audio.duration) * 100)));
      };
      runRef.current = true;
      setIsRecording(true);
      setPhase(`세트 ${selectedSet} 재생 및 녹음 중 · 끝까지 들으면 자동 저장됩니다.`);
      await audio.play();
    } catch (error) {
      runRef.current = false;
      setIsRecording(false);
      if (recorderRef.current?.state !== "inactive") recorderRef.current?.stop();
      if (micRef.current) micRef.current.getTracks().forEach((track) => track.stop());
      setPhase(`시작하지 못했습니다: ${error.message || "마이크 권한과 브라우저 설정을 확인해 주세요."}`);
    }
  }

  function selectVersion(version) {
    if (isRecording || !VERSION_CONFIG[version]) return;
    setSelectedVersion(version);
    setSelectedSet(1);
    if (resultUrl.startsWith("blob:")) URL.revokeObjectURL(resultUrl);
    setResultUrl("");
    setResultName("");
    setAudioFiles({});
    setProgress(0);
    setShowAnswers(false);
    setPhase("버전을 선택했습니다. 세트를 고르고 연습을 시작하세요.");
  }

  function selectSet(number) {
    if (isRecording) return;
    setSelectedSet(number);
    if (resultUrl.startsWith("blob:")) URL.revokeObjectURL(resultUrl);
    setResultUrl("");
    setResultName("");
    setProgress(0);
    setShowAnswers(false);
    setPhase("20문항을 선택하고 녹음을 시작하세요.");
  }

  return <main className="rs-shell"><style>{css}</style>
    <header className="rs-top"><div><a className="rs-back" href="/">← Jarvis 홈</a><h1>Repeat Sentence</h1><p className="rs-sub">문제 음원과 답변을 한 번에 녹음해 세트별 MP3로 복습합니다.</p></div><div className="rs-version-controls"><div className="rs-version-tabs" aria-label="RS 버전 선택">{VERSION_OPTIONS.map((version) => <button key={version} type="button" className={`rs-version-tab ${version === selectedVersion ? "active" : ""}`} onClick={() => selectVersion(version)} disabled={!VERSION_CONFIG[version] || isRecording} aria-pressed={version === selectedVersion} title={VERSION_CONFIG[version] ? `버전 ${version}` : `버전 ${version} 자료 준비 중`}>버전 {version}</button>)}</div><span className="rs-badge">{activeVersion.questionCount}문항 · {activeVersion.fileCount}세트</span></div></header>
    <section className="rs-card"><div className="rs-title"><div><h2>음원 준비 · 버전 {selectedVersion}</h2><p>버전 {selectedVersion}의 MP3 {activeVersion.fileCount}개를 비공개 저장소에 올리면 로그인한 다른 기기에서도 재생할 수 있습니다.</p></div><span className={`rs-status ${Object.keys(audioFiles).length === activeVersion.fileCount ? "ready" : ""}`}>{status}</span></div>
      <div className="rs-row"><input ref={inputRef} type="file" accept="audio/mpeg,.mp3" multiple onChange={importFolder} aria-label="RS 음원 파일 선택"/><span className="rs-small">버전 {selectedVersion}의 MP3 파일을 선택해 업로드하세요. 기존 버전 음원은 별도로 보관됩니다.</span></div>
    </section>
    <section className="rs-card"><div className="rs-title"><div><h2>세트 선택</h2><p>한 번 녹음하면 선택한 20문항 전체가 하나의 MP3가 됩니다.</p></div><span className="rs-badge">세트 {selectedSet} · {setQuestions.length}문항</span></div>
      <div className="rs-grid">{SETS.map((number) => <button key={number} type="button" className={`rs-set ${number === selectedSet ? "selected" : ""}`} onClick={() => selectSet(number)} disabled={isRecording}>세트 {number}<small>{audioFiles[number] ? "음원 준비됨" : "음원 없음"}</small></button>)}</div>
    </section>
    <section className="rs-card"><div className="rs-title"><div><h2>20문항 연속 연습</h2><p>녹음된 원래 답변 텀에 말하세요. 문제 음원과 마이크 입력을 섞어 실제 MP3로 만듭니다.</p></div><span className="rs-badge">마이크 권한 필요</span></div>
      <div className="rs-meter"><span style={{ width: `${progress}%` }} /></div><div className={`rs-live ${isRecording ? "recording" : resultUrl ? "done" : ""}`} aria-live="polite">{isRecording ? `● 녹음 중 · 세트 ${selectedSet}` : phase}</div>
      <div className="rs-row">{!isRecording ? <button type="button" className="rs-button primary" onClick={startSession} disabled={!audioFiles[selectedSet]}>세트 {selectedSet} 녹음 시작</button> : <button type="button" className="rs-button stop" onClick={stopAndFinish}>녹음 종료하고 저장</button>}
        <span className="rs-small">완료 후 파일에는 읽어주는 음원과 내 답변이 함께 담깁니다.</span></div>
      <audio ref={audioRef} className="rs-player" controls hidden />
      {resultUrl && <div className="rs-card" style={{ marginTop: 18, marginBottom: 0 }}><div className="rs-title"><div><h2>세트 녹음 완료</h2><p>{resultName}</p></div><a className="rs-button primary" href={resultUrl.startsWith("/api/") ? `${resultUrl}&download=1` : resultUrl} download={resultName} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}>MP3 다운로드</a></div><audio className="rs-player" controls src={resultUrl} /><p className="rs-note">{isUploading ? "비공개 웹 저장소에 업로드 중입니다…" : recordingsStatus}</p></div>}
      <div className="rs-review-panel">
        <div className="rs-title">
          <div><h2>문장별 정답 체크</h2><p>녹음을 들으며 맞게 말한 단어를 눌러 주세요. 다시 누르면 표시가 해제됩니다.</p></div>
          <div className="rs-review-actions"><span className="rs-badge">버전 {selectedVersion} · 세트 {selectedSet}</span><button type="button" className="rs-button" onClick={() => setShowAnswers((value) => !value)}>{showAnswers ? "문장 숨기기" : "20문장 체크 열기"}</button></div>
        </div>
        {showAnswers && <>
          <div className="rs-score-summary" aria-live="polite">
            <div className="rs-score-box"><strong>{totalCorrectWords}</strong><span>맞은 단어 총합</span></div>
            <div className="rs-score-box"><strong>{questionsWithThreePlus} / 20</strong><span>3개 이상 맞힌 문제</span></div>
            <div className="rs-score-box"><strong>{questionsWithFourPlus} / 20</strong><span>4개 이상 맞힌 문제</span></div>
          </div>
          <div className="rs-list rs-review-list">{scoreRows.map((row) => <div className="rs-review-row" key={row.item.seq}>
            <div className="rs-review-head"><b>문항 {row.item.seq}</b><span>{row.correctCount}개</span></div>
            <div className="rs-review-words">{row.words.map((word, wordIndex) => <span key={wordIndex}>{wordIndex > 0 ? " " : ""}<button type="button" className={`rs-word ${row.selected.has(wordIndex) ? "is-correct" : ""}`} aria-pressed={row.selected.has(wordIndex)} disabled={!scoreReady} title={row.selected.has(wordIndex) ? "정답 표시 해제" : "맞게 말한 단어로 표시"} onClick={() => toggleCorrectWord(row.item.seq, wordIndex)}>{word}</button></span>)}</div>
          </div>)}</div>
          <p className="rs-small">체크 내용은 이 브라우저에 자동 저장됩니다. 새 녹음을 다시 채점하려면 체크 초기화를 눌러 주세요.</p>
          <button type="button" className="rs-button" onClick={resetCurrentScore}>체크 초기화</button>
        </>}
      </div>
    </section>
    <section className="rs-card"><div className="rs-title"><div><h2>웹에 저장된 녹음</h2><p>같은 Google 계정으로 로그인하면 다른 기기에서도 재생할 수 있습니다.</p></div><button type="button" className="rs-button" onClick={refreshRecordings}>목록 새로고침</button></div><p className="rs-note">{recordingsStatus}</p>{recordingsStatus.includes("Google 로그인") && <a className="rs-button" href="/api/auth/signin?callbackUrl=%2Fpte%2Frs" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Google 로그인</a>}{recordings.length === 0 ? <p className="rs-note">아직 저장된 녹음이 없습니다.</p> : <div className="rs-list">{recordings.map((entry) => <div className="rs-item" key={entry.id}><div className="rs-title"><b>버전 {entry.version || 1} · 세트 {entry.set} · {displayDate(entry.date)}</b><button type="button" className="rs-button" onClick={() => deleteRecording(entry.id)}>삭제</button></div><audio className="rs-player" controls preload="none" src={`/api/rs-recordings?id=${encodeURIComponent(entry.id)}`} /><div className="rs-row"><a className="rs-button" href={`/api/rs-recordings?id=${encodeURIComponent(entry.id)}&download=1`} download={`RS_V${entry.version || 1}_${String(entry.set).padStart(2, "0")}_${displayDate(entry.date)}.mp3`} style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}>MP3 다운로드</a><span className="rs-small">{entry.size ? `${(entry.size / 1024 / 1024).toFixed(2)} MB` : ""}</span></div></div>)}</div>}</section>
    <p className="rs-note">헤드셋 사용을 권장합니다. 원본 음원과 녹음 MP3는 모두 비공개 온라인 저장소에 저장되며, Google 로그인 후 다른 기기에서도 사용할 수 있습니다.</p>
  </main>;
}
