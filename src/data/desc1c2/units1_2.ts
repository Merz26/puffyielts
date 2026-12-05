import { Question } from '../../types';
import { makeCloze, makeMcq, makeTf } from './builders';

// ============================================================================
// UNIT 1: PRESENT TIME (GRAMMAR) — Exercises A–J
// ============================================================================

const unit1Questions: Question[] = [
  // Exercise A: Present simple or present continuous
  ...(
    [
      ["My brother {{1}} (do) a degree at university so I {{2}} (see) him very often, unfortunately.", ["is doing", ["don't see", "do not see"]]],
      ["Darren {{1}} usually {{2}} (get) home until about eight o'clock.", [["doesn't", "does not"], "get"]],
      ["I'm sorry to hear that your parents {{1}} (get) divorced.", [["are getting", "'re getting"]]],
      ["You {{1}} (go) to the end of the street and {{2}} (turn) right.", ["go", "turn"]],
      ["Why {{1}} ice {{2}} (float)?", ["does", "float"]],
      ["It's lovely now the evenings {{1}} (get) longer, isn't it?", [["are getting", "'re getting"]]],
      ["My dad {{1}} (eat) meat at all – he's a vegetarian.", [["doesn't eat", "does not eat"]]],
      ["Actually, we {{1}} (listen) to The Libertines at all – this is Pete Docherty's second band, Babyshambles.", [["aren't listening", "are not listening"]]],
      ["A man {{1}} (walk) into a bar. Ouch! Not a good idea to walk into an iron bar!", ["walks"]],
      ["{{1}} you {{2}} (phone) me from your mobile? The line's not very good.", [["Are", "are"], "phoning"]],
      ["{{1}} you often {{2}} (order) things online?", ["Do", "order"]],
      ["There's an Englishman, an Irishman and a Scotsman. They {{1}} (walk) across the desert when one of them {{2}} (spot) a camel in the distance ...", ["are walking", "spots"]],
      ["Beckham {{1}} (have) control of the ball ... It's Beckham ... And he {{2}} (score)!", ["has", "scores"]],
      ["WOMAN {{1}} (give) €500 MILLION LOTTERY WIN TO CHARITY", [["GIVES", "gives"]]],
      ["My dad {{1}} (always / tell) jokes! They're usually rubbish, though.", [["is always telling", "'s always telling"]]],
      ["'Phil {{1}} (wear) ties, does he?' 'Actually, he {{2}} (wear) a tie to work most days.'", [["doesn't wear", "does not wear"], ["does wear", "wears"]]],
    ] as [string, (string | string[])[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(
      `u1-a-${i + 1}`,
      'u1',
      `Exercise A #${i + 1}`,
      'Present simple & present continuous',
      'Write the verb in brackets in the correct form, present simple or present continuous.',
      tpl,
      blanks,
      undefined,
      'easy'
    )
  ),

  // Exercise B: Write one word in each gap
  ...(
    [
      ["Why do you {{1}} leave the light on when you go out of the room? You wait till you start paying the electricity bill!", "always"],
      ["Fifteen teachers are teaching here full-time at {{1}}.", "present"],
      ["My sister's revising for her GCSEs at the {{1}}.", "moment"],
      ["I'm quite happy living at home for the time {{1}}, but I guess I'll have to get my own place eventually.", "being"],
      ["It's true that Ralph calls us quite {{1}}, but most students only call their parents when they need something, don't they?", "rarely"],
      ["We go to the cinema {{1}} now and then, but only if there's something good on.", "every"],
      ["I'm alone in my study bedroom reading {{1}} of the time.", ["most", "much", "some"]],
      ["Tim {{1}} goes out to play until he's done all his homework. I just don't allow it!", "never"],
      ["I see Lucinda from {{1}} to time, but not on a regular basis.", "time"],
      ["I'm sitting in the garden {{1}} now talking to you on my mobile.", "right"],
      ["That's the last {{1}} we're inviting Dave to one of our parties!", "time"],
      ["Do young people these {{1}} have more free time than they did in the past?", "days"],
      ["My mum fills up with petrol {{1}} she goes to the supermarket.", ["whenever", "when", "if"]],
      ["I'm staying in {{1}} now, but I might go out a bit later on.", "for"],
      ["{{1}} is the last time I ever order from that pizzeria. It was disgusting!", ["It", "That"]],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(
      `u1-b-${i + 1}`,
      'u1',
      `Exercise B #${i + 1}`,
      'Time expressions (Present time)',
      'Write one word in each gap.',
      tpl,
      [ans],
      undefined,
      'medium'
    )
  ),

  // Exercise C: Dialogue cloze (20 gaps)
  makeCloze(
    'u1-c-1',
    'u1',
    'Exercise C (1–20)',
    'Present simple & continuous in dialogue',
    'Write a verb from the box (contact, do, drive, focus, go, happen, have, like, look, need, say, sound, take, think, try, work) in the correct form using the words in brackets. Use contractions where possible.',
    `Sandy: Hey, George! How's things? What {{1}} (you)?
George: Hi, Sandy! Fine! {{2}} (I / just) some research for that history project.
Sandy: {{3}} (how / it)?
George: Yeah, {{4}} (it / well), thanks. The website {{5}} (I) at now is very good. It's got loads of useful information.
Sandy: Great! Listen, the reason {{6}} (I) you is that my {{7}} (mum) past the library every morning on the way to work, and {{8}} (she) she can give you a lift tomorrow morning, if you like.
George: Wow, that's really kind of her, but actually {{9}} (it) long to walk there from here, so {{10}} (she) to worry. Can you thank her for me, though?
Sandy: Sure!
George: {{11}} (what) with your project? {{12}} (you) a title yet?
Sandy: No! {{13}} (I / even) a topic yet! {{14}} (I / really) on it at the moment, though. {{15}} (I) to finish my physics project first.
George: Why {{16}} (you) something on the Second World War? That's interesting.
Sandy: No, {{17}} (I) wars! I'd rather do something {{18}} (that) more on social history.
George: Like what?
Sandy: Like the role of women in the Industrial Revolution.
George: {{19}} (that) good.
Sandy: {{20}} (you) so? Okay. Maybe I'll do that, then.`,
    [
      'are you doing',
      ["I'm just doing", 'I am just doing'],
      ["How's it going", 'How is it going'],
      ["it's going well", 'it is going well'],
      ["I'm looking", 'I am looking'],
      ["I'm contacting", 'I am contacting'],
      'mum drives',
      'she says',
      ["it doesn't take", 'it does not take'],
      ["she doesn't need", 'she does not need'],
      ["What's happening", 'What is happening'],
      'Do you have',
      ["I don't even have", 'I do not even have'],
      ["I'm not really working", 'I am not really working'],
      ["I'm trying", 'I am trying'],
      ["don't you do", 'do you not do'],
      ["I don't like", 'I do not like'],
      'that focuses',
      'That sounds',
      'Do you think',
    ],
    undefined,
    'hard'
  ),

  // Exercise D: Circle the correct word or phrase (Stative verbs)
  ...(
    [
      ["Could you explain what 'antidisestablishmentarianism' ______, please?", ['means', 'is meaning'], 0],
      ["Each song ______ 50 cents at the moment because they're on special offer.", ['only costs', 'is only costing'], 0],
      ["It ______ which of the books we've studied this term you do your essay on.", ["doesn't matter", "isn't mattering"], 0],
      ["It's only a quick call as ______ from my mobile.", ['I ring', "I'm ringing"], 1],
      ["I think ______ that woman over there. Wasn't she on that quiz show last night?", ['I recognise', "I'm recognising"], 0],
      ["Excuse me, ______ walnuts? I'm allergic to them.", ['does the nut cake contain', 'is the nut cake containing'], 0],
      ["______ that capital punishment deters people from committing murder.", ["I really don't agree", "I'm really not agreeing"], 0],
      ["Why ______ football, Mark? I thought you had a match this afternoon.", ["don't you play", "aren't you playing"], 1],
      ["Stay out of this, Simon, it ______ you at all.", ["doesn't concern", "isn't concerning"], 0],
      ["You really ______ your father when you frown like that.", ['resemble', 'are resembling'], 0],
      ["If ______ TV, turn it off!", ["you're not watching", "you don't watch"], 0],
      ["The number you have dialled ______. Please try again.", ['does not exist', 'is not existing'], 0],
      ["I want everyone to do exercise H, and that ______ you too, Anne!", ['includes', 'is including'], 0],
      ["______ the living room repainted so it's probably best if we go into the kitchen.", ["We're having", 'We have'], 0],
      ["Right now, my job ______ a huge amount of foreign travel.", ['involves', 'is involving'], 0],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u1-d-${i + 1}`, 'u1', `Exercise D #${i + 1}`, 'Stative & dynamic verbs', q, 'Choose the correct word or phrase.', opts, idx, undefined, 'medium')
  ),

  // Exercise E: Pairs of sentences with stative/dynamic verbs
  ...(
    [
      ["A: I {{1}} for a book on fly fishing. Do you have any in stock?\nB: Stan {{2}} like he's in a bad mood this morning.", [["am looking", "'m looking"], "looks"]],
      ["A: How {{1}} you {{2}} about inviting Jackie to come with us on Saturday?\nB: Britney {{3}} very well, so I've told her she can go home.", ["do", "feel", ["doesn't feel", "isn't feeling", "does not feel", "is not feeling"]]],
      ["A: Jan and I {{1}} buying a new flat.\nB: Why {{2}} you {{3}} Ray Davis to be a better songwriter than Paul McCartney?", ["are considering", "do", "consider"]],
      ["A: We {{1}} a barbecue right now, so can I call you back this evening?\nB: {{2}} the Deacons {{3}} a swimming pool?", [["are having", "'re having"], "Do", "have"]],
      ["A: The idea of going to a Greek island really {{1}} to me.\nB: Police {{2}} for witnesses to the attack.", ["appeals", "are appealing"]],
      ["A: This chicken {{1}} very fresh. I think I'll throw it away just to be on the safe side.\nB: Why {{2}} you {{3}} that chicken, Mum?", [["doesn't smell", "does not smell"], "are", "smelling"]],
      ["A: I {{1}} on you, James. Don't let me down!\nB: Whether we get there by six {{2}} on the traffic.", [["am depending", "'m depending"], "depends"]],
      ["A: Julian {{1}} a bit busy at the moment, actually.\nB: Guys, you {{2}} too noisy! Can't you keep it down, please?", [["is", "'s"], ["are being", "are"]]],
      ["A: {{1}} you {{2}} Bob would like a CD for his birthday?\nB: Oliver said he {{3}} about moving out of the city.", ["Do", "think", ["is thinking", "'s thinking"]]],
      ["A: I hear that Doug {{1}} quite a lot of Katy these days. Is that true?\nB: I {{2}} Manchester United lost again.", [["is seeing", "'s seeing"], "see"]],
    ] as [string, (string | string[])[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(
      `u1-e-${i + 1}`,
      'u1',
      `Exercise E #${i + 1}`,
      'Stative vs dynamic verb pairs',
      'Write a verb from the box (appeal, be, consider, depend, feel, have, look, see, smell, think) in the correct form in each pair of sentences.',
      tpl,
      blanks,
      undefined,
      'medium'
    )
  ),

  // Exercise F: Correct bold words (Present perfect)
  ...(
    [
      ["Tammy [been] able to swim since she was one year old. → {{1}}", "has been"],
      ["How many articles has Greg [wrote] for Newsweek? → {{1}}", "written"],
      ["Tina and Phil [still not] managed to sell their flat. → Tina and Phil still {{1}} managed to sell their flat.", ["haven't", "have not"]],
      ["[I'm] never been to China – what's it like? → {{1}}", ["I've", "I have"]],
      ["Have you heard? Carol's [breaking] her leg again. → {{1}}", "broken"],
      ["You're lucky you caught me – I've just [came] through the front door. → {{1}}", "come"],
      ["Why [you haven't tell] Sue yet that you're thinking of dropping out of the course? → {{1}}", "haven't you told"],
      ["Our family [is living] in this village for over two hundred years and we're not leaving now! → {{1}}", ["has lived", "has been living"]],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u1-f-${i + 1}`, 'u1', `Exercise F #${i + 1}`, 'Present perfect error correction', 'Rewrite the incorrect phrase in brackets correctly.', tpl, [ans], undefined, 'easy')
  ),

  // Exercise G: Circle correct (or both)
  ...(
    [
      ["They've ______ over six bags with rubbish from the beach already.", ['filled', 'been filling', 'Both are correct'], 0],
      ["Have you ______ that story in the papers about the elephant that escaped from the zoo? Apparently, they've just ______ it.", ['followed / caught', 'been following / caught', 'been following / been catching', 'Both first options / caught'], 1],
      ["We've ______ the Tower of London, Buckingham Palace and Oxford Street, and we've only been in London for three hours!", ['seen', 'been seeing', 'Both are correct'], 0],
      ["It's the first time I've ______ The Editors play live.", ['heard', 'been hearing', 'Both are correct'], 0],
      ["Jake and I have ______ about where to go on holiday for weeks but we just can't decide.", ['thought', 'been thinking', 'Both are correct'], 1],
      ["You can't want to go to the toilet already – we've only ______ for about ten minutes so far!", ['driven', 'been driving', 'Both are correct'], 1],
      ["I've ______ up all day and my feet are killing me!", ['stood', 'been standing', 'Both are correct'], 1],
      ["Has Jan ______ for the company since it started?", ['worked', 'been working', 'Both are correct'], 2],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u1-g-${i + 1}`, 'u1', `Exercise G #${i + 1}`, 'Present perfect simple vs continuous', q, 'Choose the correct word or phrase (or Both if both are correct).', opts, idx, undefined, 'medium')
  ),

  // Exercise H: Present perfect simple or continuous
  ...(
    [
      ["{{1}} (I / send off) over 18 press releases this morning so far.", [["I've sent off", "I have sent off"]]],
      ["Is it the first time {{1}} (you / ever / eat) squid?", [["you've ever eaten", "you have ever eaten"]]],
      ["{{1}} (we / wait) for you for the past two hours. Where {{2}} (you / be)?", [["We've been waiting", "We have been waiting"], "have you been"]],
      ["{{1}} (you / just / receive) an e-mail from Ruth?", ["Have you just received"]],
      ["I'm afraid {{1}} (we / get) any milk. {{2}} (we / expect) a delivery for the past four hours but {{3}} (they / show up) yet.", [["we haven't got", "we have not got"], ["We've been expecting", "We have been expecting"], ["they haven't shown up", "they have not shown up"]]],
      ["{{1}} (I / draw up) a list of people to invite to the wedding but {{2}} (I / get) very far so far. {{3}} (you / have) any thoughts about it?", [["I've been drawing up", "I have been drawing up"], ["I haven't got", "I have not got"], "Have you had"]],
      ["Oh, Clair, my {{1}} (mum / mean) to ask you for a while. Would you like to come with us to Wimbledon?", [["mum's been meaning", "mum has been meaning"]]],
    ] as [string, (string | string[])[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(`u1-h-${i + 1}`, 'u1', `Exercise H #${i + 1}`, 'Present perfect simple & continuous', 'Write the verb in brackets in the correct form. Use contractions where possible.', tpl, blanks, undefined, 'medium')
  ),

  // Exercise I: Word box (already, before, ever, for, just, recently, since, so, still, until, yet)
  ...(
    [
      ["I've {{1}} realised what's different! You've changed your hair.", "just"],
      ["My grandmother's been quite ill {{1}}, so she's coming to stay with us for a week or two.", "recently"],
      ["We've had broadband at home {{1}} about 2005.", "since"],
      ["Have you really finished your homework {{1}}? Okay, you can watch TV, then.", "already"],
      ["We've won every match we've played {{1}} far this season.", "so"],
      ["I've always lived in a big house {{1}} now, so it's taking some time to get used to being in a small flat.", "until"],
      ["We can't cancel the party now – I've {{1}} invited everyone!", ["already", "just"]],
      ["How long has Sue gone abroad {{1}}?", "for"],
      ["Don't get Matthew that game; I'm pretty sure he's got it {{1}}.", "already"],
      ["Have you {{1}} thought of going into business on your own?", "ever"],
      ["We haven't started {{1}}, so you can join in if you like.", "yet"],
      ["We've never been to New York {{1}}, so we're both really looking forward to it.", "before"],
      ["Have they been living in the neighbourhood {{1}} you moved in?", "since"],
      ["I {{1}} haven't found my sunglasses.", "still"],
      ["I've been looking for a website like this {{1}} ages!", "for"],
      ["It's strange you should ring now. We've {{1}} been talking about you.", "just"],
      ["Michael, haven't you done your homework {{1}}? I think it's time you started, isn't it?", "yet"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(
      `u1-i-${i + 1}`,
      'u1',
      `Exercise I #${i + 1}`,
      'Present perfect time adverbs',
      'Write a word from the box (already, before, ever, for, just, recently, since, so, still, until, yet) in each gap.',
      tpl,
      [ans],
      undefined,
      'easy'
    )
  ),

  // Exercise J: Open Cloze passage (Humans and other life forms)
  makeCloze(
    'u1-j-1',
    'u1',
    'Exercise J (1–15)',
    'Open cloze — Present time',
    'Write one word in each gap. (Humans and other life forms)',
    `Humans {{1}} much in common with other life forms on Earth. {{2}} the very first life forms appeared, all living things have {{3}} desperately struggling to survive the harsh and changing conditions of our planet. This has {{4}} adapting to new situations and, in many cases, has {{5}} to either evolution or extinction. We are {{6}} alone in making use of the world around us (birds use twigs to build nests, for example) or in being particularly skilful (spiders make intricate webs). Where we {{7}} differ from other life forms, however, {{8}} in our ability to record, and learn from, our collective history. In this, it {{9}} that we {{10}} unique. {{11}} is still much mankind {{12}} not know about the earliest humans, of course, but we are increasingly {{13}} a species with detailed knowledge about our past. The more we learn, the better {{14}} our chances of survival in the future. It must also be recognised, however, that we are also the only species on Earth which {{15}} managed to create the means to destroy the planet we live on.`,
    [
      'have',
      ['Since', 'since'],
      'been',
      ['meant', 'involved'],
      'led',
      'not',
      'do',
      'is',
      ['appears', 'seems'],
      'are',
      ['There', 'there'],
      'does',
      'becoming',
      'are',
      'has',
    ],
    undefined,
    'hard'
  ),
];

// ============================================================================
// UNIT 2: THINKING AND LEARNING (VOCABULARY) — Exercises A–O
// ============================================================================

const unit2Questions: Question[] = [
  // Exercise A: Circle the correct word
  ...(
    [
      ["Don't be so ______. Everything's going to be fine, you'll see!", ['optimistic', 'pessimistic'], 1],
      ["Most newspapers are usually ______ towards a certain political outlook.", ['biased', 'prejudiced'], 0],
      ["I'm slightly ______ about whether Sean's idea is going to work.", ['dubious', 'cynical'], 0],
      ["To suggest that it's possible to create a society without crime is a little ______, isn't it?", ['naïve', 'sceptical'], 0],
      ["The only ______ explanation I can think of is that Jenna got the dates wrong.", ['ingenious', 'plausible'], 1],
      ["Please don't ______ me with loads of technical terminology. Use plain, simple English!", ['baffle', 'discriminate'], 0],
      ["It's not always easy to ______ someone's suitability for a job just by talking to them in a short interview.", ['assume', 'assess'], 1],
      ["How can the government ______ spending so much on the armed forces?", ['justify', 'speculate'], 0],
      ["Looking at the damage, I would ______ that the painting will cost at least €2,000 to restore properly.", ['estimate', 'deduce'], 0],
      ["I don't think you should ______ that lots of people are going to help you with this project.", ['reflect', 'presume'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u2-a-${i + 1}`, 'u2', `Exercise A #${i + 1}`, 'Topic vocabulary: Thinking', q, 'Choose the correct word.', opts, idx, undefined, 'easy')
  ),

  // Exercise B: Word box
  ...(
    [
      ["It took me quite a long time to {{1}} what the aim of the game was.", "grasp"],
      ["The jury are still {{1}}, but they're expected to reach a verdict soon.", "deliberating"],
      ["I {{1}} from your tutor that you're thinking of changing course.", "gather"],
      ["You really have to {{1}} very hard when you are doing calligraphy.", "concentrate"],
      ["I'm seriously {{1}} asking for a pay rise tomorrow.", ["considering", "contemplating"]],
      ["How long do you {{1}} it'll take to get to Manchester?", ["reckon", "suppose"]],
      ["I don't {{1}} I could borrow your lecture notes this weekend, could I?", "suppose"],
      ["If you've ever {{1}} the question 'Why does the universe bother to exist?', then this is the book for you.", ["pondered", "considered", "contemplated"]],
      ["Let's not even {{1}} the possibility of failure.", ["contemplate", "consider"]],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(
      `u2-b-${i + 1}`,
      'u2',
      `Exercise B #${i + 1}`,
      'Topic vocabulary: Thinking',
      'Complete using the correct form of a word from the box (concentrate, consider, contemplate, deliberate, gather, grasp, ponder, reckon, suppose).',
      tpl,
      [ans],
      undefined,
      'medium'
    )
  ),

  // Exercise C: Words in the wrong sentence
  ...(
    [
      ["I'm in a real [hunch] because I've been invited to two parties on Saturday and I don't know which one to go to. → {{1}}", "dilemma"],
      ["Dave said he's got complete [guesswork] in us, and thinks we're going to do a great job. → {{1}}", "faith"],
      ["Sarah's a/an [intuition] when it comes to astrophysics, but she's not very practical in everyday things. → {{1}}", "genius"],
      ["You often need to use a little educated [notion] when you're starting a cryptic crossword. → {{1}}", "guesswork"],
      ["I've got a/an [ideology] that someone in this office is going to get promoted soon. → {{1}}", ["hunch", "intuition"]],
      ["Communism and capitalism are very different types of [dilemma]. → {{1}}", "ideology"],
      ["Who gave you the [faith] for the main character in the book? → {{1}}", "inspiration"],
      ["Detective Tacker had absolutely no evidence that Roddard was involved, but all his [paradox] told him that he was. → {{1}}", "intuition"],
      ["I've got a small [inspiration] about the exam syllabus. Should I talk to Mrs Jacobs about it? → {{1}}", "query"],
      ["Paying mothers a salary to raise their children is an interesting [genius]. → {{1}}", "notion"],
      ["The fact that more people would come here if the place wasn't so crowded is a real [query]. → {{1}}", "paradox"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(
      `u2-c-${i + 1}`,
      'u2',
      `Exercise C #${i + 1}`,
      'Topic vocabulary: Thinking nouns',
      'The word in brackets is in the wrong sentence. Write the correct word from the Exercise C set (dilemma, faith, genius, guesswork, hunch, ideology, inspiration, intuition, notion, paradox, query).',
      tpl,
      [ans],
      undefined,
      'medium'
    )
  ),

  // Exercise D: Letter to the editor (Multiple-choice cloze)
  ...(
    [
      ["Firstly, the system only views the weakest learners as having special (1) ______.", ['requests', 'desires', 'needs', 'wants'], 2],
      ["The brightest and most (2) ______ students are not encouraged to develop to their full potential.", ['inattentive', 'ignorant', 'intensive', 'conscientious'], 3],
      ["My fifteen-year-old daughter, for example, has just spent the last month or so (3) ______ for exams.", ['cramming', 'lecturing', 'reading', 'practising'], 0],
      ["These aren't even real, important exams, as her GCSEs will be next year. They're just (4) ______ exams.", ['false', 'mock', 'fake', 'artificial'], 1],
      ["Is the work she's been doing really going to make her more (5) ______ about her subjects, or will she forget it all tomorrow?", ['knowledgeable', 'intellectual', 'academic', 'intelligent'], 0],
      ["Thirdly, the standard (6) ______ doesn't give students any tuition in developing practical skills.", ['timetable', 'lecture', 'seminar', 'curriculum'], 3],
      ["Thirdly, the standard curriculum doesn't give students any (7) ______ in developing practical work-related, living and social skills.", ['lesson', 'subject', 'tuition', 'tutorial'], 2],
      ["How many students entering university have the first idea what the difference is between (8) ______ someone else's work and making good use of someone else's ideas?", ['writing', 'going over', 'plagiarising', 'repeating'], 2],
      ["How many of them are really able to go about (9) ______ – a skill that's essential at university because there are no teachers to tell you what to do?", ['reviewing', 'revision', 'distance learning', 'self-study'], 3],
      ["Indeed, how many students (10) ______ from university totally unable to spell even simple English words correctly?", ['qualify', 'graduate', 'depart', 'exit'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u2-d-${i + 1}`, 'u2', `Exercise D #${i + 1}`, 'Topic vocabulary: Learning', q, 'Letter to the editor — Choose the correct word.', opts, idx, undefined, 'medium')
  ),

  // Exercise E: Phrasal verbs matching
  ...(
    [
      ["I'm going to have to mull this ...", ['together exactly what happened that evening.', "in the fact that he'd never see her again.", 'up a brilliant excuse to tell Rachel.', 'over for a while before I make a final decision.'], 3],
      ["Detectives are still trying to piece ...", ['together exactly what happened that evening.', 'this through properly yet.', 'out how to get everyone to the sports centre without Phil knowing.', 'upon such a great idea for a website.'], 0],
      ["It took him a very long time to take ...", ['together exactly what happened that evening.', "in the fact that he'd never see her again.", 'up a brilliant excuse to tell Rachel.', 'over for a while before I make a final decision.'], 1],
      ["Tell us how you hit ...", ['this through properly yet.', 'out how to get everyone to the sports centre without Phil knowing.', 'upon such a great idea for a website.', 'up a brilliant excuse to tell Rachel.'], 2],
      ["It took us ages to figure ...", ['together exactly what happened that evening.', 'this through properly yet.', 'out how to get everyone to the sports centre without Phil knowing.', 'upon such a great idea for a website.'], 2],
      ["I've just thought ...", ['up a brilliant excuse to tell Rachel.', 'over for a while before I make a final decision.', 'this through properly yet.', "in the fact that he'd never see her again."], 0],
      ["I'm not sure we've thought ...", ['up a brilliant excuse to tell Rachel.', 'over for a while before I make a final decision.', 'this through properly yet.', 'out how to get everyone to the sports centre without Phil knowing.'], 2],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u2-e-${i + 1}`, 'u2', `Exercise E #${i + 1}`, 'Phrasal verbs (Thinking)', q, 'Match to make a complete sentence.', opts, idx, undefined, 'easy')
  ),

  // Exercise F: Phrasal verbs sentence completion
  ...(
    [
      ["I need to consider your offer very carefully before I make a decision.\n→ I need to {{1}} over your offer very carefully before I make a decision.", ["think"]],
      ["Lee had the brilliant idea of booking a clown for the end-of-term party.\n→ Lee came {{1}} {{2}} the brilliant idea of booking a clown for the end-of-term party.", ["up", "with"]],
      ["It's time you realised that you've got responsibilities now.\n→ It's time you faced {{1}} {{2}} the fact that you've got responsibilities now.", ["up", "to"]],
      ["I'm going to have to improve my spoken German before I go to Munich.\n→ I'm going to have to brush {{1}} {{2}} my spoken German before I go to Munich.", ["up", "on"]],
      ["I didn't like the idea at first but now I do.\n→ I didn't like the idea at first but I've {{1}} round {{2}} it now.", ["come", "to"]],
      ["It's a general knowledge quiz so you can't do any revision for it.\n→ There's nothing to swot {{1}} {{2}} as it's a general knowledge quiz.", ["up", "on"]],
      ["We were right at the back of the hall so I couldn't hear what the speaker was saying.\n→ I was unable to {{1}} out what the speaker was saying because we were right at the back of the hall.", ["make"]],
      ["We finally thought of a way to get the band into the hotel without the press knowing.\n→ We finally puzzled {{1}} a way to get the band into the hotel without the press knowing.", ["out"]],
      ["I've found out a lot of information about the history of English language teaching recently.\n→ I've been {{1}} up on the history of English language teaching recently.", ["reading"]],
    ] as [string, string[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(`u2-f-${i + 1}`, 'u2', `Exercise F #${i + 1}`, 'Phrasal verbs', 'Write one word in each gap so the second sentence has a similar meaning.', tpl, blanks, undefined, 'medium')
  ),

  // Exercise G: Phrasal verbs with 'out' connected to finding information
  ...(
    [
      ["Did you **find out** what time the parents' meeting is?", true, "'find out' means to discover information."],
      ["I've been **checking out** whether it's better to go by ferry or plane.", true, "'check out' means to investigate / find out information."],
      ["Susie reckons she's **sussed out** a great way to get into the club for free.", true, "'suss out' means to work out or discover."],
      ["We all **piled out** into the playground.", false, "'pile out' refers to physical movement leaving a place, not finding information."],
      ["I can't **figure out** how to change my password.", true, "'figure out' means to understand or solve by thinking."],
      ["The band were completely **drowned out** by all the screaming fans.", false, "'drown out' means to make a sound impossible to hear."],
      ["I'm going to **sound Bob out** about his investing in the company.", true, "'sound sb out' means to find out someone's views or intentions."],
      ["Two essays really do **stand out** from the rest.", false, "'stand out' means to be noticeably better or more prominent."],
      ["Jan's good at keeping secrets, so you'll have to **worm it out** of her!", true, "'worm sth out of sb' means to gradually get information from someone."],
      ["None of us could **fathom out** why the experiment wasn't working.", true, "'fathom out' means to understand or find the reason for something."],
    ] as [string, boolean, string][]
  ).map(([stmt, ans, exp], i) =>
    makeTf(
      `u2-g-${i + 1}`,
      'u2',
      `Exercise G #${i + 1}`,
      'Phrasal verbs with out',
      `Is the phrasal verb connected to finding information? — ${stmt}`,
      stmt,
      ans,
      exp,
      'medium'
    )
  ),

  // Exercise H: Phrases, patterns and collocations (one word)
  ...(
    [
      ["Jim seems to be {{1}} the misapprehension that tomorrow's a holiday. It isn't.", "under"],
      ["These findings cast doubt {{1}} previous research done in this field.", "on"],
      ["This photo's a little {{1}} of focus, but you can still see their faces.", "out"],
      ["Look {{1}} the bright side – it's nearly the end of term.", "on"],
      ["I'm not against animal testing {{1}} principle.", "in"],
      ["I think I'll always associate this song {{1}} our holiday in Majorca.", "with"],
      ["You have to bear {{1}} mind that there'll be quite a few children there.", "in"],
      ["Where did Susan's belief {{1}} reincarnation come from?", "in"],
      ["Dad said that my borrowing the car tonight was {{1}} of the question.", "out"],
      ["Hearing the news about Caroline put my small problems {{1}} perspective.", "into"],
      ["What's the best course of action from your point {{1}} view?", "of"],
      ["You were hired {{1}} the basis that you would be able to work on Sundays.", "on"],
      ["{{1}} balance, I think the government's doing a reasonable job.", ["On", "on"]],
      ["We haven't taken Julie's thoughts {{1}} account at all.", "into"],
      ["{{1}} conclusion, I'd like to thank everyone who supported me during the early years.", ["In", "in"]],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u2-h-${i + 1}`, 'u2', `Exercise H #${i + 1}`, 'Phrases & collocations', 'Write one word in each gap.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise I: One word in all three sentences
  ...(
    [
      ["• I was so tired that I couldn't even think {{1}}.\n• I'll come (same word) to the point – you're fired!\n• It's time to set the record (same word) about what really happened that night.", "straight"],
      ["• She's only eight, but she has the {{1}} age of an 18-year-old.\n• Many (same word) illnesses can be cured these days.\n• I'm not very good at (same word) arithmetic.", "mental"],
      ["• Philip does a very funny {{1}} of Tony.\n• You really made an (same word) on Pete – he hasn't stopped talking about you!\n• Why was I under the (same word) that the exam was on Thursday?", "impression"],
      ["• Carter was the {{1}} behind the whole criminal operation.\n• Could I just pick your (same word) about good places to eat around here?\n• We sat there racking our (same word) trying to think of a place to take Paul and Doug in the evening.", "brains"],
      ["• Someone with no {{1}} of smell can't taste food well either.\n• I can't make (same word) of this film at all – what's going on?\n• Unplugging a toaster before you try to fix it is just common (same word), isn't it?", "sense"],
      ["• I thought Gordon's new invention wouldn't work at all, but in fact it worked like a {{1}}.\n• Winning a cruise on the Queen Mary was a (same word) come true for me and Albert.\n• I've had the same recurring (same word) for four nights in a row.", "dream"],
      ["• Motorists should always show {{1}} for pedestrians crossing the street at a zebra crossing.\n• I'll give some (same word) to your proposals and get back to you.\n• We stupidly didn't take changes in interest rates into (same word) when we got a mortgage for our house.", "consideration"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u2-i-${i + 1}`, 'u2', `Exercise I #${i + 1}`, 'Gapped sentences (1 word for 3 sentences)', 'Write ONE word which can be used in all three sentences.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise J: Open cloze (DTOI)
  makeCloze(
    'u2-j-1',
    'u2',
    'Exercise J (1–6)',
    'Collocations in context',
    'Write one word in each gap.',
    `I read this week that a new organisation called Don't Trust Online Information has been formed. The founder, Douglas Haverford-West, is quoted as saying, 'It's {{1}} my principles to trust anything I read on the Internet. I've started this organisation {{2}} the belief that there are millions like me who {{3}} their doubts about information presented as fact that has not gone through a thorough editorial process. There's no question {{4}} us shutting down the Internet – we don't want to do that – but DTOI has been set up with a {{5}} to raising awareness.' I sympathise with Haverford-West, but I believe he's wrong. I made up my {{6}} long ago not to completely trust anything I heard or read. Whether it's on the Internet or, say, in a newspaper, is irrelevant in my opinion.`,
    ['against', 'in', 'have', 'of', 'view', 'mind'],
    undefined,
    'medium'
  ),

  // Exercise K: Key-word transformations
  ...(
    [
      ["I never thought that we'd have legal problems. [crossed]\n→ It {{1}} that we'd have legal problems.", ["never crossed my mind"]],
      ["I've decided that teaching is not the right profession for me. [conclusion]\n→ I've {{1}} that teaching is not the right profession for me.", ["come to the conclusion", "arrived at the conclusion", "reached the conclusion"]],
      ["Could you tell me where you were last night, Mr Johnson? [account]\n→ Could you {{1}} your whereabouts last night, Mr Johnson?", ["give an account of"]],
      ["The journalist pretended that she was a parent of one of the children. [false]\n→ The journalist {{1}} that she was a parent of one of the children.", ["gave the false impression"]],
      ["You have to use logic and lateral thinking in equal measure in this job. [strike]\n→ You have to {{1}} logic and lateral thinking in this job.", ["strike a balance between"]],
      ["I didn't tell Angie because I didn't want to hurt Eddie's feelings. [consideration]\n→ I didn't tell Angie {{1}} Eddie.", ["out of consideration for"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u2-k-${i + 1}`, 'u2', `Exercise K #${i + 1}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets (do not change it).', tpl, [ans], undefined, 'hard')
  ),

  // Exercise L: Idioms
  ...(
    [
      ["The name Alan Hickson rings a {{1}}, but I can't place him.", "bell"],
      ["Stop wasting time splitting {{1}} and look at the big picture.", "hairs"],
      ["Ask Simon about the sales targets. He always knows what's {{1}}.", "what"],
      ["You've got to have your {{1}} about you to succeed in advertising.", "wits"],
      ["Don't let success go to your {{1}}, will you?", "head"],
      ["No one told us that Diana was leaving, but we all put two and {{1}} together.", "two"],
      ["I'm going to go round the {{1}} if they don't turn that music down soon.", "bend"],
      ["Let's take {{1}} of the situation before we make a final decision.", "stock"],
      ["How did they manage to keep me completely in the {{1}} about this for so long?", "dark"],
      ["The problem with Jane is that sometimes she can't see the {{1}} for the trees.", "wood"],
      ["It took Dan a long time to understand what was going on. He's usually quicker on the {{1}} than that, isn't he?", "uptake"],
      ["Frankly, you're completely wrong and you haven't got a {{1}} to stand on.", "leg"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(
      `u2-l-${i + 1}`,
      'u2',
      `Exercise L #${i + 1}`,
      'Idioms (Thinking)',
      'Complete using a word from the box (bell, bend, dark, hairs, head, leg, stock, two, uptake, what, wits, wood).',
      tpl,
      [ans],
      undefined,
      'medium'
    )
  ),

  // Exercise M: Word formation
  ...(
    [
      ["There was quite a bit of {{1}} because the examiner handed out the wrong exam papers. (CONFUSE)", "confusion"],
      ["You're acting completely {{1}}. Just calm down and pull yourself together. (RATIONAL)", "irrationally"],
      ["Einstein's {{1}} went unnoticed at school. (BRILLIANT)", "brilliance"],
      ["This is generally considered to be the {{1}} guide to Australia. (DEFINE)", "definitive"],
      ["It's absolutely {{1}} why the council decided to close down the youth club. (EXPLAIN)", "inexplicable"],
      ["I just stood there and listened in {{1}} as Ben told me the news. (BELIEVE)", "disbelief"],
      ["Greg's {{1}} to say the least, so I wouldn't ask him to choose a hotel. (DECIDE)", "indecisive"],
      ["Many children create {{1}} friends to talk to. (IMAGINE)", "imaginary"],
      ["He was found not guilty by reason of {{1}} and so was sent to a mental institution rather than prison. (SANE)", "insanity"],
      ["Your argument is {{1}}. Just because you want me to be a doctor doesn't mean I want to be one. (LOGIC)", "illogical"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u2-m-${i + 1}`, 'u2', `Exercise M #${i + 1}`, 'Word formation', 'Change the form of the word in capitals.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise N: Prefix il-
  ...(
    [
      ["Doctors' handwriting is usually **illegible**.", true, "'illegible' is the negative of 'legible'."],
      ["There's a beautiful **illustration** on page six.", false, "'illustration' is not a negative prefix form."],
      ["People who are **illiterate** may need some help filling in forms.", true, "'illiterate' is the negative of 'literate'."],
      ["She had an **illustrious** career as a local politician.", false, "'illustrious' means well-known and respected, not a negative form."],
      ["It's a totally **illiberal** law that's just going to restrict our freedoms further.", true, "'illiberal' is the negative of 'liberal'."],
      ["Several senior politicians have resigned over the **illegality** of the war.", true, "'illegality' is the negative of 'legality'."],
      ["**Illegitimate** children were given very little social recognition in the past.", true, "'illegitimate' is the negative of 'legitimate'."],
      ["The magician didn't really cut his assistant in two – it was only an **illusion**.", false, "'illusion' is not a negative il- prefix form."],
      ["The lights **illuminated** the building beautifully at night.", false, "'illuminate' means to light up, not a negative form."],
    ] as [string, boolean, string][]
  ).map(([stmt, ans, exp], i) =>
    makeTf(`u2-n-${i + 1}`, 'u2', `Exercise N #${i + 1}`, 'Prefix il-', `Is the bold word a negative form of a positive word? — ${stmt}`, stmt, ans, exp, 'easy')
  ),

  // Exercise O: Word formation passage (Rhetoric)
  makeCloze(
    'u2-o-1',
    'u2',
    'Exercise O (1–10)',
    'Word formation — Rhetoric',
    'Use the word given in capitals to form a word that fits in each space.',
    `The {{1}} (CONCEIVE) of 'rhetoric', or effective public speaking, dates back thousands of years. The underlying {{2}} (ASSUME) behind rhetoric is that how you present an argument can greatly influence whether people are persuaded by you or not. There is {{3}} (DOUBT) plenty of evidence to support this idea – it's practically {{4}} (THINK), for example, for a successful politician to be a poor communicator – but is it just a question of style winning over substance? Certainly, it is often said of politicians that they talk complete {{5}} (SENSE) but what they say they say with such {{6}} (CONVINCE) that we tend to believe them, at least when they're in opposition. On the other hand, {{7}} (WISE) and knowledge are of little value if you cannot communicate them effectively to your peers or to the next generation. It is the combination of clear {{8}} (REASON), sound {{9}} (JUDGE) and effective presentation and communication skills that defines true rhetoric. A true rhetorician should always come across as knowledgeable, and never as {{10}} (OPINION) or ignorant.`,
    [
      'concept',
      'assumption',
      ['undoubtedly', 'doubtless'],
      'unthinkable',
      'nonsense',
      'conviction',
      'wisdom',
      'reasoning',
      ['judgement', 'judgment'],
      'opinionated',
    ],
    undefined,
    'hard'
  ),
];

// ============================================================================
// REVIEW 1: UNITS 1 AND 2 — Exercises A–E
// ============================================================================

const review1Questions: Question[] = [
  // Exercise A: Word formation passage (1–10)
  makeCloze(
    'r1-a-1',
    'r1',
    'Exercise A (1–10)',
    'Word formation',
    'Use the word given in capitals to form a word that fits in each space.',
    `Students learning English as a second language are sometimes given a word by their teacher and asked to give an {{1}} (EXPLAIN) as to what that word means; in other words, to provide a {{2}} (DEFINE). The {{3}} (ASSUME) is that if you know a word, you can define it. {{4}} (LOGIC), that might make sense, but in reality it is not always {{5}} (REASON) to assume that. There are words and phrases that even native speakers use in conversation without much {{6}} (THINK) which can lead to {{7}} (CONFUSE) when you ask a native speaker to define them. Take the {{8}} (CONCEIVE) of 'zeitgeist', for example, which has entered English from German. It's {{9}} (DOUBT) much easier to use than it is to define. With a word like 'zeitgeist', it may be more {{10}} (SENSE) to test the student's understanding in ways other than asking them to define it.`,
    [
      'explanation',
      'definition',
      'assumption',
      ['Logically', 'logically'],
      'reasonable',
      'thought',
      'confusion',
      'concept',
      'undoubtedly',
      'sensible',
    ],
    undefined,
    'hard'
  ),

  // Exercise B: Key-word transformations (11–18)
  ...(
    [
      [11, "I'm never going to forget to consider Darren's views when I make a decision again. [account]\n→ That's the last time I {{1}} when I make a decision.", ["forget to take Darren's views into account", "forget to take into account Darren's views", "forget to take account of Darren's views"]],
      [12, "I don't know how on earth she thinks of such brilliant plots for her novels. [come]\n→ How on earth {{1}} such brilliant plots for her novels?", ["does she come up with"]],
      [13, "I'm sure Nancy is still presuming that the party starts at nine. [impression]\n→ I'm sure Nancy {{1}} that the party starts at nine.", ["is still under the impression"]],
      [14, "Sean, do you know yet what you're doing this evening? [mind]\n→ Sean, {{1}} yet what you're doing this evening?", ["have you made up your mind", "have you made your mind up"]],
      [15, "I told Jeanne, thinking that she'd be supportive – how wrong I was! [belief]\n→ I told Jeanne {{1}} that she'd be supportive – how wrong I was!", ["in the belief", "in the mistaken belief"]],
      [16, "There's no way that you're staying out all night with your friends, I'm afraid. [question]\n→ Your staying out all night with your friends {{1}}, I'm afraid.", ["is out of the question"]],
      [17, "I'm glad you now see sense and agree that your parents are right. [senses]\n→ I'm glad {{1}} and agree that your parents are right.", ["you've come to your senses", "you've now come to your senses", "you have come to your senses", "you have now come to your senses"]],
      [18, "I think you think – wrongly – that this is all a conspiracy against you. [misapprehension]\n→ I think {{1}} that this is all a conspiracy against you.", ["you are under the misapprehension", "you're under the misapprehension"]],
    ] as [number, string, string[]][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r1-b-${num}`, 'r1', `Exercise B #${num}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise C: Idioms one word (19–26)
  ...(
    [
      [19, "You really have to have your {{1}} about you when driving through Birmingham.", "wits"],
      [20, "It's a typical example of not being able to see the {{1}} for the trees.", "wood"],
      [21, "Bill Denver? That name rings a {{1}}.", "bell"],
      [22, "Don't let success go to your {{1}}, whatever you do!", "head"],
      [23, "We were kept completely in the {{1}} about what was going on – they didn't tell us anything!", "dark"],
      [24, "Am I going round the {{1}} or did you just ask me to marry you?", "bend"],
      [25, "He'll never win the court case. My solicitor says he doesn't have a {{1}} to stand on.", "leg"],
      [26, "Dawn's a bit slow on the {{1}} sometimes, so maybe she didn't realise you were suggesting she gave you a job.", "uptake"],
    ] as [number, string, string][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r1-c-${num}`, 'r1', `Exercise C #${num}`, 'Idioms review', 'Write one word in each gap.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise D: Circle the correct word (27–34)
  ...(
    [
      [27, "We're still trying to ______ together exactly what went wrong.", ['part', 'piece', 'set'], 1],
      [28, "It's too much information for me to ______ in in one go.", ['take', 'read', 'get'], 0],
      [29, "You'd better ______ up a very good excuse why you didn't come to the meeting.", ['create', 'think', 'work'], 1],
      [30, "Let me mull this ______ for a while and then I'll get back to you.", ['about', 'in', 'over'], 2],
      [31, "Toni was totally opposed at first but I think she's ______ around to the idea now.", ['come', 'made', 'taken'], 0],
      [32, "I think you should face up ______ the fact that our relationship's over.", ['on', 'with', 'to'], 2],
      [33, "We're still trying to ______ out how the burglars got in.", ['figure', 'think', 'guess'], 0],
      [34, "I'm going to have to ______ up on what all the road signs mean before my driving test.", ['learn', 'swot', 'look'], 1],
    ] as [number, string, string[], number][]
  ).map(([num, q, opts, idx]) =>
    makeMcq(`r1-d-${num}`, 'r1', `Exercise D #${num}`, 'Phrasal verbs review', q, 'Choose the correct word.', opts, idx, undefined, 'easy')
  ),

  // Exercise E: Multiple choice (35–42)
  ...(
    [
      [35, "I'm in a real ______ and I just don't know what to do.", ['dilemma', 'paradox', 'query', 'hunch'], 0],
      [36, "They're staying in rented accommodation for the time ______.", ['going', 'making', 'doing', 'being'], 3],
      [37, "Is it really the first time ______ first class?", ['you ever fly', "you're ever flying", "you've ever flown", "you've ever been flying"], 2],
      [38, "______ getting a pet tarantula?", ['Does Claire really think of', 'Is Claire really thinking of', 'Has Claire really thought that', 'Has Claire really been thinking that'], 1],
      [39, "______ Alan for hours but he just doesn't answer his mobile. I hope nothing's wrong.", ['I call', "I'm calling", "I've called", "I've been calling"], 3],
      [40, "Looking at your CV, I ______ you used to live in Australia.", ['gather', 'do gather', 'am gathering', 'have gathered'], 0],
      [41, "I ______ it's going to snow tonight, don't you?", ['speculate', 'reflect', 'reckon', 'ponder'], 2],
      [42, "'Have you finished with the paper yet?' 'I've ______ started reading it!'", ['even', 'just', 'still', 'already'], 1],
    ] as [number, string, string[], number][]
  ).map(([num, q, opts, idx]) =>
    makeMcq(`r1-e-${num}`, 'r1', `Exercise E #${num}`, 'Grammar & Vocabulary review', q, 'Choose the correct answer.', opts, idx, undefined, 'medium')
  ),
];

export const UNITS_1_2_QUESTIONS: Question[] = [
  ...unit1Questions,
  ...unit2Questions,
  ...review1Questions,
];
