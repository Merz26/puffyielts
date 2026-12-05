import { Question } from '../../types';
import { makeCloze, makeMcq, makeTf } from './builders';

// ============================================================================
// UNIT 7: PASSIVES AND CAUSATIVES (GRAMMAR) — Exercises A–J
// ============================================================================

const unit7Questions: Question[] = [
  // Exercise A: Tick ✓ or rewrite bold verb
  ...(
    [
      ["Could you tell me where your passport [was been issued]? → {{1}}", "was issued"],
      ["When the winning actor [was finally announced], a big cheer went up. → {{1}}", "✓"],
      ["[Has] your business trip to Calcutta next week [confirmed] by the Indian office? → {{1}} your business trip to Calcutta next week {{2}} by the Indian office?", ["Has", "been confirmed"]],
      ["Everyone who [was been invited] to the wedding came. → {{1}}", "had been invited"],
      ["The wire coat hanger [invented] in 1903 by a Mr Parkhouse. → {{1}}", "was invented"],
      ["The issue [has discussed] in Parliament yesterday, but no decisions were taken. → {{1}}", "was discussed"],
      ["By the time we get there, the problem [should have been sorted out]. → {{1}}", "✓"],
      ["Britain [was be invaded] by the Romans under Emperor Claudius in 43 AD. → {{1}}", "was invaded"],
      ["The party [had been planned] months in advance, but we still had problems. → {{1}}", "✓"],
      ["After [be treated], I was allowed to leave the hospital. → {{1}}", "being treated"],
      ["We boarded the ship and [were showing] to our cabin by a steward. → {{1}}", "were shown"],
      ["The new supermarket [is to be opened] by an actor from a soap opera. → {{1}}", "✓"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) => {
    const blanks = Array.isArray(ans) && tpl.includes('{{2}}') ? ans : [ans];
    return makeCloze(`u7-a-${i + 1}`, 'u7', `Exercise A #${i + 1}`, 'Passive forms error correction', 'If the verb in brackets is correct, type ✓ (or correct). Otherwise rewrite it correctly.', tpl, blanks, undefined, 'easy');
  }),

  // Exercise B: Passive verb from box
  ...(
    [
      ["The stolen items {{1}} in the attic of an empty house last week.", "were found"],
      ["When the open-air cinema opens, the first film {{1}} will be Vertigo.", "to be shown"],
      ["Questions {{1}} in Parliament about the Minister's business interests.", "were asked"],
      ["We're looking forward to {{1}} a guided tour of the whole factory.", "being given"],
      ["Just imagine that when these words {{1}}, Europeans had not yet discovered America.", "were written"],
      ["Once the barbecue {{1}}, we'll be able to start cooking.", ["is lit", "has been lit"]],
      ["Before {{1}} to see the invention, I had to agree not to tell anyone.", "being allowed"],
      ["I would really like {{1}} at the airport, if that's possible.", "to be met"],
      ["It {{1}} very clear to us that we weren't welcome.", "was made"],
      ["Gareth says he's always wanted {{1}} as someone with a good sense of humour.", "to be known"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u7-b-${i + 1}`, 'u7', `Exercise B #${i + 1}`, 'Passive forms (infinitive & gerund)', 'Write a verb from the box (allow, ask, find, give, know, light, make, meet, show, write) in the correct passive form.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise C: Impersonal passives MCQ
  ...(
    [
      ["Global warming is thought ______ by pollution.", ['to be caused', 'is caused'], 0],
      ["There ______ about 5,400 different species of mammals.", ['are to be estimated', 'are estimated to be'], 1],
      ["It ______ that gunshots have been heard in the city centre.", ['is to be reported', 'has been reported'], 1],
      ["The escaped prisoner is believed ______ a rope to climb the wall.", ['to use', 'to have used'], 1],
      ["It ______ that about 60% of a man's body mass is water.", ['is to be calculated', 'is calculated'], 1],
      ["Over 200 people ______ to have been injured in the explosion.", ['are being understood', 'are understood'], 1],
      ["It is considered impolite in some cultures ______ with your left hand.", ['to be eaten', 'to eat'], 1],
      ["There ______ to have been 60 crates of olives in the order, not 600!", ['mean', 'were meant'], 1],
      ["______ has been suggested that people who don't recycle should pay more tax.", ['It', 'There'], 0],
      ["Your order is guaranteed ______ within three working days.", ['will be delivered', 'to be delivered'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u7-c-${i + 1}`, 'u7', `Exercise C #${i + 1}`, 'Impersonal passive constructions', q, 'Choose the correct word or phrase.', opts, idx, undefined, 'medium')
  ),

  // Exercise D: Heathrow (One wrong verb per sentence)
  ...(
    [
      ["Heathrow Airport, near London, [has called] the world's busiest international airport and the 68 million passengers who are processed each year would probably agree. → {{1}}", "has been called"],
      ["The land on which the airport stands [sold] to Fairey Aviation by the local vicar and was used for test flights during the 1930s, under the name Great Western Aerodrome. → {{1}}", "was sold"],
      ["In 1944, the airport was handed over to the government and was developed for civilian use, [was named] after a small village that was removed to create space, Heath Row. → {{1}}", ["being named", "having been named"]],
      ["The first concrete slab of the modern runways was laid by Queen Elizabeth II in 1953, and the first terminal building, which [has] later renamed Terminal 2, was opened two years later. → {{1}}", "was"],
      ["The London Underground was extended to reach Heathrow in 1977, meaning that passengers could be [transport] from central London via the Piccadilly Line in just under an hour. → {{1}}", "transported"],
      ["Four passenger terminals and a cargo terminal have been constructed and permission [was been granted] for a fifth passenger terminal in 2001. → {{1}}", "was granted"],
      ["It has been suggested that a new airport, which would lead to Heathrow being retired over a period of 20 years, [has been built] on a floating island in the Thames, although no firm plans have been drawn up. → {{1}}", ["be built", "should be built", "could be built", "ought to be built"]],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u7-d-${i + 1}`, 'u7', `Exercise D #${i + 1}`, 'Passive error correction — Heathrow', 'Rewrite the incorrect verb form in brackets correctly.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise E: Prepositional passive phrases
  ...(
    [
      ["I started training to be an accountant six months ago. I've got six more months to go, and then I have to take exams. [in training]\n→ By the time I take my exams, {{1}}.", ["I will have been in training as an accountant for a year", "I will have been in training as an accountant for one year", "I will have been in training to be an accountant for a year", "I will have been in training to be an accountant for one year", "I'll have been in training as an accountant for a year", "I'll have been in training to be an accountant for a year"]],
      ["The council have been thinking for some time of redeveloping the city centre. [under consideration]\n→ The redevelopment of the city centre {{1}}.", ["has been under consideration for some time", "has been under consideration by the council for some time"]],
      ["They've been having discussions on the issue for over two weeks. [in progress]\n→ Discussions on the issue {{1}}.", ["have been in progress for over two weeks"]],
      ["This weekend, the local Art Society will be displaying their latest works at the library. [on display]\n→ The local Art Society's latest works {{1}}.", ["will be on display at the library this weekend"]],
      ["George seems to have been putting his website together for a long time. [under construction]\n→ George's website {{1}}.", ["seems to have been under construction for a long time"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u7-e-${i + 1}`, 'u7', `Exercise E #${i + 1}`, 'Prepositional phrases with passive meaning', 'Complete the sentence using the phrase in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise F: Dialogue causatives (Tick ✓ or rewrite, 1–10)
  makeCloze(
    'u7-f-1',
    'u7',
    'Exercise F (1–10)',
    'Causative error correction',
    'If the word or phrase in brackets is correct, type ✓ (or correct). Otherwise rewrite it correctly.',
    `Alison: Oh, what a nightmare! We had to have it [repaired] {{1}} twice!
Hannah: Oh, no! What happened?
Alison: Well, we got [delivered it] {{2}} to our house on Monday morning.
Hannah: Right.
Alison: We decided to have it [check] {{3}} straight away, because it had come all the way from America.
Hannah: Oh, I didn't know you'd had them [do] {{4}} that.
Alison: Yeah. Anyway, we [had] {{5}} my dad to have a look at it. And he found that the engine wasn't running properly.
Hannah: Did you have the company [to come] {{6}} to fix it?
Alison: Well, not at first. We got my brother to [working] {{7}} on it.
Hannah: Oh, he's very good. I bet he soon had [running it] {{8}} smoothly.
Alison: Yes, but we still had to get the company [come out] {{9}} in the end, because the fuel pump stopped working.
Hannah: Terrible! You should get them [to give] {{10}} you some compensation.`,
    ['✓', 'it delivered', 'checked', '✓', 'got', 'come', 'work', 'it running', 'to come out', '✓'],
    undefined,
    'medium'
  ),

  // Exercise G: Causative construction
  ...(
    [
      ["If you don't understand, {{1}} it to you again after the lesson. (your teacher / explain)", ["get your teacher to explain", "have your teacher explain"]],
      ["I was a bit depressed, but watching my kitten play with a ball of wool soon {{1}} much better. (me / feel)", ["got me feeling", "had me feeling"]],
      ["Don't bother redecorating yourself – {{1}} it. (a professional / do)", ["get a professional to do", "have a professional do"]],
      ["{{1}} was so annoying because it meant I had to take the tube to work. (our car / steal)", ["Having our car stolen", "Getting our car stolen"]],
      ["You won't learn as much if you {{1}} you with your homework all the time. (your parents / help)", ["get your parents to help", "have your parents help"]],
      ["The concert started quietly, but the band soon {{1}} to their hit songs. (us all / dance)", ["got us all dancing", "had us all dancing"]],
      ["Tell Gordon yourself! Don't try {{1}} your dirty work for you! (me / do)", ["to get me to do", "to have me do"]],
      ["Have you thought about {{1}} as short as mine? (your hair / cut)", ["having your hair cut", "getting your hair cut"]],
      ["I {{1}} me how to juggle with five balls, but I still couldn't do it. (Karen / show)", ["got Karen to show", "had Karen show"]],
      ["Have you heard about the problems caused by students {{1}} by companies on the Internet? (their essays / write)", ["getting their essays written", "having their essays written"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u7-g-${i + 1}`, 'u7', `Exercise G #${i + 1}`, 'Causative have / get', 'Complete using the words in brackets in an appropriate causative form.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise H: Key-word transformations
  ...(
    [
      ["They made me wait for over 20 minutes on the phone! [kept]\n→ I {{1}} for over 20 minutes on the phone!", ["was kept waiting"]],
      ["Although people consider Ashley to be a star, she is always friendly towards everyone. [considered]\n→ Despite {{1}}, Ashley's always friendly towards everyone.", ["being considered a star"]],
      ["We have had reports that the Prime Minister is making a surprise visit to Syria. [be]\n→ The Prime Minister {{1}} a surprise visit to Syria.", ["is reported to be making", "is said to be making", "has been reported to be making"]],
      ["The manager provided the staff with extra training. [by]\n→ The {{1}} the manager.", ["staff were provided with extra training by", "staff was provided with extra training by"]],
      ["I think someone needs to explain this computer program to me. [explaining]\n→ I think I need {{1}} me.", ["this computer program explaining to"]],
      ["They have been building the new stadium for much longer than they originally estimated. [under]\n→ The new stadium {{1}} for much longer than they originally estimated.", ["has been under construction"]],
      ["Do you know why they made Craig stay behind after the lesson? [to]\n→ Do you know why {{1}} behind after the lesson?", ["Craig was made to stay", "they got Craig to stay"]],
      ["Call Lionel and ask him to send the reports up to my office. [have]\n→ Call Lionel and {{1}} the reports up to my office.", ["have him send"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u7-h-${i + 1}`, 'u7', `Exercise H #${i + 1}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise I: Multiple choice (1–10)
  ...(
    [
      ["When Nadine arrived, she soon ______ at all her jokes.", ['had everyone laughed', 'had laughing everyone', 'had everyone laughing', 'had laughed everyone'], 2],
      ["The government must ______ strong measures against crime.", ['be seen be taking', 'see to be taking', 'seen to take', 'be seen to be taking'], 3],
      ["Mrs Davies asked me to tell you that she would like ______ by Friday at the latest.", ['the orders sent', 'sending the orders', 'that you sent', 'sent the orders'], 0],
      ["Joining a gym ______, but I didn't really fancy the idea.", ['was suggested me', 'to me was suggested', 'was suggested to me', 'was suggesting me'], 2],
      ["There ______ between 4,000 and 6,000 languages in the world, depending on how you count them.", ['say to be', 'are said that', 'are said to be', 'said being'], 2],
      ["I spoke to Victor last night and he says he ______ while he was on holiday.", ['had stolen his phone', 'got stolen his phone', 'was got his phone stolen', 'had his phone stolen'], 3],
      ["Why didn't you ______ you when you moved house?", ['have Aaron help', 'have got Aaron help', 'have Aaron helped', 'get Aaron help'], 0],
      ["Profits ______ slightly next year, although we don't predict any job losses.", ['expect to fall', 'are expecting to fall', 'are expected falling', 'are expected to fall'], 3],
      ["It's hard to believe that this film ______ completely by computer.", ['was been generating', 'has generated', 'has been generated', 'was to generate'], 2],
      ["As soon as Dad ______, we can leave.", ['has the car starting', 'has got the car started', 'got started the car', 'was got starting the car'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u7-i-${i + 1}`, 'u7', `Exercise I #${i + 1}`, 'Passives & causatives', q, 'Choose the correct answer.', opts, idx, undefined, 'medium')
  ),

  // Exercise J: Open cloze (The scramjet, 1–10)
  makeCloze(
    'u7-j-1',
    'u7',
    'Exercise J (1–10)',
    'Open cloze — The scramjet',
    'Write one word in each gap.',
    `Imagine {{1}} transported around the globe in a matter of hours, rather than the 24 hours which {{2}} currently required to get from London to Sydney. Such is the promise of the scramjet, a highly experimental type of engine which has been {{3}} development over the past couple of decades. In a conventional jet engine, air {{4}} sucked into the engine at speeds below the speed of sound, where it is mixed {{5}} fuel, ignited, and the exhaust gases provide thrust. In a scramjet, which has to {{6}} taken to supersonic speeds by conventional means before it will operate, the air enters at supersonic speeds.

It has {{7}} estimated that a scramjet might be capable of travelling at 12–24 times the speed of sound. However, the technology {{8}} been found to be extremely difficult to control. Although scientists {{9}} had scramjets perform short flights, commercial aircraft are still a long way in the future, and indeed may never {{10}} successfully developed.`,
    ['being', 'are', ['in', 'under'], 'is', 'with', 'be', 'been', 'has', 'have', 'be'],
    undefined,
    'medium'
  ),
];

// ============================================================================
// UNIT 8: MOVEMENT AND TRANSPORT (VOCABULARY) — Exercises A–O
// ============================================================================

const unit8Questions: Question[] = [
  // Exercise A: Movement verbs (Boxes 1–4, 26 items)
  ...(
    [
      ["Box 1 (clench, clutch, fumble, gesture, grab, grasp, point, punch, wave): I {{1}} my school bag from the table and rushed out of the house.", "grabbed"],
      ["Box 1: Grace {{1}} in her bag for her car keys and finally found them.", "fumbled"],
      ["Box 1: A man ran from the burning house, {{1}} a baby in his arms.", "clutching"],
      ["Box 1: The old man {{1}} his finger straight at me and I felt a chill go down my spine.", "pointed"],
      ["Box 1: As the train left the station, Charlie {{1}} goodbye.", "waved"],
      ["Box 1: Jamie came home from school with a black eye because someone had {{1}} him.", "punched"],
      ["Box 1: I asked Karen where the phone was and without taking her eyes off the TV she {{1}} lazily in the direction of the kitchen.", ["gestured", "pointed"]],
      ["Box 1: Lina {{1}} her fists tightly in anger but managed to control herself.", "clenched"],
      ["Box 1: He {{1}} my hand firmly and I could see that he was trying to thank me.", "grasped"],
      ["Box 2 (crawl, creep, dash, hop, jog, leap, march, skip, step, stride): The burglar {{1}} very quietly along the corridor, trying not to wake anybody.", "crept"],
      ["Box 2: How long do you think you could {{1}} on one leg?", "hop"],
      ["Box 2: I {{1}} in the park most mornings because I like to keep myself in shape.", "jog"],
      ["Box 2: Just {{1}} this way, sir, and the customer services manager will be with you in a moment.", "step"],
      ["Box 2: When we heard the noise, we quickly {{1}} round the corner to see what had happened.", "dashed"],
      ["Box 2: Before he learnt to walk, my younger brother used to {{1}} everywhere on all fours.", "crawl"],
      ["Box 2: The army {{1}} for two days before they came to the outskirts of the city.", "marched"],
      ["Box 2: The speaker {{1}} onto the stage and smiled confidently at the audience.", ["strode", "stepped"]],
      ["Box 2: When he saw me coming, our dog {{1}} over the gate and came to greet me.", ["leapt", "leaped"]],
      ["Box 2: Polly was so happy she {{1}} along the pavement to school, jumping from one foot to the other.", "skipped"],
      ["Box 3 (drift, roam, wander): When the men were finally found, they had been {{1}} at sea in a tiny boat for days.", "drifting"],
      ["Box 3: Wolves used to {{1}} this whole area, looking for food.", "roam"],
      ["Box 3: I was bored so I {{1}} into the centre of town and did a bit of window shopping.", "wandered"],
      ["Box 4 (skid, slide, slip, trip): I didn't see the oil on the floor and I {{1}} on it.", "slipped"],
      ["Box 4: This wardrobe is really heavy, but maybe we can {{1}} it along the ground.", "slide"],
      ["Box 4: I didn't see the step and I {{1}} over it.", "tripped"],
      ["Box 4: The road was wet, so when I pressed the brakes the car {{1}}.", "skidded"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u8-a-${i + 1}`, 'u8', `Exercise A #${i + 1}`, 'Topic vocabulary: Movement', 'Complete using the correct form of a verb from the box.', tpl, [ans], undefined, 'easy')
  ),

  // Exercise B: Paragraph sets with given words (1–5)
  ...(
    [
      ["I {{1}} over a rock and looked down into the valley below us. We had {{2}} to 6,000 metres above sea level and the air was getting thin. Nick was injured, and I knew we would have to {{3}} soon to get medical treatment. (ascend, clamber, descend)", ["clambered", "ascended", "descend"]],
      ["The pilot held the controls. The engines were dead and the plane was {{1}} towards the airfield. She knew that if she didn't have the {{2}} to reach the runway, there was no way she could {{3}}. She just hoped that the air would continue to {{4}} over the wings and stop her from {{5}} too low. She {{6}} the runway with her heart in her throat. (accelerate, approach, flow, glide, sink, velocity)", ["gliding", "velocity", "accelerate", "flow", "sinking", "approached"]],
      ["The arctic tern is an incredible bird. It {{1}} thousands of miles each year, stopping occasionally to {{2}} on the ocean to rest. How it remembers the {{3}} is still not fully understood. (float, migrate, route)", ["migrates", "float", "route"]],
      ["In basketball, you must {{1}} the ball when you are moving with it. When you take a shot, you should let the ball {{2}} off your fingers so that it {{3}} in the air. That makes it more accurate. (bounce, roll, rotate)", ["bounce", "roll", "rotates"]],
      ["In the 1950s, many people {{1}} from the West Indies to England. Life was often hard for these {{2}}, but they eventually became part of British life. Today, Britain also welcomes {{3}} from parts of the world that are affected by war. (emigrate, immigrant, refugee)", ["emigrated", "immigrants", "refugees"]],
    ] as [string, string[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(`u8-b-${i + 1}`, 'u8', `Exercise B #${i + 1}`, 'Topic vocabulary: Movement', 'Complete using the words in brackets in the correct form.', tpl, blanks, undefined, 'medium')
  ),

  // Exercise C: Transport passage (LET THE PLANE TAKE THE STRAIN, 1–8)
  makeCloze(
    'u8-c-1',
    'u8',
    'Exercise C (1–8)',
    'Topic vocabulary: Transport',
    'Complete using the correct form of the words in the box (airline, carriage, charter, commute, destination, jet lag, legroom, steward).',
    `The railways changed the way we live and work. People started to {{1}} to work, travelling home in a crowded train {{2}} each day. Now a new {{3}}, Officeways, plans to extend the idea and hopes to get more of us taking the plane to work!

In the past, getting to work by air was only for the very wealthy, who could afford to {{4}} a plane or helicopter even if they didn't have their own private jet. Now, Officeways, which travels to {{5}} throughout Europe, is offering special deals on short trips to business travellers. You might have less {{6}} than on the train, but Officeways claims their {{7}} are specially trained to help you relax on the way to work. And with such short journey times, there's no risk of {{8}}! So what are you waiting for? Turn to page 37 for our Officeways competition!`,
    ['commute', 'carriage', 'airline', 'charter', 'destinations', 'legroom', 'stewards', 'jet lag'],
    undefined,
    'easy'
  ),

  // Exercise D: Circle the correct word or phrase (1–12)
  ...(
    [
      ["Running along the seafront, there was a short concrete ______, where a dozen fishing boats bobbed in the afternoon sun.", ['pier', 'quay'], 1],
      ["Quite a few resorts in Britain have long ______, which stick out into the sea, and which often have shows or other forms of entertainment on them.", ['piers', 'quays'], 0],
      ["This area is for ______ only and is closed to all traffic.", ['passersby', 'pedestrians'], 1],
      ["After the accident, ______ described the driver as a middle-aged man with a beard.", ['passersby', 'pedestrians'], 0],
      ["Keep both hands on the wheel and you'll find it easier to ______ the car.", ['pilot', 'steer'], 1],
      ["I'm hoping to train so that I can ______ commercial aircraft.", ['pilot', 'steer'], 0],
      ["As I came out of the petrol station, I saw a ______ with his thumb out, trying to get a lift.", ['hiker', 'hitchhiker'], 1],
      ["Local ______ insist that they have the right to walk across the field, although the farmer who owns the land disagrees.", ['hikers', 'hitchhikers'], 0],
      ["It's three and a half hours each way, so the ______ takes seven hours.", ['return fare', 'round trip'], 1],
      ["A single is €40, but the ______ is actually only €55.", ['return fare', 'round trip'], 0],
      ["A lorry lost its ______ on the motorway and there's white paint everywhere.", ['cargo', 'load'], 1],
      ["The area where the ______ is stored on a plane can actually get extremely cold during a flight.", ['cargo', 'load'], 0],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u8-d-${i + 1}`, 'u8', `Exercise D #${i + 1}`, 'Confusable transport words', q, 'Choose the correct word or phrase.', opts, idx, undefined, 'easy')
  ),

  // Exercise E: Phrasal verbs particles (1–8)
  ...(
    [
      ["The police officer told the homeless man to move {{1}} and he walked slowly and painfully down the road.", "on"],
      ["Len has already left on foot, but if we take the car then maybe we can still head him {{1}} before he gets home.", "off"],
      ["Would you mind moving {{1}} so that I can sit here?", "over"],
      ["A young man was riding his motorbike on the pavement and everyone was forced to step {{1}} to let him go past.", "aside"],
      ["The area has been cordoned {{1}} following a bomb threat.", "off"],
      ["As I leant on the table, it tipped {{1}} and I fell over.", "up"],
      ["My mum's a bit upset because my sister's moving {{1}} to go to university next week.", "out"],
      ["Daryl managed to keep up with the leader for most of the race, but eventually he started to fall {{1}}.", "behind"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u8-e-${i + 1}`, 'u8', `Exercise E #${i + 1}`, 'Phrasal verbs (Movement)', 'Write one word in each gap.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise F: Phrasal verbs from Box A + Box B
  ...(
    [
      ["Dimitri thought he heard a funny noise coming from the car engine, so he {{1}} to investigate.", ["pulled over"]],
      ["The police {{1}} the crowd {{2}} so that the ambulances could get to the scene more quickly.", ["held", "back"]],
      ["The show was so boring that we {{1}} after half an hour.", ["walked out"]],
      ["Remind me to {{1}} on the way to your grandma's to get her a birthday card.", ["stop off"]],
      ["I wish you wouldn't {{1}} on me like that! You frightened me to death!", ["creep up"]],
      ["Martha didn't want to interrupt the party, so she just {{1}} quietly without anyone noticing.", ["slipped away"]],
      ["Are you really thinking of {{1}} with Josie? What about your own flat?", ["moving in"]],
      ["It seems that the explorers {{1}} after losing their map and wandered in the jungle for days.", ["went astray"]],
    ] as [string, string[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(
      `u8-f-${i + 1}`,
      'u8',
      `Exercise F #${i + 1}`,
      'Phrasal verbs (Movement)',
      'Combine a verb from Box A (creep, go, hold, move, pull, slip, stop, walk) with a particle from Box B (astray, away, back, in, off, out, over, up).',
      tpl,
      blanks,
      undefined,
      'medium'
    )
  ),

  // Exercise G: Synonyms of 'cordon off' (True/False)
  ...(
    [
      ["The area has been **blocked off** by police.", true, "'block off' means to prevent people/traffic from entering."],
      ["The area has been **closed off** by police.", true, "'close off' means to seal or shut an area to prevent entry."],
      ["The area has been **lined off** by police.", false, "'line off' is not a valid synonym of 'cordon off'."],
      ["The area has been **fenced off** by police.", true, "'fence off' means to surround an area with a fence to keep people out."],
      ["The area has been **put off** by police.", false, "'put off' means to postpone or discourage, not prevent entry."],
      ["The area has been **roped off** by police.", true, "'rope off' means to separate an area with ropes to prevent entry."],
      ["The area has been **sealed off** by police.", true, "'seal off' means to completely prevent entry to an area."],
      ["The area has been **taken off** by police.", false, "'take off' does not mean to prevent entry."],
    ] as [string, boolean, string][]
  ).map(([stmt, ans, exp], i) =>
    makeTf(`u8-g-${i + 1}`, 'u8', `Exercise G #${i + 1}`, 'Phrasal verbs like cordon off', `Can this verb complete "The area has been ______ off by police" to mean "prevent people entering"? — ${stmt}`, stmt, ans, exp, 'easy')
  ),

  // Exercise H: Phrases from box (1–12)
  ...(
    [
      ["Look at the time! We'd better {{1}} or we're going to be late.", ["get a move on"]],
      ["My parents say they {{1}} when they met on holiday in Turkey.", ["fell in love"]],
      ["Your essay isn't good enough. It's obvious to me that you {{1}} rather than taking your time.", ["did it in a rush", "wrote it in a rush"]],
      ["I've always wanted to fly and I would {{1}} to visit the pilot in the cockpit.", ["jump at the chance"]],
      ["One of the things I love about this house is that it {{1}} the river.", ["backs onto"]],
      ["I don't want to {{1}}, but there's a chance we might be flying to America!", ["raise your hopes"]],
      ["I can't believe you {{1}} Ben what I said about him.", ["went and told"]],
      ["There's no need to {{1}} me – I wasn't the one who crashed the car!", ["fly at"]],
      ["I've got a lot of homework, so let me {{1}} first and then I'll call you.", ["get it out of the way", "get that out of the way"]],
      ["You travel so much! I can't {{1}} all the countries you've been to.", ["keep track of"]],
      ["Since you're going that way, do you think you could {{1}} my house?", ["drop me at"]],
      ["Those sunglasses were expensive – take them off in the pool or you'll {{1}}.", ["get them wet"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(
      `u8-h-${i + 1}`,
      'u8',
      `Exercise H #${i + 1}`,
      'Phrases & patterns',
      'Complete using the correct form of a phrase from the box (back onto, do sth in a rush, drop sb at, fall in love, fly at, get a move on, get sth out of the way, get sth wet, go and do, jump at the chance, keep track of, raise sb\'s hopes).',
      tpl,
      [ans],
      undefined,
      'medium'
    )
  ),

  // Exercise I: One word in each gap (1–10)
  ...(
    [
      ["In the distance, a steam train slowly {{1}} into view.", "came"],
      ["Don't {{1}} your voice at me! I haven't done anything wrong!", "raise"],
      ["We need to book our ferry tickets {{1}} some point, so remind me later.", "at"],
      ["Suddenly, the door flew {{1}} and there stood Mrs Singh.", "open"],
      ["It's the {{1}} hour, so there'll be a lot of traffic on the roads.", "rush"],
      ["My dad's beginning to {{1}} grey, and he's only 35.", "go"],
      ["Even when his flight was cancelled, Jake still managed to {{1}} a smile.", "raise"],
      ["Do you know the {{1}} to Ed's house from here?", "way"],
      ["Sam's not coming, but Isabelle's {{1}} the way, so she should be here soon.", "on"],
      ["I can't believe that woman just tried to {{1}} the queue and get to the front first.", "jump"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u8-i-${i + 1}`, 'u8', `Exercise I #${i + 1}`, 'Collocations (Movement)', 'Write one word in each gap.', tpl, [ans], undefined, 'easy')
  ),

  // Exercise J: One word in all three sentences (1–8)
  ...(
    [
      ["• I don't understand what {{1}} Michael to leave his family like that.\n• The kids almost (same word) me crazy when we were on holiday.\n• I thought the journalist (same word) his point home well, and the politician didn't know what to say.", "drove"],
      ["• We decided to {{1}} towards the small town we could see in the distance.\n• Joshua Reed has been appointed to (same word) the committee responsible for promoting local tourism.\n• Which places would you say (same word) the list of most popular tourist destinations in Britain?", "head"],
      ["• I'm starting to {{1}} to the conclusion that you don't want to go on holiday with me.\n• How did you (same word) to lose your passport?\n• I know it's going to (same word) as a bit of a shock to you, but I've decided to walk round the world.", "come"],
      ["• We need to keep up a {{1}} pace if we're going to get there before it gets dark.\n• Corey and Angela seem to have a very (same word) relationship, and I can't imagine them splitting up, can you?\n• Kelly gave me a (same word) look as if to say, 'I know where you've been.'", "steady"],
      ["• We always make a {{1}} of inviting the old woman next door to join us for Christmas dinner.\n• Don't mention the fact that Chris failed his driving test – it's a bit of a sore (same word) with him.\n• I know she's your best friend, but that's beside the (same word) – you had no right to invite her on the trip without asking me.", "point"],
      ["• It's hard to believe that Sandra {{1}} 50 this year, isn't it?\n• The police officer (same word) her gun on the man and told him to lie down on the floor.\n• I (same word) to say something to Connor, but he had already left.", "turned"],
      ["• Jacob {{1}} his doctor's advice and went away for a few days.\n• Hannah decided to start wearing earrings and her friends soon (same word) suit.\n• I (same word) the speaker's argument up to the final point, but I don't understand where his conclusions came from.", "followed"],
      ["• My dad's involved in {{1}} a campaign to stop them building the new motorway near here.\n• These vehicles have the advantage of (same word) on electricity, rather than petrol.\n• You won't be able to avoid (same word) into problems, so just deal with them when they arise.", "running"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u8-j-${i + 1}`, 'u8', `Exercise J #${i + 1}`, 'Gapped sentences (1 word for 3 sentences)', 'Write ONE word which can be used in all three sentences.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise K: Idioms (1–10)
  ...(
    [
      ["From our house to the centre of town is about four miles as the {{1}} flies.", "crow"],
      ["I know the brochure said the villa was 'peaceful', but it was actually in the {{1}} of nowhere.", "middle"],
      ["As soon as we got to the pool, the kids made a {{1}} for the shop selling ice creams.", "beeline"],
      ["The soldier shouted 'Halt!' and I stopped dead in my {{1}}.", "tracks"],
      ["Cambodia? That's a bit off the beaten {{1}}, isn't it?", "track"],
      ["Take the next left, then first right, and just follow your {{1}} until you see the stadium on your left.", "nose"],
      ["Wandering the streets of Prague, I lost my {{1}}, so I had to ask the way to the castle.", "bearings"],
      ["We were quite lucky because our hotel was only a {{1}} throw away from the beach.", "stone's"],
      ["It's about 20 minutes longer, but if we take the scenic {{1}} you'll be able to take some photos.", "route"],
      ["Turn right here and we'll {{1}} a short cut through the side roads.", "take"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u8-k-${i + 1}`, 'u8', `Exercise K #${i + 1}`, 'Idioms (Movement & travel)', 'Write one word in each gap.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise L: Word formation passage (The stairlift, 1–10)
  makeCloze(
    'u8-l-1',
    'u8',
    'Exercise L (1–10)',
    'Word formation — The stairlift',
    'Use the word given in capitals to form a word that fits in each space.',
    `It's ironic that the very things that are supposed to provide access to the {{1}} (UP) floors of buildings – stairs – often, in fact, make them {{2}} (ACCESS). For many elderly people and others with limited {{3}} (MOBILE), getting upstairs can be a daily problem to be {{4}} (COME). However, stairlifts have been helping people solve that problem since they first appeared in the US in the 1930s. Designs have {{5}} (GO) many changes over the years and stairlifts have become {{6}} (PROGRESS) safer and easier to use. Most consist of a seat which moves along rails that run along the wall.

The user controls how {{7}} (RAPID) the seat moves along the rails as it travels from the bottom of the stairs to the {{8}} (LAND) at the top. In today's models, the {{9}} (MOVE) is controlled by computers to give a smooth ride and the components are designed to {{10}} (STAND) constant use. Many people have been given a new lease of life by the stairlift.`,
    ['upper', 'inaccessible', 'mobility', 'overcome', 'undergone', 'progressively', 'rapidly', 'landing', 'movement', 'withstand'],
    undefined,
    'hard'
  ),

  // Exercise M: Word formation error correction (1–8)
  ...(
    [
      ["The situation has been getting [unsteady] worse for many years now. → {{1}}", "steadily"],
      ["The heavy snow meant that the mountain roads were [passage] for over a week. → {{1}}", "impassable"],
      ["People are being advised not to travel to the area because of the [outgoing] conflict. → {{1}}", "ongoing"],
      ["Luckily, Tyrone made a very [sped] recovery after the car accident. → {{1}}", "speedy"],
      ["The service at the hotel was [upstanding], and I'd definitely recommend it. → {{1}}", "outstanding"],
      ["Every child needs security and [unstable] in their life. → {{1}}", "stability"],
      ["It's not always easy to make the [transitional] from primary school to secondary school. → {{1}}", "transition"],
      ["I sat completely [motion] as the spider crawled along my arm. → {{1}}", "motionless"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u8-m-${i + 1}`, 'u8', `Exercise M #${i + 1}`, 'Word formation', 'Rewrite the word in brackets in its correct form.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise N: Prefix de- (True/False, 1–10)
  ...(
    [
      ["caffeinated", true, "'decaffeinated' is a valid negative form with de-."],
      ["direct", false, "'direct' takes 'indirect', not 'dedirect'."],
      ["form", true, "'deform' is a valid negative form with de-."],
      ["hydrate", true, "'dehydrate' is a valid negative form with de-."],
      ["motivate", true, "'demotivate' is a valid negative form with de-."],
      ["regulate", true, "'deregulate' is a valid negative form with de-."],
      ["satisfy", false, "'satisfy' takes 'dissatisfy', not 'desatisfy'."],
      ["sensitise", true, "'desensitise' is a valid negative form with de-."],
      ["understand", false, "'understand' takes 'misunderstand', not 'deunderstand'."],
      ["value", true, "'devalue' is a valid negative form with de-."],
    ] as [string, boolean, string][]
  ).map(([word, ans, exp], i) =>
    makeTf(`u8-n-${i + 1}`, 'u8', `Exercise N #${i + 1}`, 'Prefix de-', `Can "${word}" be made negative by adding the prefix de-?`, `Word: ${word}`, ans, exp, 'easy')
  ),

  // Exercise O: Sentences using words with de- (1–7)
  ...(
    [
      ["Drinking alcohol when it's very hot can {{1}} you.", "dehydrate"],
      ["The government should {{1}} this industry.", "deregulate"],
      ["I have to drink {{1}} coffee or I can't sleep.", "decaffeinated"],
      ["If you don't tell staff how well they're doing, it can {{1}} them.", "demotivate"],
      ["Don't you think violent films {{1}} people to violence in real life?", ["desensitise", "desensitize"]],
      ["You'll {{1}} your feet if you don't get shoes that fit you properly.", "deform"],
      ["They've decided to {{1}} the currency, so it'll be worth a lot less.", "devalue"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u8-o-${i + 1}`, 'u8', `Exercise O #${i + 1}`, 'Prefix de- in context', 'Complete using the words formed with de- in Exercise N.', tpl, [ans], undefined, 'easy')
  ),
];

// ============================================================================
// REVIEW 4: UNITS 7 AND 8 — Exercises A–E
// ============================================================================

const review4Questions: Question[] = [
  // Exercise A: Open cloze (The Segway, 1–10)
  makeCloze(
    'r4-a-1',
    'r4',
    'Exercise A (1–10)',
    'Open cloze — The Segway',
    'Write one word in each gap.',
    `The Segway HT (Human Transporter) {{1}} first presented to the public in 2001. It is a revolutionary form of transport, which runs {{2}} electricity and allows the rider to balance on a small platform between two wheels. Balance {{3}} maintained by two computers, which monitor the Segway's {{4}} move. As the vehicle moves off balance, the computers turn the wheels to compensate, {{5}} this way restoring balance. If the rider leans forwards or backwards, the Segway moves in that direction in an attempt to steady {{6}}. If the rider continues to lean, the vehicle continues to move at up to 10 mph. Once you are {{7}} the move, the Segway {{8}} be steered in the direction you want to go using the handlebars.

{{9}} are thought to be a number of advantages to the Segway for short, inner-city journeys. It's a very safe, environmentally-friendly means of transport, and a number of organisations, such as police forces and postal services, consider {{10}} to be a possible alternative to cars and bicycles.`,
    ['was', 'on', 'is', 'every', 'in', 'itself', 'on', 'can', ['There', 'there'], 'it'],
    undefined,
    'medium'
  ),

  // Exercise B: Word formation (11–18)
  ...(
    [
      [11, "After a successful career, he retired in 2004, but now he's making a {{1}} and he's released a new CD. (COME)", "comeback"],
      [12, "Mum's fine after her operation, although she's still a little {{1}} on her feet. (STEADY)", "unsteady"],
      [13, "I found her last book of poetry very {{1}}. (MOVE)", "moving"],
      [14, "At the back of the cave, there was a narrow {{1}} that seemed to lead further into the mountain. (PASS)", "passage"],
      [15, "The party has a number of {{1}} ideas which should appeal to many undecided voters. (PROGRESS)", "progressive"],
      [16, "The long-running civil war has {{1}} the whole country. (STABLE)", ["destabilised", "destabilized"]],
      [17, "Wilkinson went on to become a great athlete, his disability {{1}}. (STAND)", "notwithstanding"],
      [18, "I can't believe you got another {{1}} ticket! (SPEED)", "speeding"],
    ] as [number, string, string | string[]][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r4-b-${num}`, 'r4', `Exercise B #${num}`, 'Word formation review', 'Change the form of the word in capitals.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise C: Circle the correct word (19–26)
  ...(
    [
      [19, "Would you mind just ______ me a bath while I get changed?", ['taking', 'running', 'doing'], 1],
      [20, "I didn't tell you about the possibility of the trip because I didn't want to ______ your hopes.", ['lift', 'raise', 'boost'], 1],
      [21, "The colour of the computer is beside the ______ – I want to know that it's reliable.", ['point', 'subject', 'theme'], 0],
      [22, "When I got the opportunity to go to China, I ______ at the chance.", ['moved', 'jumped', 'ran'], 1],
      [23, "The lecture was interesting, but I found the argument quite difficult to ______.", ['track', 'watch', 'follow'], 2],
      [24, "I didn't think my plan was going to work, but everything ______ into place at the right time.", ['fell', 'went', 'moved'], 0],
      [25, "We were enjoying the barbecue, but the weather started to ______ a little cold so we went inside.", ['go', 'turn', 'do'], 1],
      [26, "Millions of children around the world will ______ hungry tonight, and I don't think that's fair.", ['go', 'get', 'suffer'], 0],
    ] as [number, string, string[], number][]
  ).map(([num, q, opts, idx]) =>
    makeMcq(`r4-c-${num}`, 'r4', `Exercise C #${num}`, 'Collocations review', q, 'Choose the correct word.', opts, idx, undefined, 'easy')
  ),

  // Exercise D: Key-word transformations (27–34)
  ...(
    [
      [27, "Smith gave the ball to Jones just before the referee blew his whistle. [by]\n→ Jones {{1}} Smith just before the referee blew his whistle.", ["was given the ball by"]],
      [28, "Reports say that police have arrested a number of people since the robbery. [reported]\n→ There {{1}} a number of arrests since the robbery.", ["are reported to have been"]],
      [29, "Try to stay level with the other runners at the start of the race. [fall]\n→ Try {{1}} the other runners at the start of the race.", ["not to fall behind"]],
      [30, "The police have put a barrier around the building to keep people out. [cordoned]\n→ The building {{1}} police.", ["has been cordoned off by"]],
      [31, "A friend of ours fixed our car for us. [had]\n→ We {{1}} our car.", ["had a friend of ours fix"]],
      [32, "The managing director always likes to welcome new employees on their first day. [point]\n→ The managing director always {{1}} new employees on their first day.", ["makes a point of welcoming"]],
      [33, "After a slow start, the audience were soon laughing at the comedian's jokes. [had]\n→ After a slow start, the comedian {{1}} at his jokes.", ["soon had the audience laughing"]],
      [34, "I just need to finish this work and then I'll call you. [way]\n→ I just need to {{1}} and then I'll call you.", ["get this work out of the way"]],
    ] as [number, string, string[]][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r4-d-${num}`, 'r4', `Exercise D #${num}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise E: Multiple choice (35–42)
  ...(
    [
      [35, "Why don't you have a doctor ______ at your arm if it's hurting you?", ['to look', 'looking', 'look', 'for looking'], 2],
      [36, "I wonder if you could let me know what the ______ fare to Berlin is?", ['round', 'double', 'two-way', 'return'], 3],
      [37, "Mr Parris said he'd like ______ by Monday, if that's possible.", ['finished the report', 'the report will be finished', 'the report finished', 'have the report finished'], 2],
      [38, "Ben crept ______ on Lisa and put his hands over her eyes.", ['out', 'round', 'off', 'up'], 3],
      [39, "The company is expected ______ a healthy profit this year.", ['make', 'to make', 'making', 'for making'], 1],
      [40, "Maria was just walking along the road when someone on a motorbike ______ her handbag.", ['clutched', 'clenched', 'grabbed', 'fumbled'], 2],
      [41, "Fred Astaire is one of my favourite dancers and I love the way he seems to ______ across the floor.", ['glide', 'march', 'skid', 'dash'], 0],
      [42, "The new Arts Centre seems to have been ______ construction for quite some time.", ['in', 'under', 'on', 'below'], 1],
    ] as [number, string, string[], number][]
  ).map(([num, q, opts, idx]) =>
    makeMcq(`r4-e-${num}`, 'r4', `Exercise E #${num}`, 'Grammar & Vocabulary review', q, 'Choose the correct answer.', opts, idx, undefined, 'medium')
  ),
];

export const UNITS_7_8_QUESTIONS: Question[] = [
  ...unit7Questions,
  ...unit8Questions,
  ...review4Questions,
];
