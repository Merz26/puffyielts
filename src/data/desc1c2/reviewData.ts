import { DisputeCase, DurationEntry, Flashcard } from '../../types';

export const DESC1C2_SUMMARY_TABLE: DurationEntry[] = [
  {
    id: 'ref-u1-present',
    subject: 'Present Simple vs. Present Continuous',
    category: 'Grammar · Present & Past',
    duration: 'Habits, facts, headlines vs. temporary/changing actions',
    renewal: 'Always + continuous expresses annoyance ("He is always telling jokes!").',
    legalBasis: 'Unit 1 · Present Time',
    note: 'Stative verbs (know, resemble, contain, involve) rarely take continuous forms unless expressing an action.',
  },
  {
    id: 'ref-u1-perf',
    subject: 'Present Perfect Simple vs. Continuous',
    category: 'Grammar · Present & Past',
    duration: 'Completed result / quantity vs. ongoing duration / activity',
    renewal: 'Use simple with "It is the first time + present perfect" and stative verbs.',
    legalBasis: 'Unit 1 · Present Time',
    note: 'Key markers: already, yet, still, so far, recently, since, for, until now.',
  },
  {
    id: 'ref-u3-past',
    subject: 'Past Simple, Past Continuous & Past Perfect',
    category: 'Grammar · Present & Past',
    duration: 'Completed past vs. background action vs. earlier past event',
    renewal: 'Use past simple for sequences; past perfect clarifies which action came first.',
    legalBasis: 'Unit 3 · Past Time',
    note: 'Watch out for "hardly/scarcely ... when" and "no sooner ... than".',
  },
  {
    id: 'ref-u3-usedto',
    subject: 'used to / would / be & get used to',
    category: 'Grammar · Present & Past',
    duration: 'Past habits/states vs. past repeated actions vs. familiarity',
    renewal: '"would" CANNOT describe past states (use "used to" for states like live, have, be).',
    legalBasis: 'Unit 3 · Past Time',
    note: '"be/get used to" is followed by a noun or -ing form, not a bare infinitive.',
  },
  {
    id: 'ref-u5-future',
    subject: 'Will, be going to, Present Continuous & Present Simple',
    category: 'Grammar · Future & Passives',
    duration: 'Instant decisions/predictions vs. plans vs. arrangements vs. timetables',
    renewal: 'Never use "will" in future time clauses after when, as soon as, until, once.',
    legalBasis: 'Unit 5 · Future Time',
    note: 'Formal future expressions: be (just) about to, be due to, be on the point/verge of -ing.',
  },
  {
    id: 'ref-u5-futperf',
    subject: 'Future Continuous, Future Perfect & Future in the Past',
    category: 'Grammar · Future & Passives',
    duration: 'In progress at a future point vs. completed before a future point',
    renewal: 'Future in the past: was/were going to, would, was/were about to, was/were to have done.',
    legalBasis: 'Unit 5 · Future Time',
    note: 'Key markers: by the time, this time next week, by the end of the month.',
  },
  {
    id: 'ref-u7-passive',
    subject: 'Passives & Impersonal Reporting Structures',
    category: 'Grammar · Future & Passives',
    duration: 'be + past participle | It is said that... / He is said to be/have been...',
    renewal: 'Use "with" for instruments/materials, "by" for the agent performing the action.',
    legalBasis: 'Unit 7 · Passives & Causatives',
    note: 'Make + bare infinitive becomes "be made to + infinitive" in the passive.',
  },
  {
    id: 'ref-u7-causative',
    subject: 'Causative have / get something done',
    category: 'Grammar · Future & Passives',
    duration: 'Arranging a service or experiencing an unfortunate event',
    renewal: 'Also: get sb to do sth, have sb do sth, get/have sb doing sth.',
    legalBasis: 'Unit 7 · Passives & Causatives',
    note: '"We are having the living room repainted" = professional arrangement.',
  },
  {
    id: 'ref-u9-obligation',
    subject: 'Modals of Obligation, Necessity & Advice',
    category: 'Grammar · Modals',
    duration: 'must / have to / ought to / should / need to / needn\'t have done',
    renewal: '"didn\'t need to do" (unnecessary, probably not done) vs. "needn\'t have done" (done, though unnecessary).',
    legalBasis: 'Unit 9 · Modals & Semi-Modals',
    note: 'Past criticism: should/ought to have done, might/could have told me!',
  },
  {
    id: 'ref-u9-deduction',
    subject: 'Modals of Certainty & Deduction',
    category: 'Grammar · Modals',
    duration: 'must (99% sure) / can\'t (impossible) / may, might, could (possible)',
    renewal: 'Past deduction uses modal + have + past participle (e.g. "must have forgotten").',
    legalBasis: 'Unit 9 · Modals & Semi-Modals',
    note: 'Never use "mustn\'t" for negative deduction — always use "can\'t" or "couldn\'t".',
  },
  {
    id: 'ref-vocab-prefixes',
    subject: 'Key C1/C2 Prefixes: counter-, de-, over-, il-/ir-/im-',
    category: 'Vocabulary · Word Formation',
    duration: 'counter- (against) · de- (reverse/remove) · over- (excessive)',
    renewal: 'Examples: counterproductive, destabilise, decaffeinated, overstate, illegible.',
    legalBasis: 'Units 2, 6, 8 & 10',
    note: 'Check spelling shifts carefully in CAE/CPE Word Formation tasks.',
  },
  {
    id: 'ref-vocab-particles',
    subject: 'Phrasal Verb Particle Meanings (out, away, off, down)',
    category: 'Vocabulary · Phrasal Verbs',
    duration: 'out (discover) · away (continuous) · off (block/separate) · down (defeat/reduce)',
    renewal: 'Examples: find out, beaver away, cordon off, shout down, back down.',
    legalBasis: 'Units 2, 4, 6, 8 & 10',
    note: 'Recognizing particle logic helps deduce unfamiliar C2 phrasal verbs in context.',
  },
];

