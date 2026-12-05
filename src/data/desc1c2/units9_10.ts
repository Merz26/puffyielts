import { Question } from '../../types';
import { makeCloze, makeMcq, makeTf } from './builders';

// ============================================================================
// UNIT 9: MODALS AND SEMI-MODALS (GRAMMAR) — Exercises A–J
// ============================================================================

const unit9Questions: Question[] = [
  // Exercise A: Circle the correct word or phrase (or both)
  ...(
    [
      ["You ______ really talk when you were one year old, ______ you?", ["couldn't / could", "can't / can", "couldn't / can", "can't / could"], 0],
      ["We ______ give you a lift home tonight, if you want.", ['can', 'could', 'Both are correct'], 2],
      ["I wish I ______ speak Russian, then ______ read Tolstoy in the original.", ["could / I'd be able to (or I could)", "can / I'd be able to", "can / I could", "could / I can"], 0],
      ["Excuse me, ______ you tell me how to get to the leisure centre from here?", ['could', 'may', 'Both are correct'], 0],
      ["I'm afraid we ______ come to the wedding after all.", ["can't", "won't be able to", 'Both are correct'], 2],
      ["Thankfully, we ______ get to the airport just in time so we didn't miss the plane.", ['could', 'managed to', 'Both are correct'], 1],
      ["Dawn couldn't ______ to the barbecue as she had to work.", ['go', 'have gone', 'Both are correct'], 2],
      ["Would you like to ______ buy the flat you're renting?", ['could', 'be able to', 'Both are correct'], 1],
      ["In a thousand years, ______ travel faster than the speed of light?", ['can humans', 'will humans be able to', 'Both are correct'], 1],
      ["'Mum, can I watch TV and do my homework later?' 'No, you ______ not!'", ['may', 'might', 'Both are correct'], 0],
      ["We could ______ the last train after all, but of course we didn't know that at the time.", ['catch', 'have caught', 'Both are correct'], 1],
      ["______ I at least stay up till the end of the film?", ["Mayn't", "Can't", 'Both are correct'], 1],
      ["Everyone ______ tell that Julie was upset about something.", ['could', 'was able to', 'Both are correct'], 2],
      ["______ I open the window, please? It's a little stuffy in here.", ['May', 'Can', 'Both are correct'], 2],
      ["Because we had guests last Saturday, the kids ______ stay up till midnight.", ['could', 'were allowed to', 'Both are correct'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u9-a-${i + 1}`, 'u9', `Exercise A #${i + 1}`, 'Ability & permission modals', q, 'Choose the correct word or phrase (or Both if both are correct).', opts, idx, undefined, 'medium')
  ),

  // Exercise B: Verb from box after modals
  ...(
    [
      ["It seems there's nothing anybody can {{1}} to stop the conflict escalating further.", "do"],
      ["She couldn't {{1}} anything in her left arm for about two hours. She said it was completely numb.", "feel"],
      ["I don't think the Prime Minister will ever manage {{1}} from this scandal.", "to recover"],
      ["Can I {{1}} Tracy round after tea? We want to play my new computer game.", "invite"],
      ["Liz has had another ice cream so why can't I {{1}} one? It's not fair!", "have"],
      ["When I was a child, my brothers and sisters and I weren't allowed {{1}} with the grown-ups except on special occasions.", ["to sit", "to eat"]],
      ["Darren's allergic to wheat, so he can't {{1}} bread under any circumstances.", ["eat", "have"]],
      ["Dominic had said he spoke German, but when we got there it turned out he couldn't {{1}} a word!", "speak"],
      ["I'd love to be able {{1}} from home, but in my job it's just not possible.", "to work"],
      ["James could {{1}} for Parliament at the last election – he had enough support – but he wasn't willing to sacrifice his privacy.", "have stood"],
      ["A small cot for babies can {{1}} if you ask at reception.", "be provided"],
      ["We couldn't {{1}} to the concert anyway as Jamie wasn't very well.", "have gone"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u9-b-${i + 1}`, 'u9', `Exercise B #${i + 1}`, 'Modal verb forms', 'Write a verb from the box (do, eat, feel, go, have, invite, provide, recover, sit, speak, stand, work) in the correct form.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise C: Tick ✓ or rewrite bold word (Advice & criticism)
  ...(
    [
      ["Shouldn't you [getting] planning permission before you start building? → {{1}}", "get"],
      ["Gavin really ought not to [be] worn casual clothes to the interview last week. → {{1}}", "have"],
      ["She might have [gave] us a call to let us know she was all right. → {{1}}", "given"],
      ["You [should] better get a second opinion before you do anything drastic like knock down a supporting wall. → {{1}}", "had"],
      ["I don't think you [must] go to school today if you're not feeling well. → {{1}}", "should"],
      ["We definitely [should] not judge Karen until we know exactly what happened. → {{1}}", "✓"],
      ["I probably won't get the job but I [should] as well apply for it, I suppose. → {{1}}", ["might", "may"]],
      ["You [could] have told us you'd changed your mind about the holiday. How are we going to find a fourth person at this late stage? → {{1}}", "✓"],
      ["We had [rather] book the tickets now, hadn't we? They might have sold out on the day. → {{1}}", "better"],
      ["Terry [would] leave his bedroom in such a mess all the time. It's just not good enough. → {{1}}", "will"],
      ["Michael was late, but then again he [will] be. → {{1}}", "would"],
      ["You [may] have asked me if I wanted to come with you! You know I need to go to the bank! → {{1}}", ["might", "could", "should"]],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u9-c-${i + 1}`, 'u9', `Exercise C #${i + 1}`, 'Advice, criticism & characteristic behaviour', 'If the word in brackets is correct, type ✓ (or correct). Otherwise rewrite it correctly.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise D: Sentence transformation (short phrase)
  ...(
    [
      ["I would suggest seeing a doctor if it doesn't clear up.\n→ You had {{1}} a doctor if it doesn't clear up.", ["better see"]],
      ["It was typical of Jerry to forget to feed the cat, wasn't it?\n→ Jerry {{1}} to feed the cat, {{2}} he?", ["would forget", "wouldn't"]],
      ["I'm annoyed Diana didn't invite us to her engagement party.\n→ Diana {{1}} us to her engagement party.", [["might have invited", "could have invited", "ought to have invited", "should have invited"]]],
      ["Buying a yellow car was a mistake – everyone thinks I drive a taxi!\n→ I {{1}} a yellow car – everyone thinks I drive a taxi!", [["oughtn't to have bought", "shouldn't have bought", "ought not to have bought", "should not have bought"]]],
      ["Teenagers are noisy, aren't they?\n→ Teenagers {{1}} make so much noise, {{2}} they?", [["will", "do"], ["won't", "don't"]]],
      ["It won't harm us to see what special offers are on at the moment.\n→ We {{1}} what special offers are on at the moment.", [["might as well see", "may as well see"]]],
      ["Don't you think you should type that essay, rather than write it in pen?\n→ {{1}} better type that essay, rather than write it in pen?", ["Hadn't you"]],
      ["It would probably have been a good idea if you'd asked Dad what he thought.\n→ You {{1}} to {{2}} Dad what he thought.", ["probably ought", "have asked"]],
    ] as [string, (string | string[])[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(`u9-d-${i + 1}`, 'u9', `Exercise D #${i + 1}`, 'Advice & criticism paraphrases', 'Write a word or short phrase in each gap so that the second sentence has a similar meaning.', tpl, blanks, undefined, 'hard')
  ),

  // Exercise E: Word box (Obligation & necessity)
  ...(
    [
      ["I {{1}} have bothered preparing so much food; nobody ate anything anyway.", "needn't"],
      ["Do you {{1}} to have that music on so loud? I can't concentrate!", "have"],
      ["You {{1}} call before you come round, as we'll definitely be in.", "needn't"],
      ["It was difficult, but I knew I {{1}} to apologise.", "had"],
      ["Trisha {{1}} need to get a summer job as her parents are quite well-off.", "doesn't"],
      ["{{1}} you have to be there in court yourself, or can a lawyer represent you?", ["Will", "will"]],
      ["We didn't {{1}} to wear a uniform to school today, so I went in jeans and a T-shirt.", "have"],
      ["I think Damien {{1}} to stay in hospital for the next four or five weeks.", "has"],
      ["Children {{1}} not be left unattended under any circumstances.", "must"],
      ["We haven't {{1}} to move out for another six months, but we've started looking for a new place anyway.", "got"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u9-e-${i + 1}`, 'u9', `Exercise E #${i + 1}`, 'Obligation & necessity', 'Write a word from the box (doesn\'t, got, had, has, have, must, needn\'t, will) in each gap.', tpl, [ans], undefined, 'easy')
  ),

  // Exercise F: must / have to / need / need to
  ...(
    [
      ["You {{1}} (pay) me back now, but of course you can if you like!", ["don't have to pay", "don't need to pay", "needn't pay"]],
      ["Dogs {{1}} (keep) on a leash at all times.", ["have to be kept", "need to be kept", "must be kept"]],
      ["If Linda {{1}} (pick up) from school tomorrow, maybe we could spend the afternoon in town.", ["doesn't have to be picked up", "doesn't need to be picked up", "needn't be picked up", "doesn't need picking up"]],
      ["We {{1}} (rely) on phone lines in the future as we'll all have mobile phones which connect to the Internet.", ["won't have to rely", "won't need to rely"]],
      ["The invitations {{1}} (send off) soon otherwise they won't get there in time.", ["must be sent off", "will have to be sent off", "need to be sent off", "need sending off"]],
      ["Sorry I'm late. I {{1}} (get) a few things from the supermarket on my way here.", ["had to get", "needed to get"]],
      ["{{1}} (you / make) a fuss to get your money back, or was the manager quite reasonable?", ["Did you have to make", "Did you need to make"]],
      ["You {{1}} (believe) everything Graham tells you. He's lied to me before.", ["mustn't believe", "must not believe"]],
      ["Thankfully we {{1}} (put) Flossie in a cattery as our neighbours offered to feed her.", ["didn't have to put", "didn't need to put"]],
      ["What time {{1}} (farmers / get up) every morning?", ["do farmers have to get up", "do farmers need to get up", "must farmers get up"]],
      ["I'd hate {{1}} (commute) to work every morning and evening, wouldn't you?", ["to have to commute"]],
      ["Although we took CDs with us we actually {{1}} (do) as there was no CD player to play them on.", ["needn't have done"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u9-f-${i + 1}`, 'u9', `Exercise F #${i + 1}`, 'Necessity & obligation forms', 'Complete using must, have to, need or need to and the words in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise G: Open cloze (A tabloid editor speaks, 1–15)
  makeCloze(
    'u9-g-1',
    'u9',
    'Exercise G (1–15)',
    'Open cloze — A tabloid editor speaks',
    'Write one word in each gap.',
    `As editor of the most popular British tabloid, I need {{1}} make sure we give our readers what they want. And what do they want? Scandal. It is my job to tell the readers when a celebrity has done something they should not have {{2}} or when a politician {{3}} to have done something but didn't. One accusation that is often levelled at tabloids is that we think we {{4}} not need to worry about the truth, but that is just not true. I have {{5}} be shown proof from at least two sources before I run a story. As a newspaper, you have {{6}} to get your facts right and you {{7}} not print a story just because you want it to be true. There are times when, in retrospect, we {{8}} not have been so careful and could have broken a story days before we did, but we {{9}} to have absolute proof first.

I often get asked why so many celebrities sell their stories to us. The truth is that we tell them we are going to run a story about them anyway, so they realise they might as {{10}} put their side of the story across. They know they {{11}} definitely have to speak out at some point, so why wait? And, let's face it, celebrities need to {{12}} talked about constantly or they stop being famous, so they {{13}} not complain, in my view. What I would say to celebrities and politicians that do criticise tabloids is that you {{14}} not fear us if you haven't done anything wrong. But if you have, you {{15}} better look out, because we are going to catch you.`,
    [
      'to',
      'done',
      ['ought', 'claims'],
      'do',
      'to',
      'got',
      ['must', 'should', 'dare'],
      ['need', 'might'],
      ['had', 'needed', 'wanted'],
      'well',
      'will',
      'be',
      'should',
      ['should', 'need'],
      'had',
    ],
    undefined,
    'hard'
  ),

  // Exercise H: Deduction & certainty (Circle correct or both, 1–10)
  ...(
    [
      ["'Did you hear a noise?' '______ probably be the cat.'", ["That'll", 'That must', 'Both are correct'], 0],
      ["'I had to walk all the way here.' 'You must ______ exhausted. Put your feet up. I'll make us a nice cup of tea.'", ['be', 'have been', 'Both are correct'], 0],
      ["'Your favourite programme's on.' 'It ______ be. It's only half past five.'", ["mustn't", "can't", 'Both are correct'], 1],
      ["'Andy made me redo every single one of the reports.' 'You ______ have been furious.'", ['must', 'can', 'Both are correct'], 0],
      ["'Laura walked right past me in the street without saying a word.' 'She ______ have seen you.'", ["can't", "couldn't", 'Both are correct'], 2],
      ["'I can't believe I got the final question in the pop quiz wrong.' 'Don't worry. I ______ have known the answer either.'", ["wouldn't", "won't", 'Both are correct'], 0],
      ["'I can't wait to get that blue top tomorrow.' 'I wouldn't get too excited. They only had one left, so they ______ well have sold out.'", ['may', 'might', 'Both are correct'], 2],
      ["'It's got very cold.' 'Yes, I think it ______ easily snow tonight.'", ['must', 'might', 'Both are correct'], 1],
      ["'I can't wait till Roger gets here!' 'He should ______ by now, so he'll be here in about an hour.'", ['land', 'have landed', 'Both are correct'], 1],
      ["'I hope they've got some tickets left.' 'We ______ just be lucky and get the last two.'", ['should', 'might', 'Both are correct'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u9-h-${i + 1}`, 'u9', `Exercise H #${i + 1}`, 'Modals of deduction & certainty', q, 'Choose the correct word or phrase (or Both if both are correct).', opts, idx, undefined, 'medium')
  ),

  // Exercise I: Key-word transformations (1–7)
  ...(
    [
      ["It's possible that Greg didn't go to Swansea after all. [not]\n→ Greg {{1}} to Swansea after all.", ["may not have gone", "may not have been", "might not have gone", "might not have been"]],
      ["It's quite likely that Sasha was lying about what Doug said. [well]\n→ Sasha {{1}} about what Doug said.", ["may well have been lying", "might well have been lying"]],
      ["The most likely situation is that they awarded Grandpa the medal during the war. [must]\n→ Grandpa {{1}} during the war.", ["must have been awarded the medal"]],
      ["I'd be surprised if Derek has already arrived. [ought]\n→ Derek {{1}} yet.", ["ought not to have arrived", "oughtn't to have arrived"]],
      ["Jake, is it definite that they haven't announced the winner yet? [will]\n→ Jake, {{1}} announced yet?", ["will the winner definitely not have been"]],
      ["It's highly likely that Stephen was listening. [may]\n→ Stephen {{1}} listening.", ["may well have been"]],
      ["It's not possible that Andrew is half Spanish. [be]\n→ Andrew {{1}} half Spanish.", ["can't be", "couldn't be"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u9-i-${i + 1}`, 'u9', `Exercise I #${i + 1}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise J: Multiple choice (1–10)
  ...(
    [
      ["Even in a million years, we ______ go back in time.", ["couldn't", "can't", "won't be able to", "aren't able to"], 2],
      ["I ______ at the exam paper lying on Mr Gregson's desk, but I didn't want to risk it.", ['could look', 'can look', 'can have looked', 'could have looked'], 3],
      ["______ Eliot better tell his mum what happened?", ["Mustn't", "Oughtn't", "Shouldn't", "Hadn't"], 3],
      ["You ______ have let us know you'd changed your phone number.", ['may', 'could', 'would', 'will'], 1],
      ["______ lectures at your university?", ["Haven't students got to have attended", "Needn't students have attended", "Mustn't students to attend", "Don't students have to attend"], 3],
      ["We ______ as well try to sell this old sofa before throwing it out.", ['might', 'could', 'should', 'can'], 0],
      ["Jeremy may well not ______ about the accident yet.", ['tell', 'to tell', 'have told', 'have been told'], 3],
      ["It's essential that the documents ______ be destroyed immediately.", ['should', 'would', 'ought to', 'had better'], 0],
      ["Luckily I ______ a new pair of sunglasses as I found mine at the bottom of a bag.", ["needn't have bought", "didn't need to buy", 'needed not to buy', "hadn't to buy"], 1],
      ["I'm thinking of going on Million Euro Spender; I'd love to ______ spend a million euros in one day!", ['have to', 'must', 'can', 'be able'], 0],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u9-j-${i + 1}`, 'u9', `Exercise J #${i + 1}`, 'Modals & semi-modals review', q, 'Choose the correct answer.', opts, idx, undefined, 'medium')
  ),
];

// ============================================================================
// UNIT 10: COMMUNICATION AND THE MEDIA (VOCABULARY) — Exercises A–O
// ============================================================================

const unit10Questions: Question[] = [
  // Exercise A: Topic vocabulary: Communication (Boxes 1–6, 24 items)
  ...(
    [
      ["Box 1 (boast, contradict, exaggerate, flatter): I think Dave's {{1}} the magazine's importance. It actually has a very small readership.", "exaggerating"],
      ["Box 1: Caroline said the hotel was fantastic and then Paul immediately {{1}} her and said it wasn't actually very nice at all.", "contradicted"],
      ["Box 1: I know Suzanne's wealthy but there's no need for her to {{1}} about it to everyone all the time.", "boast"],
      ["Box 1: Adam said I could be a professional model but I think he was just {{1}} me.", "flattering"],
      ["Box 2 (allege, assert, insist, utter): The politician has continually {{1}} his innocence.", "asserted"],
      ["Box 2: As your lawyer, I {{1}} on your telling me the truth.", "insist"],
      ["Box 2: Thompson is {{1}} to have accepted a bribe from a local businesswoman.", "alleged"],
      ["Box 2: Don't {{1}} a single word until you've spoken to your lawyer.", "utter"],
      ["Box 3 (confide, confirm, convey, disclose): You know you can {{1}} in me at any time, don't you?", "confide"],
      ["Box 3: We would like to {{1}} that your application has been approved.", "confirm"],
      ["Box 3: Your password will not be {{1}} to any third party.", "disclosed"],
      ["Box 3: I can't begin to {{1}} how sorry I am for the trouble I've caused.", "convey"],
      ["Box 4 (mumble, murmur, stumble, stutter): I could hear the audience {{1}} but couldn't make out any distinct comments.", "murmuring"],
      ["Box 4: It's so embarrassing when a newsreader {{1}} over their words.", "stumbles"],
      ["Box 4: I stood there {{1}} in shock, unable to think of anything sensible to say.", "stuttering"],
      ["Box 4: Please don't {{1}} when you're talking to me. Open your mouth when you talk!", "mumble"],
      ["Box 5 (quibble, rant, rave, scribble): Linda was {{1}} about that new sitcom on ITV. She said it's hilarious.", "raving"],
      ["Box 5: Stop {{1}} on the desk!", "scribbling"],
      ["Box 5: There's no point {{1}} over the bill. It's only a few euros more than we thought it would be anyway.", "quibbling"],
      ["Box 5: When my boss gets in a bad mood, she just {{1}} at everybody.", "rants"],
      ["Box 6 (clarification, context, gist, tip): Here's a {{1}} for all budding writers out there. Never let the truth get in the way of a good story!", "tip"],
      ["Box 6: Please do contact me if you require further {{1}} on any of these issues.", "clarification"],
      ["Box 6: I understood the {{1}} of her argument, but I can't say I understood all the fine points.", "gist"],
      ["Box 6: They quoted me completely out of {{1}}. I didn't mean that at all.", "context"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u10-a-${i + 1}`, 'u10', `Exercise A #${i + 1}`, 'Topic vocabulary: Communication', 'Complete using the correct form of a word from the box.', tpl, [ans], undefined, 'easy')
  ),

  // Exercise B: Circle the correct word (1–9)
  ...(
    [
      ["Are you fed up with complicated (1) ______ in official documents...", ['jargon', 'slang'], 0],
      ["...that's impossible to fully (2) ______?", ['comprehend', 'contradict'], 0],
      ["Do you hear politicians use (3) ______ and ambiguous language...", ['vague', 'relevant'], 0],
      ["...use vague and (4) ______ language...", ['literal', 'ambiguous'], 1],
      ["...and realise you haven't got a/an (5) ______ what they really mean?", ['inkling', 'hint'], 0],
      ["Do you find doctors' handwriting (6) ______ on prescriptions?", ['colloquial', 'illegible'], 1],
      ["We (7) ______ all uses of language that confuse rather than explain.", ['declare', 'denounce'], 1],
      ["Let's be (8) ______. A lot of people in public life could do much better.", ['blunt', 'sharp'], 0],
      ["Sign our (9) ______ today and make your feelings clear.", ['placard', 'petition'], 1],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`u10-b-${i + 1}`, 'u10', `Exercise B #${i + 1}`, 'Topic vocabulary: Communication', q, 'Choose the correct word.', opts, idx, undefined, 'easy')
  ),

  // Exercise C: The media (1–10)
  ...(
    [
      ["The programme doesn't go out live. It's {{1}}.", "prerecorded"],
      ["And now let's go over to our political {{1}} who's live at Westminster.", "correspondent"],
      ["The title of a book is usually printed on the cover and on the {{1}}.", "spine"],
      ["I'd really love to be the main {{1}} hosting a national, nightly news show.", "anchor"],
      ["There's usually massive media {{1}} when a celebrity couple splits up.", "coverage"],
      ["I haven't seen the film yet but I saw the {{1}}; it looks quite interesting.", "trailer"],
      ["There's no {{1}} under this photo so I don't know who it's of.", "caption"],
      ["If you think I need to provide more detail, I'll add a short {{1}} at the bottom of the page.", "footnote"],
      ["I think they {{1}} the show live usually, don't they?", "broadcast"],
      ["Someone in the street gave me a small {{1}} about energy conservation at home.", "pamphlet"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u10-c-${i + 1}`, 'u10', `Exercise C #${i + 1}`, 'Topic vocabulary: The media', 'Write a word from the box (anchor, broadcast, caption, correspondent, coverage, footnote, pamphlet, prerecorded, spine, trailer).', tpl, [ans], undefined, 'easy')
  ),

  // Exercise D: Passage (Freelance writing, 1–10)
  makeCloze(
    'u10-d-1',
    'u10',
    'Exercise D (1–10)',
    'Topic vocabulary: The media — Freelance writing',
    'Write a word from the box (columnist, critic, ghostwriter, handbook, manifesto, novelist, reviewer, subtitles, supplement, tabloid) in the correct form.',
    `When you're a freelance writer, there are many varied opportunities open to you. You may be working on that great work of fiction and know that within a couple of years you'll be regarded as a hugely successful {{1}}, but until then there are bills to be paid. The Sunday colour {{2}} are filled with feature articles. They all have to be written, and they're often written by freelancers. Offer your services. Know two languages? Consider doing the {{3}} for foreign films and TV programmes. They're usually commissioned on a film-by-film basis. Enjoy politics? Offer to help a political party to produce its next {{4}} – for a small fee, of course. Like technology? Someone has to write the instructions or {{5}} that comes with every piece of equipment we buy. It could be you! Set yourself up as a gossip {{6}}, film {{7}} or book {{8}} for a small local newspaper. Once you've got some pieces behind you, you can move on to a bigger paper, or even a national {{9}}. And when you've made a few contacts and had a few things published, there's a fair amount of work out there for {{10}} – people who write celebrities' autobiographies for them.`,
    ['novelist', 'supplements', 'subtitles', 'manifesto', 'handbook', 'columnist', 'critic', 'reviewer', 'tabloid', 'ghostwriters'],
    undefined,
    'medium'
  ),

  // Exercise E: Phrasal verbs word box (1–8)
  ...(
    [
      ["Could you {{1}} the message to Darren when you see him, please?", ["pass on"]],
      ["I knew it was supposed to be a secret but I just {{1}} it {{2}} before I could stop myself!", ["blurted", "out"]],
      ["Rudy was really opposed to the idea at the start, but we managed to {{1}} him {{2}} in the end.", ["talk", "round"]],
      ["I've tried to explain to Sean how I feel several times, but I just can't seem to {{1}} my point of view {{2}}.", ["get", "across"]],
      ["Dave and I {{1}} the whole thing {{2}} last night and we've agreed to have separate holidays this year.", ["talked", "over"]],
      ["All of us who oppose this new road need to {{1}} against it as loudly and clearly as we can.", ["speak out"]],
      ["The Minister was {{1}} by protestors angry at the government's proposals.", ["shouted down"]],
      ["My speech is okay but I just hope I don't {{1}} as soon as I get to the podium.", ["dry up"]],
    ] as [string, string[]][]
  ).map(([tpl, blanks], i) =>
    makeCloze(`u10-e-${i + 1}`, 'u10', `Exercise E #${i + 1}`, 'Phrasal verbs (Communication)', 'Write a phrasal verb from the box (blurt out, dry up, get across, pass on, shout down, speak out, talk over, talk round) in the correct form.', tpl, blanks, undefined, 'medium')
  ),

  // Exercise F: Phrasal verbs one word (1–8)
  ...(
    [
      ["No one's supposed to know yet, so don't {{1}} on, whatever you do!", "let"],
      ["The magazine {{1}} out every Friday.", "comes"],
      ["News {{1}} around very fast in this town!", "gets"],
      ["I couldn't believe it when Jake {{1}} out with the news that he was going to move to Australia.", "came"],
      ["You'll need to {{1}} your views across extremely diplomatically otherwise some people might take offence.", "put"],
      ["We've {{1}} down our beliefs and policies very clearly in our latest manifesto.", "set"],
      ["Everyone except Meg {{1}} on immediately that I was only joking.", "caught"],
      ["I've been trying to explain the situation to Ben for weeks but I just don't seem to be able to {{1}} through to him.", "get"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u10-f-${i + 1}`, 'u10', `Exercise F #${i + 1}`, 'Phrasal verbs (Communication)', 'Write one word in each gap.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise G: Phrasal verbs with 'down' meaning defeating / being defeated (1–12)
  ...(
    [
      ["Rose **backed down** when she realised she was wrong.", true, "'back down' means to yield or give up a claim/position."],
      ["With my arthritis, it's actually quite difficult to **bend down**.", false, "'bend down' refers to physical movement."],
      ["I almost **broke down** in tears when I heard the news.", true, "'break down' means to be overcome emotionally (defeated by emotion)."],
      ["If the vote goes the wrong way, it could **bring down** the government.", true, "'bring down' means to overthrow/defeat."],
      ["The council's planning to **clamp down** on youths drinking in the streets.", true, "'clamp down' means to take strong action to suppress/stop something."],
      ["The Minister was forced to **climb down** in the face of so much evidence against his position.", true, "'climb down' means to retreat from a position."],
      ["The government's planning to **crack down** on anti-social behaviour.", true, "'crack down' means to deal strictly with and suppress."],
      ["I was in such a hurry, I just **gobbled down** my breakfast and left.", false, "'gobble down' means to eat quickly."],
      ["Both Jo and I **went down** with food poisoning on the first day of the holiday.", true, "'go down with' means to succumb to an illness."],
      ["I'll just **jot** a few notes **down** while we talk.", false, "'jot down' means to write notes quickly."],
      ["Gareth really **let** me **down** when he told Andrea what I'd told him in confidence.", false, "'let down' means to disappoint."],
      ["Dave didn't want to get married at first, but I've managed to **wear** him **down**!", true, "'wear sb down' means to gradually overcome someone's resistance."],
    ] as [string, boolean, string][]
  ).map(([stmt, ans, exp], i) =>
    makeTf(`u10-g-${i + 1}`, 'u10', `Exercise G #${i + 1}`, 'Phrasal verbs with down', `Is this phrasal verb connected to defeating or being defeated? — ${stmt}`, stmt, ans, exp, 'medium')
  ),

  // Exercise H: Phrases, patterns and collocations (1–9)
  ...(
    [
      ["Obviously it goes {{1}} saying that I don't want you to tell anyone else about this.", "without"],
      ["Reading {{1}} the lines, it seems that the government's considering tightening media regulations.", "between"],
      ["I'm afraid that book's {{1}} of print, but I'll see if we can find a second-hand copy for you somewhere.", "out"],
      ["I followed your instructions {{1}} the letter but I still couldn't get the printer to work properly.", "to"],
      ["Getting Elaine to edit your article is just asking {{1}} trouble; you know how pedantic and opinionated she is!", "for"],
      ["{{1}} answer to your question, no, I have never had any business dealings with Mr Partridge.", ["In", "in"]],
      ["Even if you've got a great idea for a novel, it's incredibly hard putting pen {{1}} paper for the first time.", "to"],
      ["Put your ideas down {{1}} paper and we'll discuss them at the next meeting.", "on"],
      ["You've had some good news, haven't you? It's written all {{1}} your face!", "over"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u10-h-${i + 1}`, 'u10', `Exercise H #${i + 1}`, 'Phrases & collocations', 'Write one word in each gap.', tpl, [ans], undefined, 'easy')
  ),

  // Exercise I: Key-word transformations (1–6)
  ...(
    [
      ["The adverts look exactly the same as the articles in this magazine. [difference]\n→ It's impossible {{1}} the adverts in this magazine.", ["to tell the difference between the articles and"]],
      ["I assume you've checked your facts carefully. [read]\n→ I {{1}} you've checked your facts carefully.", ["take it as read", "take it as read that"]],
      ["You've got to persuade the editor not to publish that story. [out]\n→ You've got to {{1}} that story.", ["talk the editor out of publishing"]],
      ["Terry and I started arguing about the situation in the Middle East. [into]\n→ I {{1}} about the situation in the Middle East.", ["got into an argument with Terry"]],
      ["I'm sure we'll be able to agree on this matter. [understanding]\n→ I'm sure we'll be able to {{1}} on this matter.", ["come to an understanding", "reach an understanding"]],
      ["I'd discuss this with Phil before making a final decision. [discussion]\n→ I'd {{1}} before making a final decision.", ["have a discussion with Phil about this"]],
    ] as [string, string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u10-i-${i + 1}`, 'u10', `Exercise I #${i + 1}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise J: One word in all three sentences (1–7)
  ...(
    [
      ["• All of your managers seem to {{1}} very highly of you.\n• There were no problems to (same word) of with the printing.\n• As an investigative journalist, I'm a bit of a crusader, so to (same word).", "speak"],
      ["• Do please spread the {{1}} about my new website.\n• I think you should have a (same word) with Sue about this.\n• I knew from the (same word) go this book would be difficult to write.", "word"],
      ["• Helen and I are barely on {{1}} terms these days.\n• Generally (same word), we liked your screenplay very much.\n• Well, (same word) as someone who's in the public eye constantly, I must say I do value my privacy.", "speaking"],
      ["• Many politicians will only speak to journalists if their comments are off the {{1}}.\n• I'd appreciate the chance to set the (same word) straight on this matter.\n• We're trying to compile a (same word) of all previous holders of the post.", "record"],
      ["• When you stop being prime minister, not many people take any {{1}} of what you think any more.\n• The library will be closed until further (same word).\n• They contacted me at very short (same word) and said I had to go to South America to report on the elections there.", "notice"],
      ["• No politician ever tells the complete truth in my {{1}}.\n• Don't break any rules – just do it by the (same word).\n• I always know what Fred's thinking – I can read him like a (same word).", "book"],
      ["• Mr Davis has so far refused to {{1}} the charges that have been levelled against him.\n• When you're self-employed, you don't have to (same word) to anyone but yourself.\n• We believe this new radio show will (same word) the needs of all those who wish to take part in current affairs discussions in the afternoon.", "answer"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u10-j-${i + 1}`, 'u10', `Exercise J #${i + 1}`, 'Gapped sentences (1 word for 3 sentences)', 'Write ONE word which can be used in all three sentences.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise K: Idioms (words in the wrong sentence, 1–12)
  ...(
    [
      ["Don't tell Irene any of your secrets. She's got a very big [grapevine]! → {{1}}", "mouth"],
      ["Keep me [clean] about any developments. → {{1}}", "posted"],
      ["Billy, stop telling [drift] about your sister. → {{1}}", "tales"],
      ["The Minister's disappearance speaks [cards] about his involvement in the corruption scandal. → {{1}}", "volumes"],
      ["I heard through the [tales] that you and Rick are thinking of splitting up. → {{1}}", "grapevine"],
      ["Get it off your [word] and tell me exactly what's wrong. → {{1}}", "chest"],
      ["You should just put your [hat] on the table and tell them you're leaving unless they give you a pay rise. → {{1}}", "cards"],
      ["Keep it under your [stick], but Julie's going to have a baby. → {{1}}", "hat"],
      ["I wasn't sure whether to tell you, but then I thought it was best to come [posted] about it myself before you found out from someone else. → {{1}}", "clean"],
      ["I give you my [mouth] that I won't tell anybody. → {{1}}", "word"],
      ["If I catch your [volumes], you're saying you're leaving me. Is that right? → {{1}}", "drift"],
      ["Eddie thought I was a football fan – he must have got completely the wrong end of the [chest]. → {{1}}", "stick"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u10-k-${i + 1}`, 'u10', `Exercise K #${i + 1}`, 'Idioms (Communication)', 'The word in brackets is in the wrong sentence. Write the correct word from the set (cards, chest, clean, drift, grapevine, hat, mouth, posted, stick, tales, volumes, word).', tpl, [ans], undefined, 'medium')
  ),

  // Exercise L: Word formation sentences (1–10)
  ...(
    [
      ["She stood there completely {{1}}, so I had no idea at all what she was thinking. (EXPRESS)", "expressionless"],
      ["Film studios spend millions of dollars on {{1}} for new movies. (PUBLIC)", "publicity"],
      ["That news conference was {{1}} boring! (SPEAK)", "unspeakably"],
      ["I'm not very keen on the {{1}} of this dictionary definition. (WORD)", "wording"],
      ["The problem with Michael is that he's just so {{1}} – he never shuts up! (TALK)", "talkative"],
      ["I don't think you should have any {{1}} marks in your PhD dissertation. (EXCLAIM)", "exclamation"],
      ["Any actor who becomes known for one role is in danger of becoming {{1}}. (TYPE)", "typecast"],
      ["Advertising is particularly effective on people who are highly {{1}}. (SUGGEST)", "suggestible"],
      ["There are so many swear words in this article that I think it's {{1}}. (PRINT)", "unprintable"],
      ["Rose was extremely {{1}} that we rewrite the introduction. (INSIST)", "insistent"],
    ] as [string, string][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u10-l-${i + 1}`, 'u10', `Exercise L #${i + 1}`, 'Word formation', 'Change the form of the word in capitals.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise M: Prefix over- (True/False, 1–20)
  ...(
    [
      ["act", true, "'overact' means to act in an exaggerated way."],
      ["book", true, "'overbook' means to accept too many bookings."],
      ["cook", true, "'overcook' means to cook for too long."],
      ["crowded", true, "'overcrowded' means filled with too many people."],
      ["do", true, "'overdo' means to do something too much."],
      ["dressed", true, "'overdressed' means dressed too formally."],
      ["excited", true, "'overexcited' means too excited."],
      ["grown", true, "'overgrown' means covered with too many untrimmed plants."],
      ["heat", true, "'overheat' means to become too hot."],
      ["priced", true, "'overpriced' means priced too high."],
      ["protective", true, "'overprotective' means overly protective."],
      ["rate", true, "'overrate' means to rate higher than deserved."],
      ["react", true, "'overreact' means to react too strongly."],
      ["read", false, "'overread' is not a standard over- word meaning 'too much' in this set."],
      ["spend", true, "'overspend' means to spend too much money."],
      ["step", true, "'overstep' (e.g. overstep the mark) means to go too far."],
      ["stretched", true, "'overstretched' means stretched beyond capacity."],
      ["surprised", false, "'oversurprised' is not a standard word."],
      ["try", false, "'overtry' is not a standard word."],
      ["weight", true, "'overweight' means weighing too much."],
    ] as [string, boolean, string][]
  ).map(([word, ans, exp], i) =>
    makeTf(`u10-m-${i + 1}`, 'u10', `Exercise M #${i + 1}`, 'Prefix over-', `Can "${word}" take the prefix over- to mean "too much"?`, `Word: ${word}`, ans, exp, 'easy')
  ),

  // Exercise N: Sentences with over- words (1–8)
  ...(
    [
      ["The rice and sauce were okay, but I thought the chicken was a little {{1}} and tough.", ["overcooked", "overdone"]],
      ["Everyone else was in jeans and T-shirts – I felt completely {{1}}.", "overdressed"],
      ["I've {{1}} this month and haven't got any money left!", "overspent"],
      ["Calm down! You're getting {{1}}!", "overexcited"],
      ["You've really {{1}} the mark this time. How could you be so thoughtless?", "overstepped"],
      ["The house is in good condition, but the garden is completely {{1}} and needs a lot of work.", "overgrown"],
      ["The doctor said I was {{1}} so she's put me on a diet.", "overweight"],
      ["It's a nice vase, but I think it's a bit {{1}}. Let's find something cheaper.", "overpriced"],
    ] as [string, string | string[]][]
  ).map(([tpl, ans], i) =>
    makeCloze(`u10-n-${i + 1}`, 'u10', `Exercise N #${i + 1}`, 'Prefix over- in context', 'Complete using words with over- from Exercise M.', tpl, [ans], undefined, 'easy')
  ),

  // Exercise O: Word formation passage (Ridiculous Rules, 1–10)
  makeCloze(
    'u10-o-1',
    'u10',
    'Exercise O (1–10)',
    'Word formation — Ridiculous Rules',
    'Use the word given in capitals to form a word that fits in each space.',
    `The {{1}} (SAY) 'never judge a book by its cover' could not be more true for Ridiculous Rules by Marjorie Allen. The cover is completely blank, whereas the book is crammed full of wonderful examples and anecdotes. Allen is an {{2}} (SPEAK) critic of much of what is taught to native and non-native speakers of English, and has issued a {{3}} (DECLARE) of war against textbooks and style books which tell lies.

Take the ridiculous and {{4}} (MEAN) rule of never ending a sentence with a preposition. The lovely – if famous – story goes, that Winston Churchill, well known for his numerous {{5}} (WRITE) as well as for being British Prime Minister during the Second World War, received a manuscript back from an ignorant {{6}} (EDIT), who had told him rather rudely that he had to {{7}} (PHRASE) a sentence which ended with a preposition. Churchill responded by making the simple yet forceful {{8}} (STATE) in the margin: 'This is an impertinence up with which I will not put.' – the {{9}} (IMPLY) being that not to end a sentence with a preposition often sounds ridiculous in English. Sadly, Allen informs us that the story is probably mere {{10}} (HEAR), and that Churchill may have actually only written 'rubbish!' in the margin.`,
    ['saying', 'outspoken', 'declaration', 'meaningless', 'writings', 'editor', 'rephrase', 'statement', 'implication', 'hearsay'],
    undefined,
    'hard'
  ),
];

// ============================================================================
// REVIEW 5: UNITS 9 AND 10 — Exercises A–E
// ============================================================================

const review5Questions: Question[] = [
  // Exercise A: Multiple-choice cloze (Wikipedia, 1–10)
  ...(
    [
      ["Before Wikipedia, it was (1) ______ as read that encyclopaedias were written by paid experts.", ['given', 'taken', 'made', 'put'], 1],
      ["In other (2) ______, before Wikipedia, the 'reader' of an encyclopaedia had no control over the content.", ['speech', 'ways', 'words', 'terms'], 2],
      ["The idea has certainly (3) ______ on and, for millions of people, Wikipedia answers a vital need.", ['got', 'put', 'taken', 'caught'], 3],
      ["...and, for millions of people, Wikipedia (4) ______ a vital need.", ['says', 'responds', 'tells', 'answers'], 3],
      ["Wikipedia's founders (5) ______ that, on the whole, the information on the site is no less accurate than more traditional encyclopaedias.", ['insist', 'assist', 'consist', 'desist'], 0],
      ["Despite this, critics have (6) ______ the site for its inaccuracies.", ['pronounced', 'renounced', 'denounced', 'announced'], 2],
      ["Articles on the site have certainly (7) ______ things which are not in fact true.", ['assented', 'assigned', 'asserted', 'associated'], 2],
      ["However, although these have received wide media (8) ______...", ['treatment', 'coverage', 'handling', 'usage'], 1],
      ["...they essentially (9) ______ the problem.", ['exaggerate', 'boast', 'flatter', 'extend'], 0],
      ["Most people have little (10) ______ how many inaccuracies there are in traditional printed encyclopaedias too.", ['gist', 'hint', 'hunch', 'inkling'], 3],
    ] as [string, string[], number][]
  ).map(([q, opts, idx], i) =>
    makeMcq(`r5-a-${i + 1}`, 'r5', `Exercise A #${i + 1}`, 'Multiple-choice cloze — Wikipedia', q, 'Wikipedia — Choose the correct answer.', opts, idx, undefined, 'medium')
  ),

  // Exercise B: Key-word transformations (11–18)
  ...(
    [
      [11, "My dad's not happy with me at all because he heard me swearing. [books]\n→ I {{1}} because he heard me swearing.", ["am not in my dad's good books", "am in my dad's bad books", "'m not in my dad's good books", "'m in my dad's bad books"]],
      [12, "There's no need for me to tell you that you'll be paid handsomely for this. [saying]\n→ It {{1}} that you'll be paid handsomely for this.", ["goes without saying"]],
      [13, "He hasn't announced anything, but my take on the situation is that the Prime Minister's going to resign soon. [lines]\n→ He hasn't announced anything, but, {{1}}, I'd say that the Prime Minister's going to resign soon.", ["reading between the lines"]],
      [14, "Tom and Barbara aren't talking to each other at the moment. [terms]\n→ Tom and Barbara aren't {{1}} at the moment.", ["on speaking terms"]],
      [15, "Persuading Adrian to lie for you was a bad thing to do. [talked]\n→ You should {{1}} for you.", ["not have talked Adrian into lying"]],
      [16, "I'm sure she discussed this with Bob first. [word]\n→ She {{1}} this first.", ["must have had a word with Bob about", "must have had a word about", "would have had a word with Bob about", "will have had a word with Bob about"]],
      [17, "I'm sure Jasmin didn't misunderstand, Carol. [stick]\n→ Jasmin can't {{1}}, Carol.", ["have got the wrong end of the stick"]],
      [18, "It's not necessary for you to promise – I know I can trust you. [word]\n→ You {{1}} – I know I can trust you.", ["don't need to give me your word", "don't have to give me your word"]],
    ] as [number, string, string[]][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r5-b-${num}`, 'r5', `Exercise B #${num}`, 'Key-word transformation', 'Complete the second sentence using 3–8 words including the word in brackets.', tpl, [ans], undefined, 'hard')
  ),

  // Exercise C: Word formation (19–26)
  ...(
    [
      [19, "Under her fine {{1}}, circulation has increased by 100,000. (EDIT)", "editorship"],
      [20, "It's pure {{1}} – there's no evidence to support these allegations at all. (HEAR)", "hearsay"],
      [21, "The factory's closure will have far-reaching {{1}} for the whole region. (IMPLY)", "implications"],
      [22, "Saying Shakespeare was 'quite a good writer' is a bit of {{1}}, don't you think? (STATE)", ["an understatement", "understatement"]],
      [23, "Greg's not a very {{1}} person, really. (TALK)", "talkative"],
      [24, "There's {{1}} rule in this office that we all go out for a drink together after work on a Friday. (WRITE)", ["an unwritten", "unwritten"]],
      [25, "In formal writing, it is unusual to make use of the {{1}} mark to express surprise. (EXCLAIM)", "exclamation"],
      [26, "You are {{1}} forbidden to use a calculator in this examination. (EXPRESS)", "expressly"],
    ] as [number, string, string | string[]][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r5-c-${num}`, 'r5', `Exercise C #${num}`, 'Word formation review', 'Change the form of the word in capitals.', tpl, [ans], undefined, 'medium')
  ),

  // Exercise D: Phrasal verbs one word (27–34)
  ...(
    [
      [27, "What day of the week does that magazine come {{1}} on?", "out"],
      [28, "Mum took some persuading, but we managed to talk her {{1}} in the end.", "round"],
      [29, "I can't give you permission now – I'll have to talk it {{1}} with your mother first.", "over"],
      [30, "I know it's a secret but you can tell me. I won't let {{1}}, I promise!", "on"],
      [31, "I stupidly blurted {{1}} in front of Rachel that it's your fortieth birthday next week.", "out"],
      [32, "I've learnt all my lines for the play now, but there's always the fear that you'll dry {{1}} when you actually get on stage.", "up"],
      [33, "It's time somebody spoke {{1}} loudly and clearly against this war.", "out"],
      [34, "The Minister was shouted {{1}} by hecklers and was unable to finish her speech.", "down"],
    ] as [number, string, string][]
  ).map(([num, tpl, ans]) =>
    makeCloze(`r5-d-${num}`, 'r5', `Exercise D #${num}`, 'Phrasal verbs review', 'Write one word in each gap.', tpl, [ans], undefined, 'easy')
  ),

  // Exercise E: Multiple choice (35–42)
  ...(
    [
      [35, "You ______ that film last week – it was only released yesterday.", ["can't have seen", "couldn't see", "mustn't have seen", "didn't need to see"], 0],
      [36, "______ we better get an expert's opinion on this before we make a decision?", ["Hadn't", "Oughtn't", "Didn't", "Shouldn't"], 0],
      [37, "I'd love ______ afford to take a month or two off.", ['I could', 'to can', 'that I will', 'to be able to'], 3],
      [38, "They're definitely not going to call now, so we might ______ go to bed.", ['and', 'too', 'as well', 'also'], 2],
      [39, "______ stand up when the teacher entered the room at your school?", ['Had you', 'Did you have to', 'Must you', 'Needed you to'], 1],
      [40, "Tamsin ______ to her graduation ceremony, but she decided not to in the end.", ['could go', 'can go', 'can have gone', 'could have gone'], 3],
      [41, "You ______ have told us you were going to be a bit late!", ['could', 'may', 'would', 'will'], 0],
      [42, "Thankfully we ______ another ticket as Jean didn't turn up.", ["needn't have got", "didn't need to get", 'needed not to get', "hadn't to get"], 1],
    ] as [number, string, string[], number][]
  ).map(([num, q, opts, idx]) =>
    makeMcq(`r5-e-${num}`, 'r5', `Exercise E #${num}`, 'Modals & semi-modals review', q, 'Choose the correct answer.', opts, idx, undefined, 'medium')
  ),
];

export const UNITS_9_10_QUESTIONS: Question[] = [
  ...unit9Questions,
  ...unit10Questions,
  ...review5Questions,
];
