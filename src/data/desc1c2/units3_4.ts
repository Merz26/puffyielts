import { Question } from '../../types';
import { makeCloze, makeMcq, makeTf } from './builders';

// ============================================================================
// UNIT 3: PAST TIME (GRAMMAR) — Exercises A–J
// ============================================================================

const unit3Questions: Question[] = [
  // Exercise A: Circle the correct word or phrase
  ...(
    [
      ["Rick should know about the meeting because I ______ him about it yesterday.", ['told', 'have told'], 0],
      ["______ last July while you were both backpacking around Europe?", ['Did you meet', 'Have you met'], 0],
      ["I'm resigning because the pressure at work ______ too much for me.", ['has become', 'became'], 0],
      ["A month ago, I ______ a letter from Neil, but I haven't replied.", ['got', 'have got'], 0],
      ["Julie ______ anxious to speak to you since she heard about your accident.", ['was', 'has been'], 1],
      ["I ______ no idea you were such a good chess player.", ['had', 'have had'], 0],
      ["If you ______, put your hand up and I'll collect your exam paper.", ['finished', 'have finished'], 1],
      ["There ______ a number of different reasons for our divorce.", ['were', 'have been'], 0],
      ["It was my birthday last week and my grandad ______ me a new laptop.", ['gave', 'has given'], 0],
      ["I don't know who's responsible because I ______ here long.", ["didn't work", "haven't worked"], 1],
      ["My brother and I ______ to chew gum when we were young.", ['were never allowed', 'have never been allowed'], 0],
      ["My parents ______ me to a private school until I was 12.", ['sent', 'have sent'], 0],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u3-a-${i + 1}`, 'u3', `Exercise A #${i + 1}`, 'Past simple vs present perfect', q, 'Choose the correct word or phrase.', opts, idx, undefined, 'easy')
  ),

  // Exercise B: Past simple or past continuous (active/passive)
  ...(
    [
      ["When the explosion happened, hundreds of people {{1}} (pass) through the airport.", ["were passing"]],
      ["When I heard the phone ring, I {{1}} (stop) writing to answer it.", ["stopped"]],
      ["Amy {{1}} (read), so she didn't see me walking past.", ["was reading"]],
      ["I {{1}} (have) piano lessons every week from the age of six onwards.", ["had"]],
      ["We decided to leave the beach because it {{1}} (get) dark and we wanted to get home while there was still some light.", ["was getting"]],
      ["{{1}} Jessica already {{2}} (think) of leaving university before she failed her first year exams?", ["Was", "thinking"]],
      ["Since the hotel had a pool, {{1}} you {{2}} (swim) every day?", ["did", "swim"]],
      ["The Industrial Revolution {{1}} (attract) many people from the country to the city.", ["attracted"]],
      ["The Hubble Space Telescope {{1}} (put) into orbit around the Earth in 1990.", ["was put"]],
      ["Sorry I couldn't come on Friday, but I {{1}} (work) on my project.", ["was working"]],
      ["By the time we {{1}} (arrive), the party was almost over.", ["arrived"]],
      ["The national park {{1}} (create) to protect local wildlife.", ["was created"]],
    ] as [string, string[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(`u3-b-${i + 1}`, 'u3', `Exercise B #${i + 1}`, 'Past simple & past continuous', 'Write the verb in brackets in the correct form (past simple or past continuous; active or passive).', tpl, blanks, undefined, 'easy')
  ),

  // Exercise C: Narrative passage (High-tech trouble, 22 gaps)
  makeCloze(
    'u3-c-1',
    'u3',
    'Exercise C (1–22)',
    'Narrative tenses — High-tech trouble',
    'Write a verb from the box (appear, check, complete, disappear, get, go, kidnap, look, make, mean, open, press, race, rain, remind, see, start, take, travel, wait, wear, work) in the correct form in each gap.',
    `It all {{1}} as I made my way home from work. We {{2}} on a top secret computer program, and everyone {{3}} pretty nervous about finishing on time, so it was good to get away from the office. It {{4}} and it seemed like everyone {{5}} home at the same time, anxious to avoid getting wet. I {{6}} down into the underground station and {{7}} for the train when I {{8}} her at the end of the platform. She {{9}} a red leather jacket that {{10}} me of something I'd seen in a film, although I couldn't remember when. As I watched, she {{11}} her handbag and {{12}} out what looked like a hand-held computer. She {{13}} something on the screen, then {{14}} in my direction. Suddenly, my mobile phone {{15}} a sound that {{16}} I had a text message. Frowning, I {{17}} a key and the message {{18}}: 'We {{19}} your daughter. We know you {{20}} the program. Follow the woman in red.' I looked up just as she {{21}} around the corner. I {{22}} after her.`,
    [
      'started',
      ['were working', 'had been working'],
      'was getting',
      'was raining',
      'was travelling',
      'went',
      'was waiting',
      'saw',
      'was wearing',
      'reminded',
      'opened',
      'took',
      'checked',
      'looked',
      'made',
      'meant',
      'pressed',
      'appeared',
      ['have kidnapped', "'ve kidnapped"],
      ['have completed', "'ve completed"],
      ['disappeared', 'was disappearing'],
      'raced',
    ],
    undefined,
    'hard'
  ),

  // Exercise D: One verb in the wrong tense — rewrite correctly
  ...(
    [
      ["I've been having a lot of problems with my computer recently and so I got a technician to come and have a look at it, but she [has told] me that it was because I wasn't using it properly.\nCorrect form: {{1}}", "told"],
      ["It [was] a few days since I heard from Roger, but he left Russia last Monday and he was planning to arrive in China yesterday, so I called his mum to see if she had heard anything.\nCorrect form: {{1}}", ["is", "has been"]],
      ["Patricia and I were having a really good discussion when Jason suddenly appeared and decided that he wanted to join in, even though he [has known] absolutely nothing about what we were talking about.\nCorrect form: {{1}}", "knew"],
      ["I [had never been visiting] a working prison before, so when the opportunity came up I was really eager to have a look around and I certainly wasn't disappointed, although we weren't actually allowed to see the area where the prisoners live.\nCorrect form: {{1}}", "had never visited"],
      ["Charlie didn't know what Callum had said to Imogen, but he could see immediately that she had been crying and he [was putting] his arm around her to comfort her, which made her feel a little better.\nCorrect form: {{1}}", "put"],
      ["Although there was no reason to doubt what Alex said, I [was ringing] Rick to check and he told me that Alex had been right and the concert really had been cancelled because the lead singer had come down with flu.\nCorrect form: {{1}}", "rang"],
      ["The year before, I had given Lisa a CD for her birthday, but this particular year I wanted to surprise her, so I went into town and I was looking round the shops when suddenly I [had seen] an old-fashioned hat, and it was her size, so I immediately bought it.\nCorrect form: {{1}}", "saw"],
      ["Olivia was cycling to school, as she usually did on those days when her father was working and wasn't able to drive her, when she [was passing] an old woman, who was waiting for the lights to change so that she could cross the road.\nCorrect form: {{1}}", "passed"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u3-d-${i + 1}`, 'u3', `Exercise D #${i + 1}`, 'Past tense error correction', 'Write the incorrect verb in brackets in the correct tense.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise E: Past continuous or present perfect continuous
  ...(
    [
      ["'Why are you out of breath?' 'Because I {{1}} for the last hour.' (exercise)", ["have been exercising", "'ve been exercising"]],
      ["'Your light was on when I walked past last night.' 'Yes, I {{1}} online to my cousin in Australia.' (chat)", "was chatting"],
      ["'You've really improved on the flute.' 'Well, I hope so because I {{1}} a lot lately.' (practise)", ["have been practising", "'ve been practising"]],
      ["'You're not jealous of my other friends, are you?' 'No, but you {{1}} quite a lot of them recently.' (see)", ["have been seeing", "'ve been seeing"]],
      ["'I didn't wake you up, did I?' 'No, I {{1}}.' (sleep)", ["wasn't sleeping", "was not sleeping"]],
      ["'Did you quit your job in the end?' 'I {{1}} of doing so for a long time, but then I decided not to.' (think)", "was thinking"],
      ["'Why is your street such a mess?' 'Oh, the council {{1}} up the roads, but they should finish this weekend.' (dig)", ["have been digging", "has been digging"]],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u3-e-${i + 1}`, 'u3', `Exercise E #${i + 1}`, 'Past continuous vs present perfect continuous', 'Write the verb in brackets in the past continuous or present perfect continuous.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise F: Past simple & past perfect
  ...(
    [
      ["The ambulance {{1}} (leave) by the time the reporters {{2}} (get) to the scene of the accident.", ["had left", "got"]],
      ["Before I {{1}} (meet) Dr Christian, I {{2}} (see) a number of different specialists.", ["met", "had seen"]],
      ["It {{1}} (be) only the second time I {{2}} (ever / be) in a helicopter.", ["was", "had ever been"]],
      ["Up to the moment when Mr O'Donnell {{1}} (say) 'You're fired', I {{2}} (have) no idea why he wanted to see me.", ["said", "had had"]],
      ["When Tonya {{1}} (finish) eating, she {{2}} (ask) the waiter to bring the bill.", ["had finished", "asked"]],
      ["Luckily, I {{1}} (just / reach) the end of my essay when the teacher {{2}} (tell) us all to put our pens down.", ["had just reached", "told"]],
      ["We {{1}} (do) everything we had to do by five, so we {{2}} (decide) to go out for a coffee.", ["had done", "decided"]],
      ["I {{1}} (not / want) Mrs Thomas's young son to touch my ornaments because I {{2}} (just / clean) them.", [["didn't want", "did not want"], "had just cleaned"]],
      ["My mum {{1}} (be) annoyed with me because I {{2}} (forget) to get milk when I was at the shop.", ["was", "had forgotten"]],
      ["I {{1}} (get) Janine a book for her birthday, but she {{2}} (read) it before.", ["got", "had read"]],
    ] as [string, (string | string[])[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(`u3-f-${i + 1}`, 'u3', `Exercise F #${i + 1}`, 'Past simple & past perfect', 'Write one verb in the past simple and the other in the past perfect.', tpl, blanks, undefined, 'easy')
  ),

  // Exercise G: The mobile phone (Tick ✓ or rewrite)
  makeCloze(
    'u3-g-1',
    'u3',
    'Exercise G (1–12)',
    'Tense correction — The mobile phone',
    'If the phrase in brackets is correct, type ✓ (or correct). If it is incorrect, write the correct form.',
    `People [have been dreaming] {{1}} of having a personal means of communication for a long time. In the late 1960s, the idea [had seemed] {{2}} so far in the future that it [was included] {{3}} in the science fiction series, Star Trek. Since the 1980s, however, mobiles [became] {{4}} a part of everyday life. Although they [were initially seen] {{5}} as a status symbol for successful business people, mobile use [had spread] {{6}} to include practically everyone in the developed world, old and young alike. The impact on social life [had been] {{7}} enormous. We have got used to the idea of having constantly changing social plans, where a quick phone call is all it takes to rearrange things. Before this was possible, there were many occasions when friends who [had arranged] {{8}} to meet completely [had missed] {{9}} each other because of a slight misunderstanding. People would often have to make very careful arrangements to be sure of meeting up. As mobiles [have been becoming] {{10}} more popular, so they [have become] {{11}} more powerful. The large, unreliable mobile phone of the 1980s [has evolved] {{12}} into the small, stylish camera phone of today.`,
    [
      '✓',
      'seemed',
      '✓',
      'have become',
      '✓',
      'has spread',
      'has been',
      '✓',
      'missed',
      'have become',
      '✓',
      '✓',
    ],
    undefined,
    'hard'
  ),

  // Exercise H: Key-word transformations
  ...(
    [
      ["I started working at eight and I was still working at six in the evening, when you called. [been]\n→ When you called, {{1}} ten hours.", ["I had been working for", "I'd been working for"]],
      ["We often went to the seaside with our grandparents as children. [would]\n→ Our grandparents {{1}} to the seaside as children.", ["would often take us"]],
      ["It's about seven years now since Laura started to learn Russian. [learning]\n→ Laura {{1}} seven years.", ["has been learning Russian for about"]],
      ["Being with the older children soon stopped being frightening when I went to secondary school. [used]\n→ Secondary school was frightening, but I {{1}} with the older children.", ["soon got used to being"]],
      ["Every night for the past week I have had the same dream. [having]\n→ I {{1}} for a week now.", ["have been having the same dream", "'ve been having the same dream"]],
      ["I always disliked karate lessons but now I'm starting to enjoy them. [used]\n→ I {{1}} karate lessons, but now I'm starting to.", ["never used to enjoy", "didn't use to enjoy"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u3-h-${i + 1}`, 'u3', `Exercise H #${i + 1}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise I: Open cloze (The pencil, 1–10)
  makeCloze(
    'u3-i-1',
    'u3',
    'Exercise I (1–10)',
    'Open cloze — The pencil',
    'Write one word in each gap.',
    `Because the pencil {{1}} become such a fundamental part of our lives, it's difficult to remember that people {{2}} not been using them forever. Like other products of human ingenuity, pencils had to be invented.

Before the first half of the sixteenth century, people {{3}} to use pens to write with and brushes to paint with. It {{4}} also possible to use a metal stick to make faint marks on paper. However, up to that point no one {{5}} found an easy way to make marks that could be erased. Then, some time before 1565, a large deposit of the chemical, graphite, {{6}} found near Borrowdale in Cumbria, England. The locals {{7}} use this graphite (a kind of soft black rock) to mark sheep. Soon, tales of this unusual soft substance {{8}} spread to artists around the world, who were eager to use it to produce works of art. Graphite is soft and dirty, and in order to write or draw with it, it {{9}} to have to be covered in something, such as sheepskin or string. People had {{10}} trying to improve the pencil for some time before manufacturers in Italy came up with the idea of enclosing the graphite in a wooden case. The modern pencil was born.`,
    ['has', 'have', 'used', 'was', 'had', 'was', 'would', 'had', 'used', 'been'],
    undefined,
    'medium'
  ),

  // Exercise J: Multiple choice (1–12)
  ...(
    [
      ["How long ______ before Val finally turned up?", ['have you been waiting', 'are you waiting', 'you waited', 'had you been waiting'], 3],
      ["You ______ be so good at backgammon, did you?", ['never used to', 'got used to', 'are used to', "wouldn't"], 0],
      ["Could you tell me, sir, what you ______ in the park at three in the morning?", ['have done', 'have been doing', 'were doing', 'had done'], 2],
      ["I was angry when you saw me because I ______ with my sister.", ['have been arguing', 'argued', 'had been arguing', 'would argue'], 2],
      ["The Black Pirate ______ over a million copies already this year.", ['had sold', 'has sold', 'had been selling', 'was selling'], 1],
      ["Don't throw the paper away because I ______ it yet.", ["haven't read", "hadn't read", "haven't been reading", "hadn't been reading"], 0],
      ["By the time we arrived, the film ______.", ['has already started', 'would already start', 'already started', 'had already started'], 3],
      ["We had to walk home in the end because Jimmy ______ his car keys.", ['has been losing', 'had lost', 'was losing', 'had been losing'], 1],
      ["It took Edward a long time to ______ living in Canada.", ['be used to', 'used to', 'get used to', 'be used'], 2],
      ["I'd love to have lived in the old days, when people ______ to market by horse and carriage.", ['have been travelling', 'would travel', 'got used to travelling', 'had been travelling'], 1],
      ["I much preferred it when we ______ to Wales every summer on holiday.", ['used to go', 'were used to going', 'had gone', 'have been going'], 0],
      ["Your teacher called me today and said that you ______ in the playground again.", ['had been fighting', 'used to fight', 'have fought', 'would fight'], 0],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u3-j-${i + 1}`, 'u3', `Exercise J #${i + 1}`, 'Past tenses & habits', q, 'Choose the correct answer.', opts, idx, undefined, 'medium')
  ),
];

// ============================================================================
// UNIT 4: CHANGE AND TECHNOLOGY (VOCABULARY) — Exercises A–N
// ============================================================================

const unit4Questions: Question[] = [
  // Exercise A: Topic vocabulary (Change)
  ...(
    [
      ["Sometimes I wonder how many of the changes we see around us will really {{1}}.", "endure"],
      ["There has been a real {{1}} in attitudes towards this lately.", "shift"],
      ["Mobile phones that receive TV programmes are a real {{1}}.", "innovation"],
      ["Iris has a lot of {{1}} and should do well in her future career.", "potential"],
      ["You have to try to be {{1}} about the situation and use your experience to find a solution.", "mature"],
      ["This isn't my laptop! Someone must have {{1}} my bag and theirs.", "switched"],
      ["We've made a lot of {{1}} with the plans, but we still have a long way to go.", "progress"],
      ["You might have learnt the theory, but there's no {{1}} for practical experience.", "substitute"],
      ["When trees fall and start to {{1}}, they provide a home for many insects.", "decay"],
      ["I've {{1}} the design by giving the car six wheels instead of four.", "modified"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(
      `u4-a-${i + 1}`,
      'u4',
      `Exercise A #${i + 1}`,
      'Topic vocabulary: Change',
      'Complete using the correct form of a word from the box (decay, endure, innovation, mature, modify, potential, progress, shift, substitute, switch).',
      tpl,
      [ans],
      undefined,
      'easy'
    )
  ),

  // Exercise B: Multiple-choice cloze (The changing face of Britain, 1–12)
  ...(
    [
      ["It seemed to the generation of Britons alive before the Second World War that their way of life would (1) ______ for many years to come.", ['sustain', 'maintain', 'last', 'be'], 2],
      ["However, the war caused a (2) ______ in British life that completely changed the status quo.", ['revolution', 'revision', 'rotation', 'rejection'], 0],
      ["However, the war caused a revolution in British life that completely changed the (3) ______.", ['social status', 'status quo', 'status symbol', 'high status'], 1],
      ["What had been a fairly (4) ______ society up to that point, with people sharing many basic beliefs and values...", ['uniform', 'same', 'similar', 'identical'], 0],
      ["...underwent (5) ______ changes after the war.", ['refined', 'potential', 'alternative', 'radical'], 3],
      ["The (6) ______ was away from fixed social roles and towards a more dynamic society.", ['reform', 'trend', 'fashion', 'decay'], 1],
      ["The trend was away from fixed social roles and towards a more (7) ______ society.", ['revised', 'amended', 'dynamic', 'different'], 2],
      ["Britain began to (8) ______ into its present form...", ['refine', 'progress', 'substitute', 'evolve'], 3],
      ["...and many ideas that are accepted today, such as a large amount of freedom for teenagers, were at the time (9) ______ and exciting.", ['novel', 'mature', 'alternate', 'steady'], 0],
      ["New and (10) ______ music and fashion had a great influence on young people...", ['internal', 'incoherent', 'innate', 'innovative'], 3],
      ["New and innovative music and fashion had a great (11) ______ on young people...", ['substitute', 'progress', 'influence', 'innovation'], 2],
      ["...and the whole of Britain became less (12) ______.", ['conservative', 'concerned', 'convinced', 'contained'], 0],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u4-b-${i + 1}`, 'u4', `Exercise B #${i + 1}`, 'Topic vocabulary: Change', q, 'The changing face of Britain — Choose the correct word.', opts, idx, undefined, 'medium')
  ),

  // Exercise C: Pairs of words (Boxes 1–8)
  ...(
    [
      ["Box (reform / revise): It's time we completely {{1}} the whole prison system.", "reformed"],
      ["Box (reform / revise): I'd like you to {{1}} your report to include more information about costs.", "revise"],
      ["Box (amend / distort): I thought the report in the paper completely {{1}} the truth.", "distorted"],
      ["Box (amend / distort): I've {{1}} the contract and it now says that you will receive 15%.", "amended"],
      ["Box (maintain / remain): I sometimes find it hard to {{1}} a balance between work and my home life.", "maintain"],
      ["Box (maintain / remain): The important thing is to {{1}} calm and try to think logically.", "remain"],
      ["Box (adapt / adjust): You can {{1}} the chair to make it comfortable by pressing this button.", "adjust"],
      ["Box (adapt / adjust): This company needs to {{1}} or we're not going to survive.", "adapt"],
      ["Box (alternate / alternative): Mike and I meet for coffee on {{1}} Saturdays.", "alternate"],
      ["Box (alternate / alternative): There's a lot of traffic, so I'm trying to find an {{1}} route.", "alternative"],
      ["Box (persist / sustain): You'll regret it if you {{1}} in annoying people like that.", "persist"],
      ["Box (persist / sustain): Can the company {{1}} the kind of growth we've had recently?", "sustain"],
      ["Box (convert / transform): Many people in Britain {{1}} to Christianity during the Roman period.", "converted"],
      ["Box (convert / transform): Learning to use the Internet has really {{1}} my life.", "transformed"],
      ["Box (deteriorate / spoil): I hope the bad weather didn't {{1}} your holiday.", "spoil"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u4-c-${i + 1}`, 'u4', `Exercise C #${i + 1}`, 'Confusable verbs & adjectives (Change)', 'Complete using the correct form of the word from the pair.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise D: Technology (Tick ✓ or replace bold word)
  ...(
    [
      ["The Internet is really a vast [console] of computers, all connected together. → {{1}}", "network"],
      ["Since we got [resource], we've been watching music videos online. → {{1}}", "broadband"],
      ["Early computer games seem quite [nuclear] compared to today's games. → {{1}}", "primitive"],
      ["It seems to me that [primitive] power is far cleaner than oil. → {{1}}", "nuclear"],
      ["These ancient tools have been [crafted] with an enormous amount of skill. → {{1}}", "✓"],
      ["The next generation of games [technique] will have better graphics. → {{1}}", "console"],
      ["There's a [network] in computing called 'beta testing', which means you test something to see if it works properly before it becomes official. → {{1}}", "technique"],
      ["This latest [breakthrough] will mean cheaper, faster internet access for all. → {{1}}", "✓"],
      ["The computer has finished analysing all the [broadband]. → {{1}}", "data"],
      ["The sea is a great natural [data] but we need the right technology to use it. → {{1}}", "resource"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(
      `u4-d-${i + 1}`,
      'u4',
      `Exercise D #${i + 1}`,
      'Topic vocabulary: Technology',
      'If the word in brackets is correct, type ✓ (or correct). Otherwise replace it with the correct word from the set (console, resource, nuclear, primitive, crafted, technique, network, breakthrough, broadband, data).',
      tpl,
      [ans],
      undefined,
      'medium'
    )
  ),

  // Exercise E: Passage (WANTED: COMPUTER GEEK, 1–10)
  makeCloze(
    'u4-e-1',
    'u4',
    'Exercise E (1–10)',
    'Topic vocabulary: Technology',
    'Complete using the correct form of the words in the box (click, complex, download, electronics, file, manual, offline, online, programmer, upload).',
    `Some people think 'geek' is a negative term for someone who spends all their time on computers. Well, we at Compulearn think it's a positive thing! If you're interested in becoming a computer {{1}}, if you enjoy reading the {{2}} to find out what's really going on inside consumer {{3}} like the latest plasma TV, then we want to hear from you. Our six-week course covers everything from {{4}} music {{5}} from the Internet to writing your own games. You'll learn how to {{6}} your own website to the Internet and how to solve {{7}} problems in the latest programming languages. Go {{8}} now and visit us on the net. {{9}} on 'Opportunities' and start your future now.

(If for any reason our website is {{10}}, or you are unable to connect to the Internet, call us on 0800-COMPULEARN.)`,
    ['programmer', 'manual', 'electronics', 'downloading', 'files', 'upload', 'complex', 'online', ['Click', 'click'], 'offline'],
    undefined,
    'easy'
  ),

  // Exercise F: Phrasal verbs replacing italics
  ...(
    [
      ["Why don't you [remove] those wet things and put something dry on? (out) → {{1}}", "change out of"],
      ["The image on the screen [slowly disappeared] and I knew it was a computer virus. (away) → {{1}}", "faded away"],
      ["Let's [try] your new game and see if it works. (out) → {{1}}", "test out"],
      ["You'll regret it if you don't [make a copy of] your important data. (up) → {{1}}", "back up"],
      ["Have you [recorded on all of] the blank CDs I gave you, or have you got some left? (up) → {{1}}", "used up"],
      ["Did you hear they're thinking of [getting rid of] identity cards? (away) → {{1}}", "doing away with"],
      ["You need to [put in using the keyboard] your details and then press 'enter'. (in) → {{1}}", "key in"],
      ["We should [redecorate] Jake's bedroom now he's left home. (up) → {{1}}", "do up"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u4-f-${i + 1}`, 'u4', `Exercise F #${i + 1}`, 'Phrasal verbs (Change & Tech)', 'Write a phrasal verb in the correct form using the particle in brackets to replace the bracketed phrase.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise G: Phrasal verbs word box
  ...(
    [
      ["Could you send someone to have a look at my computer, because nothing happens when I {{1}} it {{2}}?", ["switch", "on"]],
      ["I {{1}} my watch {{2}} to see what was wrong with it, but I couldn't put it back together again!", ["took", "apart"]],
      ["Your essay would make more sense if you {{1}} the second and third paragraphs {{2}}.", ["changed", "around"]],
      ["One of the miracles of nature is the way a caterpillar {{1}} a butterfly.", [["turns into", "changes into"]]],
      ["I played so much football last season that I {{1}} two pairs of boots!", ["wore out"]],
      ["In the story, Cinderella's coach {{1}} a pumpkin at midnight.", [["turns into", "changes into", "turned into", "changed into"]]],
      ["My CDs were all in order and now someone's {{1}} them {{2}}.", ["mixed", "up"]],
      ["I think they've {{1}} the old library {{2}} a really nice space for children to read in.", [["made", "turned"], "into"]],
    ] as [string, (string | string[])[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(
      `u4-g-${i + 1}`,
      'u4',
      `Exercise G #${i + 1}`,
      'Phrasal verbs',
      'Complete using the correct form of a phrasal verb from the box (change around, change into, make into, mix up, switch on, take apart, turn into, wear out).',
      tpl,
      blanks,
      undefined,
      'medium'
    )
  ),

  // Exercise H: Phrasal verbs with 'up' + does it mean 'improve'?
  ...(
    [
      ["Why don't you {{1}} yoga? (Does this phrasal verb mean something like 'improve'? Write 'yes' or 'no' in gap 2: {{2}})", ["take up", ["no", "false"]]],
      ["I was depressed all day, but I started to {{1}} when I saw Alec. (Means 'improve'? {{2}})", ["cheer up", ["yes", "true", "✓"]]],
      ["I'm going to {{1}} my French before we go on holiday. (Means 'improve'? {{2}})", ["brush up", ["yes", "true", "✓"]]],
      ["How could you {{1}} such a ridiculous excuse? (Means 'improve'? {{2}})", ["make up", ["no", "false"]]],
      ["If you {{1}} your room, then you'll be able to find things more easily. (Means 'improve'? {{2}})", ["tidy up", ["yes", "true", "✓"]]],
      ["Why did you have to {{1}} the fact that Dennis has lost his job? (Means 'improve'? {{2}})", ["bring up", ["no", "false"]]],
      ["Let's {{1}} and go out to that new Italian restaurant tonight. (Means 'improve'? {{2}})", ["dress up", ["yes", "true", "✓"]]],
      ["What time did Nigel finally {{1}} at the party, then? (Means 'improve'? {{2}})", ["turn up", ["no", "false"]]],
    ] as [string, (string | string[])[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(
      `u4-h-${i + 1}`,
      'u4',
      `Exercise H #${i + 1}`,
      'Phrasal verbs with up',
      'Fill gap 1 from the box (bring up, brush up, cheer up, dress up, make up, take up, tidy up, turn up), and in gap 2 write yes or no depending on whether it means "improve".',
      tpl,
      blanks,
      undefined,
      'medium'
    )
  ),

  // Exercise I: Phrases, patterns and collocations
  ...(
    [
      ["The government's decision not to publish this report represents a real {{1}} with tradition.", "break"],
      ["Bill Gates made his money by satisfying the {{1}} for computer operating systems that were easy to use.", ["demand", "need"]],
      ["You should {{1}} better than to spend all your time playing computer games when you've got exams next week.", "know"],
      ["I was {{1}} the Web when I came across a site that had lots of information about my favourite band.", ["surfing", "on"]],
      ["Click on the {{1}} below to become a member and enjoy everything that Musiconline has to offer.", "link"],
      ["We've lived in this area for over 20 years, and I can tell you that things have definitely {{1}} for the worse.", "changed"],
      ["When you're {{1}} the wheel of the new T4 sports car, it's obvious that there's a lot of computing power under the bonnet, as well as engine power.", ["at", "behind"]],
      ["People's attitudes to disability are changing and more and more places have wheelchair {{1}} these days.", "access"],
      ["Now, don't complain about having to spend the holidays away from your computer – it's for your own {{1}} and you'll thank me later.", "good"],
      ["Since she changed jobs, Anne has really thrown her {{1}} into her career.", "energy"],
      ["You should keep your computer system up to {{1}}, or you might find that some programs won't run.", "date"],
      ["The workman said that he needed a spanner and asked me to pass him one from his {{1}} kit.", "tool"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u4-i-${i + 1}`, 'u4', `Exercise I #${i + 1}`, 'Phrases & collocations', 'Write one word in each gap.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise J: Open cloze (Changing ambitions, 1–12)
  makeCloze(
    'u4-j-1',
    'u4',
    'Exercise J (1–12)',
    'Collocations — Changing ambitions',
    'Write one word in each gap.',
    `It used to be accepted wisdom that higher education provides access {{1}} better-paid careers. However, the world of work has changed in recent decades, {{2}} one where few people had university degrees to one where they are very common. A {{3}} many underpaid teachers, managers and other professionals are considering a career change. Swapping the desk for the {{4}} box, many are retraining to become skilled manual workers, who are very much {{5}} demand.

Those who {{6}} the change are finding that as plumbers, gas fitters and electricians they can earn a good {{7}} more than they used to. Workers who {{8}} something about these vital services can demand high fees {{9}} customers and often enjoy considerable independence, in {{10}} of the controlled working environment in a school or office. Of course, those who {{11}} the break know that if it doesn't work out they can usually go back to their profession {{12}} a later date.`,
    ['to', 'from', 'good', 'tool', 'in', 'make', 'deal', 'know', 'from', 'place', 'make', 'at'],
    undefined,
    'hard'
  ),

  // Exercise K: One word in all three sentences
  ...(
    [
      ["• There will be a help and support line when the new computer system is in {{1}}.\n• I'm giving my laptop away because it's of no (same word) to me any more.\n• What's the (same word) of trying to keep up with fashions that change too quickly?", "use"],
      ["• I think it's time Megan faced up to {{1}} and realised that she's going to have to change her lifestyle.\n• There's a lot of talk about the effects of technology, but I don't think people have really changed that much in (same word).\n• It's amazing how popular (same word) TV has become in such a short time.", "reality"],
      ["• Many of today's mobile phones wouldn't look out of {{1}} in science fiction films.\n• Vikram's been offered a (same word) at Oxford to study computer science.\n• Nothing will ever take the (same word) of my old, reliable transistor radio.", "place"],
      ["• Do all these lights on the stereo serve a {{1}} or are they just for decoration?\n• Jerry seems to lack a sense of (same word) since he retired.\n• I can't believe that Alfie would've sent you a computer virus on (same word).", "purpose"],
      ["• In this game, you compete against the {{1}} to collect as many gold rings as you can.\n• People in my office waste time surfing the Net and watching the (same word) until it's time to leave.\n• We provide full technical support for all our products around the (same word).", "clock"],
      ["• During the 1970s, computer chips began to appear in people's homes in the {{1}} of the first games consoles.\n• You need to fill out the (same word) online to become a member of the website.\n• All the players have been in good (same word) lately, so it should be a good match.", "form"],
      ["• I was in the {{1}} of texting Debbie when my phone rang and it was her!\n• Recent developments mean that there is a good chance the Middle East peace (same word) could be restarted.\n• If the monster isn't behind that door or that door, then it must be behind the third one – it's just a (same word) of elimination.", "process"],
      ["• The path {{1}} around the side of the building.\n• What (same word) you to come up with the idea of a clockwork radio?\n• The scientist (same word) me into the laboratory, where an experiment was going on.", "led"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u4-k-${i + 1}`, 'u4', `Exercise K #${i + 1}`, 'Gapped sentences (1 word for 3 sentences)', 'Write ONE word which can be used in all three sentences.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise L: Idioms
  ...(
    [
      ["'Do you think they might pick Lisa on Thursday?' 'It would really {{1}} for them to choose a woman to run the club, but I hope so.'", ["break the mould"]],
      ["'I thought you were going to tell Nigel you were angry with him.' 'Well, I {{1}} and decided to just ignore it after all.'", ["had a change of heart"]],
      ["'Your son's behaviour in class has improved this term, Mrs Harris.' 'Oh, good. Let's hope he's {{1}}.'", ["turned over a new leaf"]],
      ["'Is your research based on other people's work?' 'Some of it. Well, there's no point {{1}}, is there?'", ["reinventing the wheel"]],
      ["'I'm not sure whether to change my mind and let Jenny go to the party.' 'I think you should {{1}} and show her you're serious.'", ["stick to your guns"]],
      ["'I wish Terry wouldn't be so thoughtless all the time.' 'I know, but {{1}}, you know.'", ["a leopard can't change its spots"]],
      ["'I'm thinking of asking Felicity out on a date.' 'You've {{1}}, haven't you? You said she annoyed you.'", [["changed your tune", "had a change of heart"]]],
      ["'You've got lots of books on computing languages.' 'It's what I do for a living, so they're just {{1}}, really.'", ["the tools of the trade"]],
      ["'You moved recently, didn't you? What's your new place like?' 'Oh, fantastic. It's got {{1}} and it's handy for the train.'", ["all mod cons"]],
      ["'Maria came round and fixed my computer yesterday.' 'Oh, she {{1}} computers {{2}}, doesn't she?'", ["knows", "inside out"]],
    ] as [string, (string | string[])[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(
      `u4-l-${i + 1}`,
      'u4',
      `Exercise L #${i + 1}`,
      'Idioms (Change & Tech)',
      'Complete using the appropriate form of an idiom from the box (a leopard can\'t change its spots, all mod cons, break the mould, change your tune, have a change of heart, know sth inside out, reinvent the wheel, stick to your guns, the tools of the trade, turn over a new leaf).',
      tpl,
      blanks,
      undefined,
      'medium'
    )
  ),

  // Exercise M: Word formation passage (1–10)
  makeCloze(
    'u4-m-1',
    'u4',
    'Exercise M (1–10)',
    'Word formation — Technological change',
    'Use the word given in capitals to form a word that fits in each space.',
    `We often think of ourselves as living in a time of {{1}} (CONTINUE) technological change and development. We tend to believe that we are unique in history in dealing with a constantly {{2}} (EVOLVE) world of gadgets, devices and innovations. However, the end of the nineteenth century and the start of the twentieth was also a time that saw many {{3}} (REVOLT) changes.

People had needed to show {{4}} (FLEXIBLE) throughout the nineteenth century, as the effects of the Industrial Revolution meant constantly making {{5}} (ADJUST) to deal with changing working conditions. Towards the end of the century, though, people had to become more {{6}} (ADAPT) than ever before. The typewriter (1873), the telephone (1876), the electric light bulb (1879) and other {{7}} (INFLUENCE) developments gave people the {{8}} (CAPABLE) to live and work in ways their grandparents could not have imagined. Over the next 30 years, little remained {{9}} (ALTER) as the camera, the cinema, the phonograph, the plane and radio all had an {{10}} (ELECTRIC) effect on people and society.`,
    [
      ['continual', 'continuous', 'continuing'],
      'evolving',
      'revolutionary',
      'flexibility',
      'adjustments',
      'adaptable',
      'influential',
      'capability',
      'unaltered',
      'electrifying',
    ],
    undefined,
    'hard'
  ),

  // Exercise N: Word formation sentences (1–10)
  ...(
    [
      ["The weather's been so {{1}} today that I don't know what to wear. (CHANGE)", "changeable"],
      ["Bonnie showed a lot of {{1}} in the way she handled the problem with Olivia. (MATURE)", "maturity"],
      ["The flats were built in the 1960s, but they were all {{1}} in the 90s. (MODERN)", ["modernised", "modernized"]],
      ["Jack got in a lot of trouble for {{1}} breaking school rules. (PERSIST)", "persistently"],
      ["I really don't think I'd have the {{1}} to finish a marathon! (ENDURE)", "endurance"],
      ["I feel a lot better since I decided to stop eating {{1}} food. (PROCESS)", "processed"],
      ["Can we {{1}} the lesson for next Wednesday? (ARRANGE)", "rearrange"],
      ["We need to rely more on wave power, wind power and other {{1}} sources of energy. (NEW)", "renewable"],
      ["I gradually lost touch with Ricardo after his {{1}} to Islam. (CONVERT)", "conversion"],
      ["I'm scanning my gran's photos onto my computer because they'd be {{1}} if anything happened to them. (PLACE)", "irreplaceable"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u4-n-${i + 1}`, 'u4', `Exercise N #${i + 1}`, 'Word formation', 'Change the form of the word in capitals.', tpl, [ans], undefined, 'medium')
  ),
];

// ============================================================================
// REVIEW 2: UNITS 3 AND 4 — Exercises A–E
// ============================================================================

const review2Questions: Question[] = [
  // Exercise A: Word formation passage (Sir Clive Sinclair, 1–10)
  makeCloze(
    'r2-a-1',
    'r2',
    'Exercise A (1–10)',
    'Word formation — Sir Clive Sinclair',
    'Use the word given in capitals to form a word that fits in each space.',
    `Born in 1940, UK businessman Sir Clive Sinclair has an {{1}} (ENDURE) place in the minds of British people for two reasons. First, he was the man who {{2}} (REVOLT) home computing with the ZX series of computers, and secondly, he was the man whose {{3}} (ALTER) to the car, the C5, failed spectacularly to capture the public imagination. Sinclair's products, the ZX81 and its successful {{4}} (PLACE), the ZX Spectrum, were small, affordable computers that sold in huge numbers in the early 1980s. Despite limited {{5}} (CAPABLE), they allowed people to play computer games in their own home for the first time, and even introduced people to the word {{6}} (PROCESS).

The C5, a one-person vehicle that ran on {{7}} (ELECTRIC), was produced in 1984 and was Sinclair's attempt to {{8}} (MODERN) transport. However, it was {{9}} (PERSIST) criticised in the press for being unsafe and impractical in the British climate and production of the C5 was {{10}} (CONTINUE) in August, 1985.`,
    [
      'enduring',
      ['revolutionised', 'revolutionized'],
      'alternative',
      'replacement',
      ['capability', 'capabilities'],
      'processor',
      'electricity',
      ['modernise', 'modernize'],
      'persistently',
      'discontinued',
    ],
    undefined,
    'hard'
  ),

  // Exercise B: Circle the correct word or phrase (11–18)
  ...(
    [
      [11, "When I ______ Marty, he was chatting to someone outside the bank.", ['saw', 'was seeing'], 0],
      [12, "Jason wasn't interested in the film because he ______ it.", ['already saw', 'had already seen'], 1],
      [13, "I was shocked because it was the first time I ______ Alec use such bad language.", ['heard', 'had heard'], 1],
      [14, "In his younger days, my grandfather ______ be a pretty good tennis player.", ['would', 'used to'], 1],
      [15, "I ______ really pleased when my little brother was born.", ['was', 'have been'], 0],
      [16, "Tim ______ into fights at school when he was a kid.", ['was always getting', 'had always got'], 0],
      [17, "The dog ______ in the mud, so he was absolutely filthy.", ['played', 'had been playing'], 1],
      [18, "A week into our camping holiday, we ______ in the open air.", ['were used to cooking', 'used to cook'], 0],
    ] as [number, string, string[], number][]
  ).map(([num, q, opts, idx]) =>
    makeMcq(`r2-b-${num}`, 'r2', `Exercise B #${num}`, 'Past tenses review', q, 'Choose the correct word or phrase.', opts, idx, undefined, 'easy')
  ),

  // Exercise C: Key-word transformations (19–26)
  ...(
    [
      [19, "Don't you think we should decorate the living room soon? [up]\n→ Isn't it about time {{1}} the living room?", ["we did up"]],
      [20, "Why should I offer you advice if you won't listen? [use]\n→ What's {{1}} you advice if you won't listen?", ["the use of me offering", "the use of my offering"]],
      [21, "Being in prison seems to have changed Kevin's behaviour for the better. [leaf]\n→ Kevin has {{1}} he got out of prison.", ["turned over a new leaf since"]],
      [22, "Don't complain about it to me because it won't make any difference. [good]\n→ It's {{1}} it because it won't make any difference.", ["no good complaining to me about"]],
      [23, "You only have a short time to do this work, so don't waste time. [clock]\n→ You are {{1}}, so don't waste time.", ["working against the clock"]],
      [24, "When her dream of meeting Kylie came true after so long, Carol couldn't believe it. [reality]\n→ Carol couldn't believe it when her dream of meeting Kylie {{1}} after so long.", ["became a reality"]],
      [25, "I often think that Sean is actually his twin brother, Michael. [mix]\n→ I often {{1}} his twin brother, Michael.", ["mix Sean up with", "mix up Sean with"]],
      [26, "Would you like to do what the Prime Minister does? [places]\n→ Would you like to {{1}} the Prime Minister?", ["change places with", "swap places with", "trade places with"]],
    ] as [number, string, string[]][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r2-c-${num}`, 'r2', `Exercise C #${num}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise D: Write one word in each gap (27–34)
  ...(
    [
      [27, "Johnson was {{1}} the lead until the final bend, where he fell off his bike.", "in"],
      [28, "I'm afraid our Conference Room is {{1}} use at the moment, but I'll call you when it's free.", "in"],
      [29, "The Internet provides access {{1}} an incredible amount of information.", "to"],
      [30, "Dr Fisher told us that Grandad's health had changed {{1}} the better, so we could see him.", "for"],
      [31, "The manager announced that the meeting had been postponed and would be held {{1}} a later date.", "at"],
      [32, "Don't believe everything you read {{1}} the Web.", "on"],
      [33, "I don't think Nikki would've hurt your feelings {{1}} purpose.", "on"],
      [34, "The champion has been {{1}} very good form recently, so he should win this match.", ["in", "on"]],
    ] as [number, string, string | string[]][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r2-d-${num}`, 'r2', `Exercise D #${num}`, 'Collocations review', 'Write one word in each gap.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise E: Multiple choice (35–42)
  ...(
    [
      [35, "When Josh phoned, he sounded like he ______ quite a shock.", ['had', 'had had', 'had been having', 'would have'], 1],
      [36, "Just as you arrived, I ______ ready to go out.", ['have got', 'would get', 'have been getting', 'was getting'], 3],
      [37, "The computer has had an enormous ______ on the way we work.", ['impression', 'influence', 'change', 'alteration'], 1],
      [38, "It might sound strange, but dinner yesterday was the first time I ______ octopus.", ['was eating', 'have eaten', 'have been eating', 'had eaten'], 3],
      [39, "Make sure you ______ up the data on your computer, because you might get a virus.", ['back', 'copy', 'store', 'save'], 0],
      [40, "The Minister was accused of ______ the truth.", ['distorting', 'revising', 'reforming', 'shifting'], 0],
      [41, "That new painting looks a bit out of ______ in our living room, don't you think?", ['room', 'space', 'place', 'spot'], 2],
      [42, "I woke up late for my interview because I ______ about it all night and didn't get much sleep.", ['worried', 'have been worrying', 'had been worrying', 'had worried'], 2],
    ] as [number, string, string[], number][]
  ).map(([num, q, opts, idx]) =>
    makeMcq(`r2-e-${num}`, 'r2', `Exercise E #${num}`, 'Grammar & Vocabulary review', q, 'Choose the correct answer.', opts, idx, undefined, 'medium')
  ),
];

export const UNITS_3_4_QUESTIONS: Question[] = [
  ...unit3Questions,
  ...unit4Questions,
  ...review2Questions,
];