export const DESC1C2_CASES: DisputeCase[] = [
  {
    id: 'note-u1-stative',
    title: 'Unit 1: Stative vs. Dynamic Verbs & Present Perfect Contrast',
    parties: 'Grammar Focus · Present Time',
    category: 'Unit 1',
    summary:
      'Certain English verbs describe states (possession, perception, mental states, measurement) and do not normally occur in continuous forms. However, many have a secondary dynamic meaning where the continuous is natural.',
    conflictPoint:
      'Learners frequently confuse state uses ("This chicken doesn\'t smell fresh", "Stan looks angry") with deliberate actions ("Why are you smelling that chicken?", "I am looking for a book"). Similarly, "have" is stative for possession ("Do the Deacons have a pool?") but dynamic for activities ("We\'re having a barbecue").',
    resolution:
      'Always test whether the subject is actively performing a temporary action or simply existing in a state. For Present Perfect, use Simple for completed quantities ("I\'ve sent off 18 press releases") and Continuous for duration or visible unfinished activity ("We\'ve been waiting for two hours").',
    legalLesson:
      'Check for time markers like "so far", "this is the first time", "all day", and "for ages", and distinguish state vs. action before choosing simple or continuous.',
    keyArticles: 'Unit 1 · Exercises A–J & Review 1',
  },
  {
    id: 'note-u2-thinking',
    title: 'Unit 2: Thinking, Learning & High-Frequency C1/C2 Idioms',
    parties: 'Vocabulary Focus · Thinking & Learning',
    category: 'Unit 2',
    summary:
      'Unit 2 distinguishes nuanced verbs of cognition (ponder, deliberate, contemplate, grasp, reckon, assess, deduce, presume) and academic learning collocations (curriculum, cram, mock exams, plagiarising, self-study).',
    conflictPoint:
      'Near-synonyms fail collocation tests if swapped: you "assess suitability", "estimate cost", "deduce from evidence", and "justify spending". Nouns like dilemma, hunch, intuition, paradox, and notion each carry strict contextual fit.',
    resolution:
      'Memorize verb–noun collocations and prepositional patterns as full chunks: "be biased towards", "dubious about", "have faith in", "make up your mind", "in two minds about", "on the tip of my tongue".',
    legalLesson:
      'In C1/C2 multiple-choice cloze and key-word transformations, precision of register and dependent prepositions determines the right answer.',
    keyArticles: 'Unit 2 · Exercises A–O & Review 1',
  },
  {
    id: 'note-u3-past',
    title: 'Unit 3: Past Perfect, Narrative Tenses & "Used to" vs. "Would"',
    parties: 'Grammar Focus · Past Time',
    category: 'Unit 3',
    summary:
      'Narrative accuracy at C1/C2 depends on anchoring past events clearly with Past Simple, setting scenes with Past Continuous, and stepping further back with Past Perfect Simple/Continuous.',
    conflictPoint:
      'Overusing Past Perfect when sequence is already clear ("After I had arrived, I went...") vs. omitting it when order is reversed. Also misusing "would" with stative verbs ("*I would live in Paris" is wrong; use "used to live").',
    resolution:
      'Reserve "would" for repeated past actions once the past time frame is established. Use "be/get used to + -ing/noun" exclusively for being or becoming accustomed to something.',
    legalLesson:
      'Check whether the verb expresses a past state or repeated action, and watch for "by the time", "before", and "for hours when..." triggers.',
    keyArticles: 'Unit 3 · Exercises A–J & Review 2',
  },
  {
    id: 'note-u4-change',
    title: 'Unit 4: Change, Technology & Word Formation Traps',
    parties: 'Vocabulary Focus · Change & Technology',
    category: 'Unit 4',
    summary:
      'Covers transformation vocabulary (adapt, adjust, alter, amend, convert, deteriorate, endure, maintain, sustain) alongside technology terms and idioms ("a leopard never changes its spots", "break the mould", "turn over a new leaf").',
    conflictPoint:
      'Confusing closely related verbs: you "amend" a law/document, "adjust" a mirror/settings, "convert" currency or a loft into a bedroom, and "adapt" to new environments.',
    resolution:
      'Pair each change verb with its typical object, and drill multi-step word formation families (e.g., evolve -> evolution -> evolutionary; maintain -> maintenance; endure -> endurance).',
    legalLesson:
      'In CAE/CPE Use of English, always check whether the gap needs a negative prefix, plural noun, or adverb form.',
    keyArticles: 'Unit 4 · Exercises A–N & Review 2',
  },
  {
    id: 'note-u5-future',
    title: 'Unit 5: Future Forms, Time Clauses & Future in the Past',
    parties: 'Grammar Focus · Future Time',
    category: 'Unit 5',
    summary:
      'Explores fine distinctions among future forms, formal expressions (be to, be due to, be on the verge of), Future Continuous/Perfect, and looking forward from a past viewpoint.',
    conflictPoint:
      'Using "will" after time conjunctions ("*as soon as I will arrive") and confusing Future Continuous ("will be doing" = in progress) with Future Perfect ("will have done" = already finished by then).',
    resolution:
      'Use Present Simple or Present Perfect in future time clauses ("once you\'ve finished"). Use "was/were going to" or "was/were about to" for unfulfilled past intentions.',
    legalLesson:
      'Always locate the reference time point ("by Friday" -> Future Perfect; "at 8 pm tomorrow" -> Future Continuous).',
    keyArticles: 'Unit 5 · Exercises A–K & Review 3',
  },
  {
    id: 'note-u7-passives',
    title: 'Unit 7: Impersonal Passives, Prepositions & Causatives',
    parties: 'Grammar Focus · Passives & Causatives',
    category: 'Unit 7',
    summary:
      'Advanced passive structures let writers maintain formal objectivity through impersonal reporting ("is believed to have been...") and causative constructions ("have/get sth done").',
    conflictPoint:
      'Dropping the preposition in phrasal/prepositional passives ("The issue was dealt with"), forgetting "to" after passive "make" ("was made to apologise"), or confusing "have sb do" with "get sb to do".',
    resolution:
      'Match the infinitive tense in impersonal passives to the timeline: "to be" (present state), "to be doing" (in progress), "to have done" (past completed), "to have been doing" (past continuous).',
    legalLesson:
      'In Key-Word Transformations, watch the passive auxiliary tense carefully—never drop "been" or "being".',
    keyArticles: 'Unit 7 · Exercises A–J & Review 4',
  },
  {
    id: 'note-u9-modals',
    title: 'Unit 9: Modals of Deduction, Past Criticism & Necessity',
    parties: 'Grammar Focus · Modals & Semi-Modals',
    category: 'Unit 9',
    summary:
      'Covers subtle modal distinctions for ability (could vs. was able to / managed to), necessity (needn\'t have vs. didn\'t need to), advice/criticism, and certainty.',
    conflictPoint:
      'Using "could" for a single successful past achievement ("*I could escape" -> must be "was able to / managed to escape"), and mixing up "didn\'t need to" with "needn\'t have + V3".',
    resolution:
      'Use "could" for general past ability or with perception verbs (see, hear, smell), and "was able to / managed to" for a specific one-off success. Use "can\'t have + V3" for impossible past deductions.',
    legalLesson:
      'Distinguish present modal meaning from past modal form (modal + have + past participle) in every Review 5 transformation.',
    keyArticles: 'Unit 9 · Exercises A–J & Review 5',
  },
];

