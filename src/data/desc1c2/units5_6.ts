import { Question } from '../../types';
import { makeCloze, makeMcq, makeTf } from './builders';

// ============================================================================
// UNIT 5: FUTURE TIME (GRAMMAR) — Exercises A–K
// ============================================================================

const unit5Questions: Question[] = [
  // Exercise A: Circle correct (or both)
  ...(
    [
      ["Sonia looks like she's ______ asleep any minute!", ['falling', 'going to fall', 'Both are correct'], 1],
      ["When I leave school, I'm ______ a journalist.", ['being', 'going to be', 'Both are correct'], 1],
      ["When Jake's got his degree, he's ______ to drama school for a year.", ['going', 'going to go', 'Both are correct'], 2],
      ["Watch out or you're ______ into trouble!", ['getting', 'going to get', 'Both are correct'], 1],
      ["When are they ______ that they have to improve their customer service?", ['realising', 'going to realise', 'Both are correct'], 1],
      ["When are you ______ a branch in Littlehampton?", ['opening', 'going to open', 'Both are correct'], 2],
      ["It sounds like we're not ______ a sales conference this year.", ['having', 'going to have', 'Both are correct'], 2],
      ["I think house prices are ______ in about six months.", ['falling', 'going to fall', 'Both are correct'], 1],
      ["Why is Tony ______ for that position? He's not qualified at all.", ['applying', 'going to apply', 'Both are correct'], 2],
      ["We're ______ this in detail in the next meeting.", ['discussing', 'going to discuss', 'Both are correct'], 2],
      ["I'm pretty sure that building's ______ knocked down next week.", ['being', 'going to be', 'Both are correct'], 2],
      ["There's no doubt the events of the last few days are ______ written about by future historians.", ['being', 'going to be', 'Both are correct'], 1],
      ["You're not ______ in your resignation tomorrow, are you?", ['handing', 'going to hand', 'Both are correct'], 2],
      ["Fiona and Jerry aren't ______ arrogant when they release their CD, are they?", ['becoming', 'going to become', 'Both are correct'], 1],
      ["The airline industry's ______ to cut costs in the near future.", ['having', 'going to have', 'Both are correct'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u5-a-${i + 1}`, 'u5', `Exercise A #${i + 1}`, 'Present continuous vs be going to', q, 'Choose the correct phrase (or Both if both are correct).', opts, idx, undefined, 'medium')
  ),

  // Exercise B: Circle correct (or both)
  ...(
    [
      ["I can't come to the beach this weekend, I'm afraid, as ______ my grandparents.", ["we'll visit", "we're visiting", 'Both are correct'], 1],
      ["The Prime Minister ______ all of your questions in due course.", ['will answer', 'is answering', 'Both are correct'], 0],
      ["What time ______?", ['does your plane arrive', 'is your plane arriving', 'Both are correct'], 2],
      ["______ after the neighbours' kids tomorrow evening so I can't come bowling.", ["I'll look", "I'm looking", 'Both are correct'], 1],
      ["______ we move on to the next item on the agenda now?", ['Shall', 'Will', 'Both are correct'], 0],
      ["'I don't feel well at all.' '______ be sick?'", ['Are you going to', 'Will you', 'Both are correct'], 0],
      ["The last bus ______ at midnight.", ['leaves', 'is leaving', 'Both are correct'], 2],
      ["Karen, ______ I give you a hand with that report?", ['shall', 'will', 'Both are correct'], 0],
      ["I'm afraid ______ time to finish all this work today.", ["I'm not having", "I won't have", 'Both are correct'], 1],
      ["When ______ get round to having new business cards printed?", ['does she', 'is she going to', 'Both are correct'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u5-b-${i + 1}`, 'u5', `Exercise B #${i + 1}`, 'Future forms choice', q, 'Choose the correct phrase (or Both if both are correct).', opts, idx, undefined, 'medium')
  ),

  // Exercise C: Short phrase using will, be going to, present simple or present continuous
  ...(
    [
      ["{{1}} (I / come) into the office on Saturday morning if you like, Pete.", ["I'll come", "I will come"]],
      ["Carol, {{1}} (you / show) Harry how to use the photocopier, please?", ["will you show"]],
      ["From the look of things, {{1}} (it / snow) later today.", ["it's going to snow", "it is going to snow", "it'll snow", "it will snow"]],
      ["Hurry up! {{1}} (We / miss) the ferry!", ["We're going to miss", "We are going to miss", "We'll miss", "We will miss"]],
      ["{{1}} (The winner / announce) on 14th January.", ["The winner will be announced", "The winner is going to be announced", "The winner is being announced", "The winner is announced"]],
      ["I can't come in to work this morning because {{1}} (I / go) to the doctor's.", ["I'm going", "I am going", "I'm going to go", "I am going to go"]],
      ["Don't worry! {{1}} (They / sack) anyone for at least six months.", ["They won't sack", "They're not going to sack", "They aren't sacking", "They won't be sacking", "They will not sack"]],
      ["{{1}} (Jenny / find) a job easily when she graduates?", ["Is Jenny going to find", "Isn't Jenny going to find", "Will Jenny find", "Won't Jenny find"]],
      ["No, I'm afraid {{1}} (I / be) at the meeting tomorrow.", ["I won't be", "I'm not going to be", "I will not be", "I am not going to be"]],
      ["{{1}} (The new version / launch) in the spring.", ["The new version will be launched", "The new version is going to be launched", "The new version is launched", "The new version is being launched"]],
      ["{{1}} (I / order) a pizza, shall I?", ["I'll order", "I will order"]],
      ["It looks like {{1}} (some people / make) redundant quite soon.", ["some people will be made", "some people are going to be made", "some people are being made"]],
      ["What time {{1}} (the train / leave) on Saturday?", ["does the train leave", "will the train leave", "is the train leaving", "is the train going to leave"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u5-c-${i + 1}`, 'u5', `Exercise C #${i + 1}`, 'Future forms production', 'Complete using will, be going to, present simple or present continuous.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise D: Future perfect (Tick ✓ or rewrite)
  ...(
    [
      ["I think we'll [have sold] out of these by the end of the day. → {{1}}", "✓"],
      ["On Tuesday, Toby [will have been being] with the company for exactly 35 years. → {{1}}", "will have been"],
      ["[We'll have been becoming] the market leader by the end of the summer. → {{1}}", ["We'll have become", "We will have become"]],
      ["At the end of the summer, [I'll have taking] the same train to work every morning for 15 years. → {{1}}", ["I'll have been taking", "I will have been taking", "I'll have been taken"]],
      ["When we meet tomorrow afternoon, [will you already have] a chance to look at the sales figures? → {{1}}", "will you already have had"],
      ["[You'll have driven] for hours without a break when we get there, so you'll need a rest before we go out. → {{1}}", ["You'll have been driving", "You will have been driving"]],
      ["A Managing Director [will have appointed] by the end of the month. → {{1}}", "will have been appointed"],
      ["Sandra [won't have been finished] the reports by then, but she should at least have started. → {{1}}", ["won't have finished", "will not have finished"]],
      ["Ron's going to be very surprised when he hears the news. He definitely [will have been expecting] it. → {{1}}", ["won't have been expecting", "will not have been expecting", "won't have been expected"]],
      ["[Will you have managed] to put something down in writing by the end of the day? → {{1}}", "✓"],
      ["Why [will they have been waiting] for hours? I thought you'd told them we were going to leave later. → {{1}}", "✓"],
      ["It sounds like the invitations [won't all have delivering] by next Friday. → {{1}}", ["won't all have been delivered", "will not all have been delivered"]],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u5-d-${i + 1}`, 'u5', `Exercise D #${i + 1}`, 'Future perfect error correction', 'If the phrase in brackets is correct, type ✓ (or correct). Otherwise rewrite it correctly in the future perfect.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise E: Future perfect simple, future perfect continuous or future continuous
  ...(
    [
      ["By the end of today {{1}} (Ed / apply) for over 17 jobs!", [["Ed will have applied", "Ed'll have applied"]]],
      ["This time next year {{1}} (I / hopefully / run) my own business.", [["I'll hopefully be running", "I will hopefully be running"]]],
      ["In three days' time {{1}} (we / live) here for exactly two years.", [["we'll have lived", "we'll have been living", "we will have lived", "we will have been living"]]],
      ["{{1}} (Gemma / already / arrive) by the time we get there?", ["Will Gemma already have arrived"]],
      ["{{1}} (you / travel) all day, will you? Surely {{2}} (you / have) several stops on the way, won't you?", [["you won't have been travelling", "you won't be travelling", "You won't have been travelling", "You won't be travelling"], ["you'll have had", "you'll be having", "you will have had", "you will be having"]]],
      ["{{1}} (we / wait) for you at reception when you arrive.", [["We'll be waiting", "We will be waiting"]]],
      ["At the end of this sponsored jumpathon, {{1}} (1,000 people / jump) up and down on the spot non-stop for 48 hours!", [["1,000 people will have been jumping", "1,000 people will have jumped"]]],
      ["{{1}} (the boys / sign) autographs all morning, so they'll need a couple of hours' break before the recording session.", [["The boys will be signing", "The boys will have been signing"]]],
      ["How many people {{1}} (you / interview) for the position tomorrow?", ["will you be interviewing"]],
      ["{{1}} (Terry / see) the e-mail as he's only just got here so we'd better discuss that first.", [["Terry won't have seen", "Terry will not have seen"]]],
      ["What {{1}} (you / do) this time next week?", ["will you be doing"]],
      ["{{1}} (we / see) Ken and Tricia when we go to the States as they'll be away at the time, unfortunately.", [["We won't be seeing", "We will not be seeing"]]],
    ] as [string, (string | string[])[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(`u5-e-${i + 1}`, 'u5', `Exercise E #${i + 1}`, 'Future continuous & future perfect', 'Write the verb in brackets in the future perfect simple, future perfect continuous or future continuous.', tpl, blanks, undefined, 'hard')
  ),

  // Exercise F: Time clauses sentence rewrite
  ...(
    [
      ["The bell will ring and then you can all go home.\n→ You can all go home when {{1}}.", ["the bell rings", "the bell has rung"]],
      ["Ahmed will ask the questions and I'll take notes.\n→ I'll take notes while {{1}}.", ["Ahmed asks the questions", "Ahmed is asking the questions"]],
      ["You're a trainee for three months and then you become a junior employee.\n→ You become a junior employee once {{1}}.", ["you've been a trainee for three months", "you have been a trainee for three months"]],
      ["Miss Jones will be interviewing the candidates and Mr Dawkins will be recording the interviews.\n→ Miss Jones will be interviewing the candidates while {{1}}.", ["Mr Dawkins is recording the interviews", "Mr Dawkins records the interviews"]],
      ["The sales figures will come in and then we'll assess the situation again.\n→ We'll assess the situation again as {{1}}.", ["soon as the sales figures come in"]],
      ["Work for us for over a year and we'll consider promoting you.\n→ We'll only consider promoting you once {{1}}.", ["you've worked for us for over a year", "you have worked for us for over a year", "you've been working for us for over a year", "you have been working for us for over a year"]],
      ["They'll start selling in much larger quantities and then they'll make a profit.\n→ They won't make a profit until {{1}}.", ["they start selling in much larger quantities"]],
      ["The publishing company will offer me a contract and then I'll know for sure that they're going to publish the book.\n→ I'll know for sure that the book is going to be published when I {{1}}.", ["am offered a contract", "have been offered a contract", "am offered a contract by the publishing company", "have been offered a contract by the publishing company"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u5-f-${i + 1}`, 'u5', `Exercise F #${i + 1}`, 'Future time clauses', 'Complete the second sentence so that it has a similar meaning to the first sentence.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise G: Passage (Information for job applicants, 1–12)
  makeCloze(
    'u5-g-1',
    'u5',
    'Exercise G (1–12)',
    'Future & time clauses — Job applicants',
    'Write a verb from the box (arrive, be, call, destroy, draw up, give, last, notify, record, show, take, wait) in the correct form in each gap.',
    `When you {{1}} at the main gates, hand over the attached invitation letter to the security guard. You {{2}} where to park, and how to get to reception.

As soon as you {{3}} your name to the receptionist, you {{4}} to Meeting Room 7.

While you {{5}} in Meeting Room 7, please fill in one of the Personal Information forms which will be in the room.

When you {{6}} for interview, please bring this form with you.

Your interview {{7}} for approximately 45 minutes. Please note that all interviews {{8}}. This is to help us with the selection process. Once the selection process {{9}} over, all recordings {{10}}.

You {{11}} as soon as a shortlist of candidates {{12}}.`,
    [
      'arrive',
      'will be shown',
      ['have given', 'give'],
      ['will be taken', 'will be shown'],
      ['are waiting', 'wait'],
      'are called',
      'will last',
      ['will be recorded', 'are recorded'],
      'is',
      ['will be destroyed', 'are destroyed'],
      'will be notified',
      ['is drawn up', 'has been drawn up'],
    ],
    undefined,
    'hard'
  ),

  // Exercise H: Key-word transformations (be about to / due to / on the point of / on the verge of)
  ...(
    [
      ["Shona will find out if she has been promoted very soon. [just]\n→ Shona {{1}} find out if she has been promoted.", ["is just about to"]],
      ["They will decide very soon whether to close the Paris office. [point]\n→ They {{1}} whether to close the Paris office.", ["are on the point of deciding", "are just on the point of deciding"]],
      ["The plan is that I will give a presentation to the board on Friday morning. [due]\n→ I {{1}} a presentation to the board on Friday morning.", ["am due to give"]],
      ["Are you going home in a minute? [about]\n→ Are you {{1}} home?", ["about to go", "just about to go"]],
      ["Actually, there won't be a general election for a while. [verge]\n→ Actually, we {{1}} a general election.", ["aren't on the verge of having", "aren't on the verge of", "are not on the verge of having", "are not on the verge of"]],
      ["What time do the inspectors arrive tomorrow? [due]\n→ What time {{1}} tomorrow?", ["are the inspectors due to arrive", "are the inspectors due"]],
      ["Keep this a secret. [to]\n→ You are {{1}} anyone about this.", ["not to tell"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u5-h-${i + 1}`, 'u5', `Exercise H #${i + 1}`, 'Other ways to express the future', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise I: Future in the past (one word)
  ...(
    [
      ["The company {{1}} going to expand, but the economic downturn has put a stop to that.", ["was"]],
      ["No one had any idea that Dave {{1}} resign the next day.", ["would"]],
      ["We were all standing around in front of the TV, knowing that the Minister {{1}} to make a statement on the emergency in the next few minutes.", ["was"]],
      ["Ann {{1}} to find the documents soon, or her boss would find out she'd mislaid them.", ["had"]],
      ["{{1}} you going to apply for the post before you heard it had already been filled?", ["Were"]],
      ["{{1}} Bill on a business trip the next day anyway, or did he have to pack a suitcase and get a plane ticket at the last minute?", ["Was"]],
      ["You're lucky you caught me. I {{1}} just on the point of leaving.", ["was"]],
      ["We {{1}} due to arrive at six, so I left a message saying we {{2}} be there at nine.", ["were", ["would", "should", "might"]]],
      ["I think they {{1}} about to fire me when I quit!", ["were"]],
      ["Thompson understood the cryptic message. He was {{1}} get to Berlin on the first flight.", ["to"]],
    ] as [string, (string | string[])[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(`u5-i-${i + 1}`, 'u5', `Exercise I #${i + 1}`, 'Future in the past', 'Write one word in each gap.', tpl, blanks, undefined, 'medium')
  ),

  // Exercise J: Open cloze (The office of the future, 1–15)
  makeCloze(
    'u5-j-1',
    'u5',
    'Exercise J (1–15)',
    'Open cloze — The office of the future',
    'Write one word in each gap.',
    `What {{1}} the office of 2020 be like? By then, it's highly likely that most of the western world will {{2}} been connected to a WiFi network. As {{3}} as that {{4}}, the physical restriction of phone lines {{5}} disappear. Some people will {{6}} have to commute to the office each day, but for many others their office will {{7}} wherever they are.

More and more people will be {{8}} from home several days a week. It's no exaggeration to say that many businessmen and women will {{9}} sending e-mails and {{10}} business with clients {{11}} they {{12}} lying on a beach or flying across the Atlantic.

In terms of technology, mobile phones and laptops will have {{13}} even more lightweight and portable than they are now, and many new pieces of communication technology will have {{14}} introduced to make our working lives easier. Indeed, {{15}} 2020, it's quite possible that your mobile, camera, laptop and MP3 player will have been combined into one very small, but extremely powerful, business communications unit.`,
    ['will', 'have', ['soon', 'long'], 'happens', 'will', 'still', 'be', 'working', 'be', 'doing', 'while', 'are', 'become', 'been', 'by'],
    undefined,
    'medium'
  ),

  // Exercise K: Multiple choice (1–8)
  ...(
    [
      ["We are pleased to announce that Keith Danish ______ replace Susan Williams as Operations Manager from 24th September.", ['does', 'is about to', 'is to', 'is due'], 2],
      ["I ______ Penny for her advice, but I'm not so sure that's such a good idea now.", ['am going to ask', 'was going to ask', 'was asking', 'will ask'], 1],
      ["Once ______ broadband, you won't want to go back to a dial-up connection.", ["you'll be using", "you'll have used", "you've been used", "you've used"], 3],
      ["______ find out more about the costs before we make a final decision?", ['Do I', 'Will I', 'Shall I', 'Am I due to'], 2],
      ["______ to the Finance Manager or the Accounts Manager?", ['Will you be reporting', 'Will you have been reporting', 'Shall you be reporting', 'Are you on the verge of reporting'], 0],
      ["This time tomorrow, Barry will ______ across the Pacific for exactly three months.", ['be rowing', 'have rowed', 'have been rowing', 'row'], 2],
      ["When ______ treating me with some respect at work?", ['will they have started', 'are they going to start', 'are they starting', 'will they be starting'], 1],
      ["Were you really just on the point ______?", ['of resigning', 'to resign', 'with resignation', 'of having resigned'], 0],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u5-k-${i + 1}`, 'u5', `Exercise K #${i + 1}`, 'Future time review', q, 'Choose the correct answer.', opts, idx, undefined, 'medium')
  ),
];

// ============================================================================
// UNIT 6: TIME AND WORK (VOCABULARY) — Exercises A–O
// ============================================================================

const unit6Questions: Question[] = [
  // Exercise A: Topic vocabulary (Time)
  ...(
    [
      ["'I'll only be working here for a couple of weeks. I'm a {{1}} worker.'", "temporary"],
      ["'It couldn't have happened at a better time! What a {{1}} arrival!'", "timely"],
      ["'It depends on the time of year. It's a {{1}} problem.'", "seasonal"],
      ["'I get to work at nine o'clock on the dot every day. I try to be {{1}}.'", "punctual"],
      ["'We both said it at exactly the same time. Our answer was {{1}}.'", "simultaneous"],
      ["'We can't use that software on our new computers. It's {{1}}.'", "obsolete"],
      ["'It's the first draft of the text. We can change it later if we want. It's only {{1}}.'", "provisional"],
      ["'They should have sent that to us ages ago. It's long {{1}}.'", "overdue"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u6-a-${i + 1}`, 'u6', `Exercise A #${i + 1}`, 'Topic vocabulary: Time', 'Write a word from the box (obsolete, overdue, provisional, punctual, seasonal, simultaneous, temporary, timely).', tpl, [ans], undefined, 'easy')
  ),

  // Exercise B: Time nouns
  ...(
    [
      ["We live in a/an {{1}} of mass communication.", "era"],
      ["After a short {{1}} of being unemployed, I decided to set up my own business.", "spell"],
      ["It was in the twentieth {{1}} that humans first developed nuclear weapons.", "century"],
      ["Despite advances in technology, no human being will ever live for a {{1}} in my opinion.", "millennium"],
      ["The council is planning to increase the {{1}} of buses to the city centre.", "frequency"],
      ["I did a brief {{1}} in the navy, and then decided it wasn't for me.", ["stint", "spell"]],
      ["I've got a very short concentration {{1}}.", "span"],
      ["It's just a {{1}} that most teenagers go through. Don't worry!", "phase"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u6-b-${i + 1}`, 'u6', `Exercise B #${i + 1}`, 'Topic vocabulary: Time', 'Write a word from the box (century, era, frequency, millennium, phase, span, spell, stint).', tpl, [ans], undefined, 'easy')
  ),

  // Exercise C: Letter (Dear Alan, 1–14 A/B choice)
  ...(
    [
      ["I am writing to thank the organisation for the (1) ______ service I received...", ['prior', 'prompt'], 1],
      ["...when my membership (2) ______.", ['postponed', 'expired'], 1],
      ["As you may know, I am a (3) ______ member of the Chaversham Vintage Car Club...", ['long-standing', 'timely'], 0],
      ["...a long-standing member of the Chaversham (4) ______ Car Club...", ['Vintage', 'Antique'], 0],
      ["...having spent most of my (5) ______ working with cars...", ['spell', 'lifetime'], 1],
      ["...built in the (6) ______ following the First World War.", ['duration', 'decade'], 1],
      ["...as I had been granted the status of '(7) ______ member'...", ['chronological', 'permanent'], 1],
      ["...for the (8) ______ I spent as Chairperson of the organisation in the 1970s.", ['period', 'interval'], 0],
      ["I was therefore more than a little surprised to receive a rather (9) ______ e-mail from the club...", ['interim', 'abrupt'], 1],
      ["...saying that as three months had (10) ______ since my membership ran out...", ['lapsed', 'elapsed'], 1],
      ["...I was no longer eligible to attend the (11) ______ dinner next month.", ['annual', 'eternal'], 0],
      ["I received a (12) ______ e-mail from the same person, apologising for the confusion...", ['subsequent', 'temporary'], 0],
      ["...the change from my being a non-member to being a member again was literally (13) ______.", ['simultaneous', 'instantaneous'], 1],
      ["I am now looking forward to meeting up with some of my (14) ______ at the dinner next week.", ['anachronisms', 'contemporaries'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u6-c-${i + 1}`, 'u6', `Exercise C #${i + 1}`, 'Topic vocabulary: Time', q, 'Dear Alan — Choose the correct word.', opts, idx, undefined, 'medium')
  ),

  // Exercise D: Topic vocabulary (Work — paired boxes)
  ...(
    [
      ["Box (marketing / multinational): Would you like to work for a large {{1}} corporation?", "multinational"],
      ["Box (marketing / multinational): How much budget is there for the {{1}} campaign?", "marketing"],
      ["Box (consultant / executive): Charlene is a freelance business {{1}}; companies hire her to solve particular problems they are facing.", "consultant"],
      ["Box (consultant / executive): My dad's a senior {{1}} in a huge American corporation.", "executive"],
      ["Box (effective / efficient): The advertising campaign was {{1}} in that it increased sales by over 50%.", "effective"],
      ["Box (effective / efficient): Robots are often much more {{1}} than people because they can work 24 hours a day without getting tired, and they don't make mistakes!", "efficient"],
      ["Box (leave / redundant): The paper had to make several journalists {{1}} last week due to loss of sales.", "redundant"],
      ["Box (leave / redundant): Darren's home on {{1}} from the army at the moment.", "leave"],
      ["Box (fire / strike): How long is the union planning to {{1}} for?", "strike"],
      ["Box (fire / strike): They wouldn't {{1}} someone just for stealing a bit of stationery, would they?", "fire"],
      ["Box (headhunted / sacked): Sue used to work here, but then she was {{1}} by a major law firm.", "headhunted"],
      ["Box (headhunted / sacked): I can't believe they {{1}} Jack just for taking a few paperclips home with him.", "sacked"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u6-d-${i + 1}`, 'u6', `Exercise D #${i + 1}`, 'Topic vocabulary: Work', 'Write the correct word from the pair in each gap.', tpl, [ans], undefined, 'easy')
  ),

  // Exercise E: Circle the correct word (Civil service, 1–7)
  ...(
    [
      ["If you're about to graduate but are unsure what to do next, why not consider a career in the (1) ______ service?", ['state', 'civil'], 1],
      ["Working in the public (2) ______ provides job security and job satisfaction.", ['area', 'sector'], 1],
      ["There are excellent (3) ______ for promotion...", ['prospects', 'predictions'], 0],
      ["There are excellent prospects for (4) ______, and you'll know you're doing something to benefit society.", ['promotion', 'progress'], 0],
      ["You'll be working with highly experienced and professional (5) ______ in a modern, friendly working environment...", ['colleagues', 'clients'], 0],
      ["We also respect our staff's right to be part of a (6) ______.", ['club', 'union'], 1],
      ["We want to (7) ______ the brightest and the best.", ['recruit', 'elect'], 0],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u6-e-${i + 1}`, 'u6', `Exercise E #${i + 1}`, 'Topic vocabulary: Work', q, 'Choose the correct word.', opts, idx, undefined, 'easy')
  ),

  // Exercise F: Phrasal verbs MCQ (1–8)
  ...(
    [
      ["I'm so ______ under with work at the moment – it's awful!", ['iced', 'rained', 'snowed', 'fogged'], 2],
      ["The company's announced it's ______ off over 1,000 workers.", ['leaving', 'laying', 'setting', 'giving'], 1],
      ["They're planning to ______ down their operation in Greece and concentrate on Eastern Europe.", ['wind', 'tie', 'roll', 'stretch'], 0],
      ["I'm not sure if I'm doing it right, but I'll try to ______ ahead with it anyway.", ['drive', 'bang', 'touch', 'press'], 3],
      ["Something's ______ up, so I'm afraid I won't be able to make it this afternoon.", ['shown', 'pulled', 'cropped', 'cut'], 2],
      ["Could you lend me some money to ______ me over to the end of the month?", ['hand', 'tide', 'get', 'make'], 1],
      ["I didn't ______ out to be a millionaire – I just wanted to run a successful business.", ['set', 'go', 'begin', 'watch'], 0],
      ["Mona's going to leave early this afternoon but she says she'll ______ up the hours tomorrow.", ['find', 'make', 'catch', 'bring'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u6-f-${i + 1}`, 'u6', `Exercise F #${i + 1}`, 'Phrasal verbs (Work)', q, 'Choose the correct word.', opts, idx, undefined, 'medium')
  ),

  // Exercise G: Phrasal verbs word box
  ...(
    [
      ["If the business does well, I'll hopefully be able to {{1}} a part-time assistant in the spring.", "take on"],
      ["We {{1}} having to scrap the whole advertising campaign and start again.", "ended up"],
      ["Let's {{1}} this session by introducing ourselves, shall we?", "kick off"],
      ["Josh can {{1}} a whole day playing online computer games with his mates.", "while away"],
      ["No teenager really knows what {{1}} for them career-wise in the future.", "lies ahead"],
      ["That's enough TV! It's time to {{1}} and get on with your homework now.", "knuckle down"],
      ["I usually {{1}} work at about half five so I'm home by six thirty most nights.", "knock off"],
      ["As soon as the food was brought out, everyone {{1}} and helped themselves.", "dived in"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u6-g-${i + 1}`, 'u6', `Exercise G #${i + 1}`, 'Phrasal verbs (Time & Work)', 'Write a phrasal verb from the box (dive in, end up, kick off, knock off, knuckle down, lie ahead, take on, while away) in the correct form.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise H: Phrasal verbs with 'away' continuing for a long time
  ...(
    [
      ["Mary was **beavering away** at her desk when I last popped in to see her.", true, "'beaver away' means to work hard at something for a long time."],
      ["Let's **break away** from the main crowd and go over there for a while.", false, "'break away' means to separate from a group."],
      ["You can't **explain it away** as a simple mistake. You did it on purpose!", false, "'explain away' means to try to make a mistake seem less serious."],
      ["I think I'll **give** these old clothes **away**. Do you know any charity shops around here?", false, "'give away' means to donate for free."],
      ["My fingers are tired! I've been **hammering away** at this keyboard for hours.", true, "'hammer away' suggests continuous, energetic action over a long time."],
      ["I'm sorry to tell you that your great-grandfather **passed away** during the night.", false, "'pass away' is a euphemism for dying."],
      ["Keep **plodding away** and you'll finish your novel eventually.", true, "'plod away' means to keep working steadily and slowly for a long time."],
      ["Can we have a break? We've been **slaving away** all morning.", true, "'slave away' means to work extremely hard for a long time."],
      ["We can hear Carol **typing away** at her keyboard from the living room.", true, "'type away' indicates continuous typing over a period of time."],
      ["Don't disturb your father. He's **working away** on some designs at the moment.", true, "'work away' means to keep working continuously."],
    ] as [string, boolean, string][]
  ).map(([stmt, ans, exp], i) =>
    makeTf(`u6-h-${i + 1}`, 'u6', `Exercise H #${i + 1}`, 'Phrasal verbs with away', `Does the phrasal verb express continuing an action for a long time? — ${stmt}`, stmt, ans, exp, 'medium')
  ),

  // Exercise I: Phrases, patterns and collocations
  ...(
    [
      ["The President's just been elected to a second term {{1}} office.", ["of", "in"]],
      ["I don't know how anyone can sit in front of a computer for hours {{1}} end.", "on"],
      ["My great-grandmother used to work {{1}} a servant in a huge mansion.", "as"],
      ["My exam results should come {{1}} day now.", "any"],
      ["Applicants must be at least 18 years {{1}} age.", "of"],
      ["You'd better start working a bit harder or you'll be {{1}} of a job!", "out"],
      ["Never mind {{1}} you get paid for it or not, you can't work this weekend. We're going to a wedding!", ["if", "whether"]],
      ["{{1}} the time Jeremy got there, we'd already left.", ["By", "by"]],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u6-i-${i + 1}`, 'u6', `Exercise I #${i + 1}`, 'Phrases & collocations', 'Write one word in each gap.', tpl, [ans], undefined, 'easy')
  ),

  // Exercise J: Key-word transformations
  ...(
    [
      ["The government needs to stop this ridiculous bureaucratic system. [put]\n→ The government needs to {{1}} this ridiculous bureaucratic system.", ["put an end to", "put a stop to"]],
      ["No one except Jake has ever beaten me at a game of chess. [only]\n→ Jake {{1}} beat me at a game of chess.", ["is the only person ever to", "is the only one ever to"]],
      ["It's time we began to sort through these cupboards. [start]\n→ It's time we {{1}} through these cupboards.", ["made a start on sorting", "made a start at sorting", "made a start sorting"]],
      ["Julie asked for a second's thinking time before she answered. [just]\n→ 'Could {{1}} think before I answer?' asked Julie.", ["I just take a second to", "you just give me a second to"]],
      ["I can't really remember the last time I had a day off. [ages]\n→ It feels {{1}} I had a day off.", ["like ages since", "like it's been ages since", "like it was ages ago when"]],
      ["Sorry, Alan, but right now I'm rather busy. [in]\n→ Sorry, Alan, but at {{1}} I'm rather busy.", ["this moment in time"]],
      ["They painted the wall very well. [made]\n→ They {{1}} the wall.", ["made a good job of painting"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u6-j-${i + 1}`, 'u6', `Exercise J #${i + 1}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise K: One word in all three sentences
  ...(
    [
      ["• Jenny, {{1}} that you've been here for three years, we need to start thinking about your promotion.\n• I'm sure Harold was here just (same word), wasn't he?\n• You can share my computer for (same word), but they'll have to get you your own quite soon.", "now"],
      ["• Thanks so much for the flowers – they really made my {{1}}.\n• My grandparents love going on (same word) trips to towns by the sea.\n• You'd think that, in this (same word) and age, a 25 year old would know what a blog is.", "day"],
      ["• I was just {{1}} to go home, but that's okay.\n• It's (same word) time you got home – we've been worried sick!\n• We're definitely going to have to do something (same word) increasing our market share.", "about"],
      ["• I should get a reply from them any {{1}} now.\n• It'll only take them a (same word) to update the website.\n• Now is the (same word) of truth!", "moment"],
      ["• We're definitely living in the {{1}} of information.\n• This particular wine doesn't really mature with (same word).\n• It's time you started acting your (same word), young man!", "age"],
      ["• It's just a typical 1960s {{1}} block.\n• The media start prying into your private life when you run for public (same word).\n• You'd better talk to Derek at head (same word).", "office"],
      ["• I began to realise in the {{1}} of the meeting that my proposal was not going to be accepted.\n• We're going to have to decide on a (same word) of action to take.\n• All they said was that they'd contact me in due (same word).", "course"],
      ["• I do hope we're going to arrive {{1}} time.\n• How anyone could work in that office for years (same word) end I just don't know.\n• Jim bet me that Doug was going to get the sack so I immediately said: 'You're (same word)!'", "on"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u6-k-${i + 1}`, 'u6', `Exercise K #${i + 1}`, 'Gapped sentences (1 word for 3 sentences)', 'Write ONE word which can be used in all three sentences.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise L: Idioms (correct bold word)
  ...(
    [
      ["I haven't seen Carol in [monkey's] years. I wonder what she's doing these days. → {{1}}", "donkey's"],
      ["When I started work here, we didn't have e-mail or even fax machines. That was long before your [moment]. → {{1}}", "time"],
      ["I was talking to Sandra in the Personnel Department the [recent] day and she didn't mention redundancies. → {{1}}", "other"],
      ["I nearly sent that e-mail to Dave by mistake, but luckily I realised in the [bill] of time. → {{1}}", "nick"],
      ["Tina's happy with her job for the time [coming], but I expect she'll start looking for a new one in a year or so. → {{1}}", "being"],
      ["The boss might take you out for a meal once in a blue [planet], but don't expect it to happen any time soon! → {{1}}", "moon"],
      ["Sheila says she's given up smoking [with] good and that she'll never have another cigarette as long as she lives. → {{1}}", "for"],
      ["I get to go on business trips from [once] to time, but it's certainly not a regular occurrence. → {{1}}", "time"],
      ["I invited Graham to dinner on the [edge] of the moment. I'm sorry I didn't ask you first. → {{1}}", "spur"],
      ["Let me know if you need help and I'll be there at the drop of a [pen]! → {{1}}", "hat"],
      ["'Have you finished the reports yet?' 'Not yet. All in [nice] time!' → {{1}}", "good"],
      ["The photocopier still worked, but I thought it needed a service. You know what they say: 'a [repair] in time saves nine' and all that! → {{1}}", "stitch"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u6-l-${i + 1}`, 'u6', `Exercise L #${i + 1}`, 'Idioms (Time)', 'Rewrite the incorrect word in brackets correctly.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise M: Word formation error correction
  ...(
    [
      ["The salary they offered me exceeded my wildest [expecting]! → {{1}}", "expectations"],
      ["I hope I [last] his previous secretary – she only worked here for a week! → {{1}}", "outlast"],
      ["Once you've been self-employed for a while, it's very difficult to become just another company [employer] again. → {{1}}", "employee"],
      ["Hargreaves & Son are one of our main [competitions]. → {{1}}", "competitors"],
      ["There were over 100 [appliers] for the position, apparently. → {{1}}", "applicants"],
      ["Your supervisor will be checking up on you [period]. → {{1}}", "periodically"],
      ["If this project's successful, the possibilities for expansion are [unending]. → {{1}}", "endless"],
      ["A good business suit is [timely] – it never goes out of fashion. → {{1}}", "timeless"],
      ["The building looks a bit [future] from the outside but it's quite traditional inside. → {{1}}", "futuristic"],
      ["You have to be prepared for every [event] in this line of work. → {{1}}", "eventuality"],
      ["Getting angry with your boss is [productive] because it'll just make a bad situation worse. → {{1}}", ["counterproductive", "unproductive"]],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u6-m-${i + 1}`, 'u6', `Exercise M #${i + 1}`, 'Word formation', 'Rewrite the word in brackets in its correct form.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise N: Prefix counter-
  ...(
    [
      ["As a spy during the war, I was often involved in {{1}}, where we tried to stop the enemy from discovering our secrets.", "counterintelligence"],
      ["The government will have to take some {{1}} to stop inflation from increasing.", "countermeasures"],
      ["The reports by independent journalists will hopefully {{1}} the government's inaccurate propaganda.", ["counterbalance", "counteract"]],
      ["The army's planning to mount a {{1}} later today.", ["counteroffensive", "counterattack"]],
      ["You'll have to speak to my {{1}} in the New York office.", "counterpart"],
      ["We have to {{1}} this rise in crime by toughening up the sentencing laws.", "counteract"],
      ["I'm not interested in mainstream art; I'm far more concerned with art produced in the {{1}}.", "counterculture"],
      ["If he accuses me of lying, I'm going to {{1}} by saying I know he lied about the sales figures last month.", "counterattack"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(
      `u6-n-${i + 1}`,
      'u6',
      `Exercise N #${i + 1}`,
      'Prefix counter-',
      'Write a word from the box (counteract, counterattack, counterbalance, counterculture, counterintelligence, countermeasures, counteroffensive, counterpart) in each gap.',
      tpl,
      [ans],
      undefined,
      'medium'
    )
  ),

  // Exercise O: Word formation passage (Margaret Thatcher, 1–11)
  makeCloze(
    'u6-o-1',
    'u6',
    'Exercise O (1–11)',
    'Word formation — Margaret Thatcher',
    'Use the word given in capitals to form a word that fits in each space.',
    `Few British politicians have aroused more passion than Margaret Thatcher, who was Prime Minister from 1979 until 1990. It is not {{1}} (INCIDENT) that, during her premiership, Britain went through a period of {{2}} (MOMENT) change. Those who support Thatcher's policies say she was responsible for changing Britain's {{3}} (ANTIQUE) union laws and smashing union power, paving the way for the creation of a modern, {{4}} (COMPETE) economy which required much higher {{5}} (PRODUCE), efficiency and wage-restraint on the part of the {{6}} (WORK) than in the past. One of her core beliefs was that it was {{7}} (MANAGE) which was responsible for running companies, rather than unions or the government. Critics of Margaret Thatcher point to the very high {{8}} (EMPLOY) figures of the 1980s – the official {{9}} (JOB) total had risen from just over one million people out of work in 1979 to over three million by 1982.

When Margaret Thatcher realised that she had lost the support of many of her MPs in November 1990 and stood down as Prime Minister, the nation was split. Some saw her resignation as {{10}} (TIME) and wished she would continue. Others felt it could not have come too soon. Even today, {{11}} (HISTORY) and economists are divided as to whether her legacy was positive or negative overall.`,
    [
      ['a coincidence', 'coincidental'],
      'momentous',
      'antiquated',
      'competitive',
      'productivity',
      'workers',
      'management',
      'unemployment',
      'jobless',
      'untimely',
      'historians',
    ],
    undefined,
    'hard'
  ),
];

// ============================================================================
// REVIEW 3: UNITS 5 AND 6 — Exercises A–E
// ============================================================================

const review3Questions: Question[] = [
  // Exercise A: Word formation passage (Shepparton Carpets, 1–10)
  makeCloze(
    'r3-a-1',
    'r3',
    'Exercise A (1–10)',
    'Word formation — Industrial action',
    'Use the word given in capitals to form a word that fits in each space.',
    `{{1}} (WORK) at Shepparton Carpets Ltd voted today to continue with their industrial action. Union leader Elaine Watkins issued a statement saying: 'Although we do not envisage an all-out strike at this stage, everyone at the plant will continue to refuse to work {{2}} (TIME) until this dispute is settled. We urge {{3}} (MANAGE) to reconsider their proposals.' The industrial action, which began three weeks ago, has affected {{4}} (PRODUCE) at the factory. Joe Turner, Managing Director of Shepparton Carpets, has, however, refused to bow to union demands. 'If Shepparton Carpets wants to survive, it has to become more {{5}} (COMPETE),' he said. 'It is my responsibility as an {{6}} (EMPLOY) of over 500 {{7}} (EMPLOY) to ensure this company continues to make a profit. {{8}} (PERIOD), we have to make changes to improve efficiency. If we don't, we'll all be out of a job. It may not be pleasant, but it is essential. Some of the working practices at the factory are, frankly, {{9}} (ANTIQUE) and totally {{10}} (APPLY) to the modern world. I just wish the unions would work with me on this, rather than fighting me every step of the way.'`,
    [
      ['Workers', 'workers'],
      'overtime',
      ['management', 'managers'],
      ['productivity', 'production'],
      'competitive',
      'employer',
      'employees',
      ['Periodically', 'periodically'],
      'antiquated',
      'inapplicable',
    ],
    undefined,
    'hard'
  ),

  // Exercise B: Key-word transformations (11–18)
  ...(
    [
      [11, "That medicine was very effective and I started to feel better immediately. [magic]\n→ That medicine {{1}} and I started to feel better immediately.", ["worked like magic"]],
      [12, "The day started really well when we heard that Bob had been given his own TV series. [flying]\n→ The day {{1}} when we heard that Bob had been given his own TV series.", ["got off to a flying start"]],
      [13, "I do like this job, but I sometimes wonder if I've chosen the right career path. [again]\n→ I do like this job, but {{1}} I wonder if I've chosen the right career path.", ["now and again", "every now and again"]],
      [14, "The headmaster was determined to stop all bullying at the school. [end]\n→ The headmaster was determined to {{1}} to all bullying at the school.", ["put an end", "bring an end"]],
      [15, "No one nowadays believes in witches, do they? [age]\n→ No one {{1}} believes in witches, do they?", ["in this day and age"]],
      [16, "We were just about to leave for the airport when we heard all planes had been grounded. [point]\n→ We were {{1}} for the airport when we heard all planes had been grounded.", ["on the point of leaving", "just on the point of leaving"]],
      [17, "I'll just finish this e-mail and then I'll be with you. [second]\n→ It {{1}} finish this e-mail and then I'll be with you.", ["will take me a second to", "will only take me a second to", "will just take me a second to", "'ll only take me a second to", "'ll just take me a second to"]],
      [18, "Ralph would hand in his resignation immediately if he could find a better job. [hat]\n→ Ralph would hand in his resignation {{1}} if he could find a better job.", ["at the drop of a hat"]],
    ] as [number, string, string[]][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r3-b-${num}`, 'r3', `Exercise B #${num}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise C: Phrasal verbs one word (19–26)
  ...(
    [
      [19, "Are you really snowed {{1}} with work at the moment?", "under"],
      [20, "Could you lend me five euros to tide me {{1}} until I get my pocket money?", "over"],
      [21, "Something's cropped {{1}} so I'm afraid we'll have to postpone the meeting.", "up"],
      [22, "We'd better not take {{1}} any more staff until sales increase.", "on"],
      [23, "I can easily while the whole afternoon {{1}} reading a good book.", "away"],
      [24, "What time does Jenny usually knock {{1}} from work?", "off"],
      [25, "The Prime Minister is determined to press {{1}} with the changes despite concerns from his own MPs.", ["ahead", "on"]],
      [26, "Over 3,000 workers were laid {{1}} when the company moved its factory abroad.", "off"],
    ] as [number, string, string | string[]][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r3-c-${num}`, 'r3', `Exercise C #${num}`, 'Phrasal verbs review', 'Write one word in each gap.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise D: Tick ✓ or rewrite (27–34)
  ...(
    [
      [27, "This time next week [I'll laze] around at home. → {{1}}", ["I'll be lazing", "I will be lazing"]],
      [28, "Do you think [you'll have got] the computer set up by the time I arrive? → {{1}}", "✓"],
      [29, "[Will I] get something for dinner when I go to the shop, Angie? → {{1}}", ["Shall I", "Should I"]],
      [30, "Sandy won't know which university she's going to until [she'll get] her exam results. → {{1}}", ["she gets", "she's got"]],
      [31, "Watch out! That car's [reversing]! → {{1}}", "✓"],
      [32, "When I grow up, [I'm being] a pop star! → {{1}}", ["I'm going to be", "I am going to be"]],
      [33, "Once we get your blood test results, [we decide] on the best course of action. → {{1}}", ["we'll decide", "we will decide"]],
      [34, "We [do change] trains at Birmingham tomorrow, actually. → {{1}}", "✓"],
    ] as [number, string, string | string[]][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r3-d-${num}`, 'r3', `Exercise D #${num}`, 'Future time error correction', 'If the phrase in brackets is correct, type ✓ (or correct). Otherwise rewrite it correctly.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise E: Multiple choice (35–42)
  ...(
    [
      [35, "At the end of the month, Sarah ______ in government for exactly 40 years.", ['is working', 'will work', 'will be working', 'will have been working'], 3],
      [36, "The film is ______ released at the end of next year.", ['on the verge of being', 'on the point of being', 'due to be', 'about to be'], 2],
      [37, "We'd just been informed that Nick ______ the new Managing Director.", ['was to be', 'was being', 'is going to be', 'will be'], 0],
      [38, "'Would you pick the kids up from school this afternoon?' 'No, I'm afraid I ______.'", ["wouldn't", "can't", "shan't", "don't"], 1],
      [39, "Toby's extremely ______; he turns up every day at nine o'clock on the dot.", ['temporary', 'long-standing', 'punctual', 'subsequent'], 2],
      [40, "Have you considered applying for a job with the ______ service?", ['civil', 'civic', 'national', 'governmental'], 0],
      [41, "Too many people work in the public ______ in this country, in my opinion.", ['division', 'zone', 'area', 'sector'], 3],
      [42, "Most teenagers go through a rebellious ______ for a few years but they soon grow out of it.", ['stint', 'span', 'duration', 'phase'], 3],
    ] as [number, string, string[], number][]
  ).map(([num, q, opts, idx]) =>
    makeMcq(`r3-e-${num}`, 'r3', `Exercise E #${num}`, 'Grammar & Vocabulary review', q, 'Choose the correct answer.', opts, idx, undefined, 'medium')
  ),
];

export const UNITS_5_6_QUESTIONS: Question[] = [
  ...unit5Questions,
  ...unit6Questions,
  ...review3Questions,
];