export const DESC1C2_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-desc-1',
    chapterId: 'u2',
    term: 'plausible',
    definition: 'Seeming reasonable, likely to be true, or believable.',
    legalBasis: 'Unit 2 · Thinking & Learning',
    practicalExample: 'The only plausible explanation I can think of is that Jenna got the dates wrong.',
  },
  {
    id: 'fc-desc-2',
    chapterId: 'u2',
    term: 'baffle',
    definition: 'To confuse someone completely so that they cannot understand or explain something.',
    legalBasis: 'Unit 2 · Thinking & Learning',
    practicalExample: 'Please don\'t baffle me with loads of technical terminology. Use plain English!',
  },
  {
    id: 'fc-desc-3',
    chapterId: 'u2',
    term: 'ponder',
    definition: 'To think about something carefully and thoroughly, especially before making a decision.',
    legalBasis: 'Unit 2 · Thinking & Learning',
    practicalExample: 'If you\'ve ever pondered the question "Why does the universe exist?", this book is for you.',
  },
  {
    id: 'fc-desc-4',
    chapterId: 'u2',
    term: 'hunch',
    definition: 'An intuitive feeling or guess based on instinct rather than hard evidence.',
    legalBasis: 'Unit 2 · Thinking & Learning',
    practicalExample: 'I\'ve got a hunch that someone in this office is going to get promoted soon.',
  },
  {
    id: 'fc-desc-5',
    chapterId: 'u2',
    term: 'plagiarise',
    definition: 'To copy another person\'s ideas, words, or work and pretend they are your own.',
    legalBasis: 'Unit 2 · Learning',
    practicalExample: 'Students must learn the difference between plagiarising someone else\'s work and citing it properly.',
  },
  {
    id: 'fc-desc-6',
    chapterId: 'u2',
    term: 'put two and two together',
    definition: 'Idiom: To guess the truth from what you see or hear without being told directly.',
    legalBasis: 'Unit 2 · Idioms',
    practicalExample: 'When she saw his suitcase by the door, she put two and two together.',
  },
  {
    id: 'fc-desc-7',
    chapterId: 'u4',
    term: 'deteriorate',
    definition: 'To become progressively worse in quality, condition, or standard.',
    legalBasis: 'Unit 4 · Change & Technology',
    practicalExample: 'Relations between the two neighbours began to deteriorate rapidly.',
  },
  {
    id: 'fc-desc-8',
    chapterId: 'u4',
    term: 'amend',
    definition: 'To make minor changes to a text, law, or document in order to improve or correct it.',
    legalBasis: 'Unit 4 · Change & Technology',
    practicalExample: 'Parliament voted to amend the legislation before it took effect.',
  },
  {
    id: 'fc-desc-9',
    chapterId: 'u4',
    term: 'break the mould',
    definition: 'Idiom: To do something in a completely new and different way from traditional patterns.',
    legalBasis: 'Unit 4 · Idioms',
    practicalExample: 'Her innovative teaching style really broke the mould at the academy.',
  },
  {
    id: 'fc-desc-10',
    chapterId: 'u4',
    term: 'turn over a new leaf',
    definition: 'Idiom: To start behaving in a better or more responsible way.',
    legalBasis: 'Unit 4 · Idioms',
    practicalExample: 'After failing his mocks, he promised to turn over a new leaf and study daily.',
  },
  {
    id: 'fc-desc-11',
    chapterId: 'u6',
    term: 'beaver away (at)',
    definition: 'Phrasal verb: To work very hard and continuously at something for a long time.',
    legalBasis: 'Unit 6 · Phrasal Verbs',
    practicalExample: 'Mary was beavering away at her desk when I last popped in to see her.',
  },
  {
    id: 'fc-desc-12',
    chapterId: 'u6',
    term: 'while away',
    definition: 'Phrasal verb: To spend time in a relaxed, pleasant way while waiting or resting.',
    legalBasis: 'Unit 6 · Phrasal Verbs',
    practicalExample: 'We whiled away the afternoon reading magazines at the airport lounge.',
  },
  {
    id: 'fc-desc-13',
    chapterId: 'u6',
    term: 'counterproductive',
    definition: 'Having the opposite of the desired effect; making a situation worse instead of better.',
    legalBasis: 'Unit 6 · Word Formation (counter-)',
    practicalExample: 'Working 14 hours straight without breaks is often counterproductive.',
  },
  {
    id: 'fc-desc-14',
    chapterId: 'u6',
    term: 'in the nick of time',
    definition: 'Idiom: Just in time before something bad happens or a deadline passes.',
    legalBasis: 'Unit 6 · Idioms',
    practicalExample: 'We reached the departure gate in the nick of time.',
  },
  {
    id: 'fc-desc-15',
    chapterId: 'u8',
    term: 'cordon off',
    definition: 'Phrasal verb: To surround an area with barriers or police to prevent people from entering.',
    legalBasis: 'Unit 8 · Movement & Transport',
    practicalExample: 'Police cordoned off the entire street while investigators examined the scene.',
  },
  {
    id: 'fc-desc-16',
    chapterId: 'u8',
    term: 'fumble',
    definition: 'To move your hands clumsily while trying to find, hold, or pick up something.',
    legalBasis: 'Unit 8 · Movement',
    practicalExample: 'Grace fumbled in her bag for her car keys and finally found them.',
  },
  {
    id: 'fc-desc-17',
    chapterId: 'u8',
    term: 'destabilise',
    definition: 'To upset the stability of a system, government, or region.',
    legalBasis: 'Unit 8 · Word Formation (de-)',
    practicalExample: 'Sudden currency swings can destabilise emerging markets.',
  },
  {
    id: 'fc-desc-18',
    chapterId: 'u8',
    term: 'off the beaten track',
    definition: 'Idiom: In a quiet, remote place far from popular tourist routes.',
    legalBasis: 'Unit 8 · Idioms',
    practicalExample: 'We prefer staying in small villages well off the beaten track.',
  },
  {
    id: 'fc-desc-19',
    chapterId: 'u10',
    term: 'back down',
    definition: 'Phrasal verb: To stop insisting on a claim or demand and admit you were wrong or defeated.',
    legalBasis: 'Unit 10 · Phrasal Verbs',
    practicalExample: 'Rose backed down when she realised she was wrong.',
  },
  {
    id: 'fc-desc-20',
    chapterId: 'u10',
    term: 'overstate',
    definition: 'To describe or explain something as being more important or serious than it really is.',
    legalBasis: 'Unit 10 · Word Formation (over-)',
    practicalExample: 'It is impossible to overstate the impact of digital media on journalism.',
  },
  {
    id: 'fc-desc-21',
    chapterId: 'u10',
    term: 'word of mouth',
    definition: 'Collocation/Idiom: Spoken communication from person to person rather than formal advertising.',
    legalBasis: 'Unit 10 · Communication & Media',
    practicalExample: 'Most of the café\'s customers heard about it purely by word of mouth.',
  },
  {
    id: 'fc-desc-22',
    chapterId: 'u10',
    term: 'read between the lines',
    definition: 'Idiom: To understand the hidden or implied meaning behind what someone says or writes.',
    legalBasis: 'Unit 10 · Idioms',
    practicalExample: 'Reading between the lines of his email, I think he\'s planning to resign.',
  },
];
