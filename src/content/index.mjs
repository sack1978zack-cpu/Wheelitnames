// Site content. Everything here is written in British English by a human,
// then rendered to static HTML by scripts/prerender.mjs.

export const site = {
  siteUrl: 'https://wheelitnames.co.uk',
  name: 'Wheel It Names',
  author: 'John Orchard',
  adsenseClient: '',
  adSlots: { inArticle1: '', inArticle2: '', sidebar: '' },
  contactEmail: 'hello@wheelitnames.co.uk',
};

const UPDATED = '28 Nov 2026';
const UPDATED_ISO = '2026-11-28';
const PUBLISHED_ISO = '2026-11-12';

export const faq = [
  {
    q: 'Is Wheel It Names really free?',
    a: 'Yes. Every feature is free, there is no account to create and nothing to unlock. The site shows a small number of display adverts on guide pages and asks for donations, and neither ever appears inside the app.',
  },
  {
    q: 'Where does my data go?',
    a: 'Nowhere. Names, notes and photos are held in the browser on your own device. There is no server database and no account. If you clear your browser storage, they go too, which is why the app offers a backup export.',
  },
  {
    q: 'Does it work without a signal?',
    a: 'Yes. Once you have opened the app it works offline, and you can install it to your home screen so it behaves like any other app.',
  },
  {
    q: 'Can I use it on my phone and my laptop?',
    a: 'You can, but the two copies are separate. Export a backup from one and import it on the other whenever you want to move your notes across.',
  },
  {
    q: 'Do I have to make an account?',
    a: 'No. There is no sign-up, no email address and no password anywhere in Wheel It Names.',
  },
  {
    q: 'Will it remind me to practise?',
    a: 'No notifications and no pressure. When you open Practise, it shows the names that are due. If nothing is due, it says so and leaves you alone.',
  },
  {
    q: 'How many people can I store?',
    a: 'There is no built-in limit. The wheel stays smooth with hundreds of people because only the cards nearest the front are drawn.',
  },
  {
    q: 'What happens if I change phones?',
    a: 'Export a backup file first, then import it on the new phone. The import adds people by their unique id, so nothing is duplicated and older records never overwrite newer ones.',
  },
];

export const guides = [
  {
    slug: 'how-to-remember-names',
    order: 1,
    title: 'How to remember names: twelve techniques that actually work',
    metaTitle: 'How to remember names: twelve techniques',
    description: 'Twelve practical ways to hold on to a name after an introduction, from saying it back to building a small memory palace.',
    standfirst: 'Most name advice is one idea repeated. These twelve techniques are different from each other, and they work together.',
    image: '/brand/guide-01.avif',
    imageAlt: 'A single glowing glass name card resting on a small stand',
    minutes: 8,
    tryIt: 'Add the last person you met as a card, with one detail that will bring them back.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Morris, P. E. et al. "Names and faces: a review." British Journal of Psychology. Cohen, G. and Burke, D. M. "Memory for proper names: a review." Memory, 1993.',
    related: ['what-to-say-when-you-forget-a-name', 'why-we-forget-names'],
    sections: [
      {
        id: 'say-it-back',
        heading: 'Say the name back once, out loud',
        paragraphs: [
          'The single highest-value habit is also the simplest. When someone says their name, use it in your next sentence. "Nice to meet you, Sarah." You are not performing; you are giving your ears a second chance at the sound. Speech and hearing use different routes into memory from reading, and hearing your own voice say a name adds a small but useful trace.',
          'One repetition is enough. Say it twice and you sound like a salesperson. Say it once, naturally, and move on with the conversation.',
        ],
      },
      {
        id: 'link-the-name',
        heading: 'Attach the name to something you can picture',
        paragraphs: [
          'Names are abstract. Faces, places and objects are not. The trick is to convert one into the other. If you meet a man called Mark, picture a marker pen behind his ear. If you meet a woman called Holly, picture a holly leaf on her lapel. The image does not need to be clever or flattering, and nobody else ever sees it.',
          'This is the mnemonic technique most memory champions use, and it works because visual memory is stubborn in a way that verbal memory is not. It takes about two seconds, which is roughly the time you have before the conversation moves on.',
        ],
      },
      {
        id: 'one-detail',
        heading: 'Note one detail, not ten',
        paragraphs: [
          'People try to remember too much at once and end up with nothing. Choose one detail that belongs to that person and only that person: the dog called Biscuit, the broken wrist, the fact that they run the Thursday quiz. One distinctive hook beats five generic facts.',
          'Write it down within the hour if you can. The gap between meeting someone and writing something down is where most names are lost.',
        ],
      },
      {
        id: 'repeat-in-conversation',
        heading: 'Use the name again before you part',
        paragraphs: [
          'A second natural use, near the end of the conversation, does two things. It gives you another repetition spaced a few minutes apart, which is more valuable than two repetitions back to back, and it lets the other person correct you if you have it wrong.',
          'If you are not sure, ask. "Sorry, was it Sarah with an h?" is a perfectly ordinary sentence and costs nothing.',
        ],
      },
      {
        id: 'write-it-down',
        heading: 'Write it down before you do anything else',
        paragraphs: [
          'The most reliable memory aid is not in your head. It is a note you made while the meeting was still fresh. Most people mean to do this and then open their email instead. The fix is to remove the decision: have one place where every new name goes, and put it there before you check your phone for anything else.',
          'A five-second note beats a perfect memory technique you did not use.',
        ],
      },
      {
        id: 'place-and-context',
        heading: 'Record where you met them',
        paragraphs: [
          'Context is a retrieval cue. Knowing that someone was at the school gate on a Tuesday is often more useful than knowing their job, because the school gate is where you will next see them. When you later think "who was that person at the gate?", the place does the work for you.',
          'This is the reason Wheel It Names asks for a place on every card. It is not admin; it is the hook you will pull on later.',
        ],
      },
      {
        id: 'groups',
        heading: 'Sort people into loose groups',
        paragraphs: [
          'The human brain likes categories. If you can file a new person under "neighbours" or "the running club", you have given yourself a shelf to search when the name goes missing. You do not need an elaborate system; five or six groups is plenty.',
          'Groups also help you notice gaps. If you have met eleven people at the school and only noted two, that is a useful signal.',
        ],
      },
      {
        id: 'first-letters',
        heading: 'Chain the first letters',
        paragraphs: [
          'When you meet several people at once, take the first letter of each name and make a short, silly word or phrase from them. Three new colleagues called Dan, Anita and Rob become "rad". It is not elegant, but it survives the walk back to your desk.',
          'This works best for small batches. For more than five people, write them down instead.',
        ],
      },
      {
        id: 'memory-palace',
        heading: 'Use a small memory palace',
        paragraphs: [
          'A memory palace places each name in a memorable spot along a route you know well, such as the walk from your front door to the kitchen. The absurdity of seeing a new colleague sitting on your kettle is exactly what makes it stick.',
          'The technique has a long research history and a short learning curve. A separate guide walks through it properly, because it deserves more than a paragraph.',
        ],
      },
      {
        id: 'spaced-practice',
        heading: 'Practise at the right intervals',
        paragraphs: [
          'Reviewing a name once is better than not reviewing it. Reviewing it at increasing intervals is much better than reviewing it ten times in one sitting. This is the finding behind most modern study apps, and it applies to names as well as vocabulary.',
          'Wheel It Names practises names after one day, then three, then seven, then lets them rest. It is deliberately low-effort. Two minutes in a queue is enough.',
        ],
      },
      {
        id: 'ask-again',
        heading: 'Ask again without embarrassment',
        paragraphs: [
          'Nobody remembers every name on first hearing, and admitting it costs far less than you think. "I am sorry, I have completely lost your name" is a normal, human sentence. Most people are relieved that you asked rather than avoided them.',
          'What damages relationships is not forgetting; it is pretending you did not forget and then avoiding the person for three months.',
        ],
      },
      {
        id: 'be-realistic',
        heading: 'Expect to forget some, and plan for it',
        paragraphs: [
          'Even people who are good with names forget them. The difference is that they have a way back. A written card, a place, a detail and a five-second note is a robust system. A perfect memory is not.',
          'Set up the system once, use it for a fortnight, and you will notice the change when someone walks up to you in a supermarket and you already know their name.',
        ],
      },
    ],
  },
  {
    slug: 'what-to-say-when-you-forget-a-name',
    order: 2,
    title: 'What to say when you have forgotten someone\'s name',
    metaTitle: 'What to say when you forget a name',
    description: 'Plain, kind sentences to use when a name goes missing, plus how to get it back without making the moment awkward.',
    standfirst: 'Forgetting a name is normal. What matters is what you do in the next four seconds.',
    image: '/brand/guide-02.avif',
    imageAlt: 'Two translucent glass speech shapes facing one another',
    minutes: 7,
    tryIt: 'Search for the person by the place you met them, even if the name has gone.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Cohen, G. "Memory for proper names." In The Oxford Handbook of Memory.',
    related: ['how-to-remember-names', 'how-to-ask-someone-to-repeat-their-name'],
    sections: [
      {
        id: 'acknowledge',
        heading: 'Name it before they do',
        paragraphs: [
          'The most comfortable way through the moment is honesty, delivered early. "I know your face and I have completely lost your name; remind me?" The sentence works because it separates two things people often confuse: recognising someone and knowing their name. You have admitted the gap without pretending you do not know them at all.',
          'People respond well to this because it is not a rejection. It says the relationship matters enough to get it right.',
        ],
      },
      {
        id: 'short-sentences',
        heading: 'Four sentences that work',
        paragraphs: [
          'Use these as they are, or adapt them. Short is better than clever. "Remind me of your name, I am having a blank." "I am so sorry, your name has gone completely." "We met at the quiz, did we not? I am terrible with names." "Help me out; what was your name again?"',
          'Notice that none of them apologise more than once. Over-apologising turns a small moment into a scene and makes the other person do the reassuring.',
        ],
      },
      {
        id: 'what-not-to-do',
        heading: 'What not to do',
        paragraphs: [
          'Do not guess wildly. "It is Dave, is it not?" is fine if you are nearly sure; it is not fine as a fishing expedition. Do not describe the person back to themselves in an attempt to jog your own memory, and do not say "I never forget a face" before forgetting their name.',
          'The worst option is avoidance. Pretending not to see someone in a shop to avoid the name gap costs far more socially than the gap itself.',
        ],
      },
      {
        id: 'get-it-back',
        heading: 'Getting the name back later',
        paragraphs: [
          'Once the moment has passed, there are several gentle routes back. Ask the person who introduced you. Check a meeting list, a seating plan or a group chat. Look at the place you met and the date, and let the context do the work.',
          'This is where a written card earns its keep. If you noted a name, a place and one detail the first time, you can search for "quiz" or "Thursday" and find them in seconds rather than hoping for a lucky memory.',
        ],
      },
      {
        id: 'turn-it-around',
        heading: 'Turn the moment into a small kindness',
        paragraphs: [
          'When someone forgets your name and admits it, the kind response is to give it freely and move straight on. "Sarah, and you are Tom from the gate, hello." No teasing, no "I am not surprised, I am forgettable".',
          'The person who forgot will remember your generosity longer than they remember their own embarrassment. It is one of the cheapest bits of goodwill available in ordinary life.',
        ],
      },
      {
        id: 'after-the-moment',
        heading: 'What to do afterwards',
        paragraphs: [
          'As soon as you are alone, note the name properly. Add the detail you now have, the place, and anything that will help next time. The embarrassment you feel right now is useful energy: spend it on the note.',
          'Next time you meet, use the name early in the conversation. That single act closes the loop and makes the earlier gap irrelevant.',
        ],
      },
    ],
  },
  {
    slug: 'why-we-forget-names',
    order: 3,
    title: 'Why we forget names, explained plainly',
    metaTitle: 'Why we forget names, explained plainly',
    description: 'The psychology of name forgetting, in ordinary language: attention, retrieval, and why names are harder than faces.',
    standfirst: 'You are not bad at names. Names are simply harder to store than faces, and there is a reason for it.',
    image: '/brand/guide-03.avif',
    imageAlt: 'A glass knot with light caught inside its loops',
    minutes: 7,
    tryIt: 'Notice what you remember about the last person you met: their face, their place, their name?',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Burke, D. M. and Shafto, M. A. "Language and aging." In The Handbook of Aging and Cognition. McWeeny, K. H. et al. "Putting names to faces." British Journal of Psychology, 1987.',
    related: ['how-to-remember-names', 'using-spaced-repetition-to-learn-names'],
    sections: [
      {
        id: 'names-are-arbitrary',
        heading: 'Names carry no information',
        paragraphs: [
          'A face tells you a great deal: age, expression, familiarity, maybe where you last saw it. A name tells you nothing. It is an arbitrary label attached to a person, which means the brain has no natural hook for it. Studies of naming find that people are consistently slower and more error-prone with proper names than with ordinary words.',
          'That is not a character flaw. It is a feature of how labels work.',
        ],
      },
      {
        id: 'attention',
        heading: 'You were not listening yet',
        paragraphs: [
          'Most "forgotten" names were never stored in the first place. Introductions happen at the worst possible moment: you are also thinking about your own name, your handshake, where to stand and whether you have met before. Attention is divided exactly when it needs to be sharp.',
          'If the name never made it into memory, no amount of searching will find it. The fix is to give the name one deliberate moment of attention, then write it down.',
        ],
      },
      {
        id: 'retrieval',
        heading: 'The name is there; the door is stuck',
        paragraphs: [
          'Sometimes the name is stored and simply will not come out. This is a retrieval failure, and it feels physically familiar: the tip-of-the-tongue state. You know the first letter, you know it is not the obvious alternative, and the harder you push the further it goes.',
          'Retrieval failures respond to context, not effort. Going back to the room, the conversation or the place often opens the door. So does giving up for ten minutes and doing something else.',
        ],
      },
      {
        id: 'interference',
        heading: 'Other names get in the way',
        paragraphs: [
          'If you have met four Sarahs this year, each new one has to compete with the others. Memory researchers call this interference, and it is one reason common names feel harder than unusual ones.',
          'A distinctive detail is the antidote. "Sarah from the swimming club, the one with the greyhound" gives the new name something the other Sarahs do not have.',
        ],
      },
      {
        id: 'context-decay',
        heading: 'Without context, the trace fades',
        paragraphs: [
          'A name learned in a specific place is tied to that place. Move away from it and the memory has less to hold on to. This is why people are often fine with names at work and hopeless at parties.',
          'Writing down the place alongside the name gives the memory a second anchor. It is a small thing that changes how often the name comes back when you need it.',
        ],
      },
      {
        id: 'what-helps',
        heading: 'What actually helps',
        paragraphs: [
          'Three things help, and they are unglamorous: pay attention for two seconds at the moment of introduction, attach the name to something concrete, and review it later at spaced intervals.',
          'Everything else, from memory palaces to mnemonics, is a variation on those three. The good news is that a small system beats a strong memory, and a small system is something anyone can build.',
        ],
      },
    ],
  },
  {
    slug: 'remembering-names-at-a-networking-event',
    order: 4,
    title: 'How to remember names at a networking event',
    metaTitle: 'Remembering names at a networking event',
    description: 'A practical routine for rooms full of new names: arrive prepared, note in the gaps, and leave with a usable list.',
    standfirst: 'Networking is the hardest possible test of name memory. A simple routine makes it manageable.',
    image: '/brand/guide-04.avif',
    imageAlt: 'A translucent glass key resting on a glass ledge',
    minutes: 8,
    tryIt: 'Before the next event, create the place name as a group so everyone you meet that evening is filed together.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Cohen, G. and Burke, D. M. "Memory for proper names: a review." Memory, 1993.',
    related: ['how-to-remember-names', 'remembering-names-at-weddings'],
    sections: [
      {
        id: 'before',
        heading: 'Before you go in',
        paragraphs: [
          'Two minutes of preparation changes the evening. Look at the attendee list if there is one and read three names aloud. Decide where your notes will go, so you are not improvising at the door. If the app is on your phone, add the event as a place now.',
          'Set yourself a realistic target. Six good notes beat twenty half-memories. Nobody expects you to remember a whole room.',
        ],
      },
      {
        id: 'first-minute',
        heading: 'The first minute of a conversation',
        paragraphs: [
          'When names are exchanged, say each one back once, clearly. If there are three of you, repeat all three in order: "So that is Dan, Anita and Rob." It sounds slightly formal for a second, then it sounds like good manners.',
          'If you catch only part of a name, ask immediately. It is much easier at the start than five minutes in.',
        ],
      },
      {
        id: 'gaps',
        heading: 'Use the gaps',
        paragraphs: [
          'Events have natural pauses: the walk to the bar, the queue for the cloakroom, the moment between talks. Those thirty seconds are when names are saved or lost. One line per person, with the detail that will bring them back, is all it takes.',
          'Do not wait until the train home. By then you will have four faces and two names and no way to match them.',
        ],
      },
      {
        id: 'groups',
        heading: 'Group by conversation, not by job title',
        paragraphs: [
          'It helps to sort people by where you actually spoke to them: the queue, the table by the window, the group discussing the talk. Those are the cues your memory will use later, not job titles.',
          'A card that says "stood by the coffee, runs a bookshop in Leeds" will bring the person back faster than "marketing manager".',
        ],
      },
      {
        id: 'after',
        heading: 'The ten minutes afterwards',
        paragraphs: [
          'On the way out, or in the first ten minutes at home, fill in the gaps. Add the pronunciation for any name you found difficult while you still remember how it sounded. Add the follow-up you promised, if there is one.',
          'Then leave it. Reviewing carefully once is better than reviewing badly three times.',
        ],
      },
      {
        id: 'follow-up',
        heading: 'When you follow up',
        paragraphs: [
          'If you send a message the next day, use the name. "Hello Anita, we met by the coffee at the Leeds event." It confirms you paid attention, and it gives both of you another repetition.',
          'If you cannot remember which of two people said what, say so lightly in the message rather than risking the wrong attribution. People forgive a muddle; they notice a bluff.',
        ],
      },
    ],
  },
  {
    slug: 'starting-a-new-job-learning-names',
    order: 5,
    title: 'Starting a new job: learning everyone\'s names in the first week',
    metaTitle: 'Starting a new job: learning names fast',
    description: 'A week-by-week plan for learning colleagues\' names when you start a new job, without turning it into a project.',
    standfirst: 'A new job is a flood of names at the worst possible time. Here is how to hold on to them.',
    image: '/brand/guide-05.avif',
    imageAlt: 'A glowing glass speech bubble floating above a glass step',
    minutes: 8,
    tryIt: 'Use the group Work, and add one detail per colleague: the desk, the dog, the tea order.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: McWeeny, K. H. et al. "Putting names to faces." British Journal of Psychology, 1987.',
    related: ['for-teachers-learning-thirty-names', 'how-to-remember-names'],
    sections: [
      {
        id: 'first-day',
        heading: 'Day one: lower the target',
        paragraphs: [
          'On your first day you will meet more people than you can store, and you will be tired and self-conscious. Aim to remember only the people you will speak to again tomorrow. For everyone else, collect the name and one detail and let the app do the rest.',
          'Keep a list before you leave the building. Ten cards on day one is a strong result.',
        ],
      },
      {
        id: 'seating',
        heading: 'Use the room as your map',
        paragraphs: [
          'Offices are spatial. Note where each person sits, or which team channel they use, and you have a retrieval cue that will work every time you walk past their desk.',
          '"Dan, second desk by the window, walks a greyhound at lunch" is worth more than three paragraphs of notes.',
        ],
      },
      {
        id: 'week-one',
        heading: 'Days two to five: fill the gaps',
        paragraphs: [
          'Each morning, look at yesterday\'s cards for two minutes. Then, during the day, add anyone you spoke to but did not note. By Friday you will have most of your immediate team and a fair picture of everyone else.',
          'Ask for the spelling of unusual names while you are still new. Nobody minds in week one, and in week six it feels odd to ask.',
        ],
      },
      {
        id: 'pronunciation',
        heading: 'Write down how names sound',
        paragraphs: [
          'A name you can say but not spell is fine; a name you can spell but say wrongly is a problem. Note the sound in your own notation, exactly as you would for a foreign word. "Nye-AH-vuh" is enough.',
          'If you are unsure, say it once and ask. "Have I got that right?" is a question that reads as care, not ignorance.',
        ],
      },
      {
        id: 'groups',
        heading: 'Sort by team, floor or project',
        paragraphs: [
          'Group people by team, floor or project. That mirrors how you will actually need to recall them: "who was on the finance floor?" or "who ran the induction session?"',
          'When teams change, update the group rather than creating a second card. The notes and photos stay with the person.',
        ],
      },
      {
        id: 'month-one',
        heading: 'After the first month',
        paragraphs: [
          'By weeks three and four the names you use every day will be secure; the once-a-week names will start to fade. Practise those specifically, or they will be gone by the summer.',
          'It is also worth exporting a backup. Your phone will be in a bag, on a table and, at some point, in a toilet. A backup file costs ten seconds.',
        ],
      },
    ],
  },
  {
    slug: 'for-teachers-learning-thirty-names',
    order: 6,
    title: 'For teachers: learning thirty names in a week',
    metaTitle: 'For teachers: 30 names in a week',
    description: 'A calm, practical method for learning a new class list quickly, including seating plans, pronunciation and short reviews.',
    standfirst: 'Thirty new names in a week sounds impossible until you break it into two minutes at a time.',
    image: '/brand/guide-06.avif',
    imageAlt: 'A translucent glass clock with a glowing rim',
    minutes: 9,
    tryIt: 'Add each pupil with their seat position as the detail, then practise in short rounds before the lesson.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Karpicke, J. D. and Roediger, H. L. "The critical importance of retrieval for learning." Science, 2008.',
    related: ['using-spaced-repetition-to-learn-names', 'starting-a-new-job-learning-names'],
    sections: [
      {
        id: 'seating-plan',
        heading: 'Start with the seating plan',
        paragraphs: [
          'A seating plan is the single most powerful tool available. Each pupil occupies a fixed spot, which gives every name a visual anchor you will walk past every lesson. Learn the room first, then the faces in it.',
          'Take five minutes before the first lesson to walk the room with the plan. Say each name aloud as you touch the chair. It feels ridiculous and it works.',
        ],
      },
      {
        id: 'batches',
        heading: 'Learn in batches of six',
        paragraphs: [
          'Do not try to learn thirty at once. Learn six, check them, then add the next six. The earlier groups keep coming back into the review, so nothing is left behind.',
          'Six is a small enough number to hold in your head during a corridor walk, and large enough to make progress.',
        ],
      },
      {
        id: 'say-it',
        heading: 'Say the name in the register',
        paragraphs: [
          'The register is a free daily review, if you use it actively. Look at the pupil as you read the name, not at the paper. It takes a second longer per name and pays for itself within a fortnight.',
          'If a name is regularly mispronounced, ask the pupil quietly how they say it and note the sound. Doing this in week one saves a term of small awkwardness.',
        ],
      },
      {
        id: 'marking',
        heading: 'Use marking as a second pass',
        paragraphs: [
          'Every time you mark a book, you see a name attached to a piece of work. Picture the pupil for a second as you write the name. Two lessons of marking gives you another spaced review without adding a task to the list.',
          'For pupils you are still unsure of, write the name and one identifying detail in a note, and review those three before the next lesson.',
        ],
      },
      {
        id: 'tricky-names',
        heading: 'The names that do not stick',
        paragraphs: [
          'Every class has three or four names that refuse to stay. They are usually the quiet pupils or those with names that are less familiar to you, and they are exactly the pupils who notice being forgotten.',
          'Give them a deliberate extra pass: a picture cue, a pronounced-sound note, and a promise to yourself to use the name in the next lesson.',
        ],
      },
      {
        id: 'etiquette',
        heading: 'A note on dignity',
        paragraphs: [
          'Learning names is not a game to run in front of the class. Do not test pupils publicly on each other\'s names, and do not make a display of your own progress. Keep the notes private and let the benefit show up quietly as correct names on the first try.',
          'Pupils notice accuracy more than effort. Getting it right in week three is worth more than announcing that you are trying.',
        ],
      },
      {
        id: 'review',
        heading: 'Keeping them after half term',
        paragraphs: [
          'Names learned in September are still there in October and often gone by January. A short review before each new term, using only the names that are due, is enough to keep them.',
          'Two minutes on a Sunday evening is a better investment than an hour in a panic before parents\' evening.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-ask-someone-to-repeat-their-name',
    order: 7,
    title: 'How to ask someone to repeat their name without awkwardness',
    metaTitle: 'How to ask someone to repeat their name',
    description: 'Simple wording for asking again, plus how to get a difficult name right once and for all.',
    standfirst: 'Asking twice is a small price for getting it right for years.',
    image: '/brand/guide-07.avif',
    imageAlt: 'A glass lantern glowing softly with a card inside',
    minutes: 7,
    tryIt: 'Use the pronunciation field for any name you asked about, so the sound is there next time.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Cohen, G. "Memory for proper names." In The Oxford Handbook of Memory.',
    related: ['getting-names-right-pronunciation', 'what-to-say-when-you-forget-a-name'],
    sections: [
      {
        id: 'why-hard',
        heading: 'Why it feels awkward',
        paragraphs: [
          'Asking again feels like admitting you were not paying attention. In truth, introductions are noisy, fast and full of competing information, and almost everyone misses a name sometimes. The awkwardness is in your head far more than in the room.',
          'The other person has heard the question before. They will not remember that you asked; they will remember that you got it right.',
        ],
      },
      {
        id: 'wording',
        heading: 'Wording that works',
        paragraphs: [
          '"Sorry, could you say that again? I want to get it right." "How do you pronounce it?" "Is that with a v or a w?" "I missed your name in the noise, sorry."',
          'Each of these puts the emphasis on accuracy rather than on your attention. That framing is the difference between a small, warm exchange and an apology.',
        ],
      },
      {
        id: 'difficult-names',
        heading: 'When the name is unfamiliar',
        paragraphs: [
          'For names outside your own language, ask the person to say it slowly and then repeat it back once. If it is still not right, say so plainly: "Let me try again, and tell me if I am still off." Trying twice and then accepting correction is better than avoiding the name altogether.',
          'Write the sound down immediately, in whatever notation makes sense to you. Your own notation will be more useful than a phonetic alphabet you have to decode later.',
        ],
      },
      {
        id: 'third-parties',
        heading: 'Asking someone else',
        paragraphs: [
          'If the person has left, ask the person who introduced you, or a colleague who knows them. "What was the name of the person from the Leeds office, the one with the greyhound?" is a normal question and usually gets a quick answer.',
          'Avoid asking several people in a way that turns into a public discussion. One quiet question is enough.',
        ],
      },
      {
        id: 'afterwards',
        heading: 'Make it stick',
        paragraphs: [
          'Once you have the name, use it before the conversation ends. "Thanks for your help, Anita." That single use, at the moment you have finally learned it, is worth a dozen silent repetitions.',
          'Then note it, with the pronunciation, and let the spaced review handle the rest.',
        ],
      },
    ],
  },
  {
    slug: 'memory-palace-for-names',
    order: 8,
    title: 'A memory palace for names, step by step',
    metaTitle: 'A memory palace for names, step by step',
    description: 'Build a small, reliable memory palace for names in ten minutes, with a worked example and a way to keep it tidy.',
    standfirst: 'The oldest memory technique in the world, explained without the mysticism.',
    image: '/brand/guide-08.avif',
    imageAlt: 'A translucent glass hourglass with light running through it',
    minutes: 9,
    tryIt: 'Add an unusual detail to each card; the stranger it is, the better the palace holds.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Yates, F. A. The Art of Memory, 1966. Dresler, M. et al. "Mnemonic training reshapes brain networks." Neuron, 2017.',
    related: ['how-to-remember-names', 'using-spaced-repetition-to-learn-names'],
    sections: [
      {
        id: 'what',
        heading: 'What a memory palace is',
        paragraphs: [
          'A memory palace is a route through a place you know very well, with fixed stops along the way. You place an image at each stop and walk the route to find it again. The technique is thousands of years old and has been studied in modern laboratories with real, measurable effects.',
          'It works because spatial memory is unusually durable. You may forget a name in ten minutes, but you can still find your way around your childhood kitchen.',
        ],
      },
      {
        id: 'choose-route',
        heading: 'Choose a short, fixed route',
        paragraphs: [
          'Start with six stops, no more. The front door, the shoe rack, the hall table, the kitchen doorway, the kettle, the fridge. Walk it in the same order every time and say the stops aloud once.',
          'Resist the urge to build an enormous palace. A small one you actually use beats a grand one you abandon.',
        ],
      },
      {
        id: 'images',
        heading: 'Make the images absurd',
        paragraphs: [
          'At each stop, place a picture that combines the person\'s name with something about them. A man called Mark becomes a giant marker pen leaning against your shoe rack. Anita, who runs the quiz, becomes a stack of quiz sheets balancing on the hall table.',
          'The image should be silly, exaggerated and, ideally, moving. Ordinary images slide off; ridiculous ones stay.',
        ],
      },
      {
        id: 'walk',
        heading: 'Walk the route once',
        paragraphs: [
          'After you have placed four to six images, close your eyes and walk the route in order. If an image has vanished, make it bigger and stranger. Then leave it alone.',
          'One walk is enough for the first day. The next review comes tomorrow, not in five minutes.',
        ],
      },
      {
        id: 'reuse',
        heading: 'Reusing the palace without muddle',
        paragraphs: [
          'The classic limitation is that a palace holds one set of images at a time. If you need to reuse it, walk the route and consciously clear each stop first, then place the new images.',
          'For most people, one six-stop palace per context is plenty: one for work, one for the school, one for the extended family. Beyond that, a written card is simpler and more reliable.',
        ],
      },
      {
        id: 'combine',
        heading: 'Combine it with writing',
        paragraphs: [
          'A palace is a bridge, not a storage system. Use it to hold names for the first day or two, and write the cards so the information survives beyond that.',
          'The combination is the point: a little structure in your head, a little structure on the phone, and no single point of failure.',
        ],
      },
    ],
  },
  {
    slug: 'remembering-partners-family-names',
    order: 9,
    title: 'Remembering the names of your partner\'s family and friends',
    metaTitle: 'Remembering your partner\'s family names',
    description: 'A low-stress way to learn a whole new family tree, including the cousins, the nicknames and the people you meet once a year.',
    standfirst: 'A family is a network, not a list. Learn the shape of it and the names follow.',
    image: '/brand/guide-09.avif',
    imageAlt: 'A translucent glass bookmark standing upright, catching light',
    minutes: 8,
    tryIt: 'Use the group Family friends, and note the relationship rather than the job.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Cohen, G. and Burke, D. M. "Memory for proper names: a review." Memory, 1993.',
    related: ['remembering-names-at-weddings', 'how-to-remember-names'],
    sections: [
      {
        id: 'draw-the-tree',
        heading: 'Draw the tree, however roughly',
        paragraphs: [
          'Ask your partner to sketch the family on the back of an envelope: who is whose parent, who is married to whom, who is the cousin nobody talks about. A rough diagram is worth more than a list of names because it tells you where each name belongs.',
          'Photograph the sketch and keep it with your notes for the first month.',
        ],
      },
      {
        id: 'relationships',
        heading: 'Note the relationship, not the job',
        paragraphs: [
          'For family, the useful hook is usually the relationship: "Rachel, Tom\'s sister, two children, lives in Sheffield". Job titles matter less here and change more often.',
          'Add the one thing that will come up every time: the dog, the allotment, the football team, the ongoing kitchen renovation.',
        ],
      },
      {
        id: 'nicknames',
        heading: 'Capture the nicknames',
        paragraphs: [
          'Families use names that do not appear on any document. If your partner calls someone "Auntie B", write down both that and the full name, or you will be lost at the next gathering.',
          'Note who uses which version. Calling someone by a childhood nickname you have heard once, at the wrong moment, is a small but avoidable awkwardness.',
        ],
      },
      {
        id: 'occasions',
        heading: 'Use the occasions',
        paragraphs: [
          'Family gatherings are dense with names, and they are also repeated: Christmas, birthdays, the summer barbecue. Each occasion is a natural review, if you prepare beforehand by looking at your cards for five minutes on the way.',
          'After the event, add anyone new and update the details that changed: a new job, a new baby, a move.',
        ],
      },
      {
        id: 'ask-partner',
        heading: 'Ask your partner, kindly',
        paragraphs: [
          'Your partner is the best resource you have and also the person most likely to be exasperated by the question. Ask once, in advance, rather than in the middle of a doorway: "Can you run through who is coming on Saturday, and how we know them?"',
          'Write it down while they talk. Asking twice because you did not write it down is the behaviour that actually annoys people.',
        ],
      },
      {
        id: 'long-game',
        heading: 'Play the long game',
        paragraphs: [
          'You will not learn a large family in one afternoon. Aim to be reliable with the people you see often and accurate with the ones you see once a year. That is a realistic goal and, in practice, an impressive one.',
          'A private note, reviewed before the big occasions, does the heavy lifting. Nobody needs to know you did it.',
        ],
      },
    ],
  },
  {
    slug: 'getting-names-right-pronunciation',
    order: 10,
    title: 'Getting names right: pronunciation, asking and writing it down',
    metaTitle: 'Getting names right: pronunciation notes',
    description: 'How to ask about pronunciation and record it so you get the name right every time afterwards.',
    standfirst: 'Getting the sound right matters more than getting the spelling right. Here is how to remember both.',
    image: '/brand/guide-10.avif',
    imageAlt: 'A translucent glass compass with a soft glowing needle',
    minutes: 8,
    tryIt: 'Add a pronunciation note per person in your own spelling, then check it before the next meeting.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Cohen, G. "Memory for proper names." In The Oxford Handbook of Memory.',
    related: ['how-to-ask-someone-to-repeat-their-name', 'for-teachers-learning-thirty-names'],
    sections: [
      {
        id: 'why',
        heading: 'Why the sound matters',
        paragraphs: [
          'A name said wrongly is a small, repeated reminder that you have not quite bothered. A name said correctly is a small, repeated signal that you have. Neither is the whole relationship, but the difference is noticeable over months.',
          'The good news is that most people are generous about a first attempt and quietly pleased by a second one.',
        ],
      },
      {
        id: 'how-to-ask',
        heading: 'How to ask',
        paragraphs: [
          '"How do you say it?" is the whole sentence. It is not rude, it is not embarrassing, and it is the question people with unusual names hear constantly. Ask once, listen properly, and repeat it back.',
          'If there are two common ways to say the name, ask which one they use. Some people use a different pronunciation at work than at home, and only they can tell you which is right for you.',
        ],
      },
      {
        id: 'notation',
        heading: 'Write the sound in your own spelling',
        paragraphs: [
          'Phonetic alphabets are precise and useless if you cannot read them on the day. Use your own notation instead: capitals for the stressed syllable, hyphens between sounds, no symbols you would have to decode.',
          '"Nye-AH-vuh", "SHEE-von", "an-YET-ta". It looks untidy and works perfectly.',
        ],
      },
      {
        id: 'practice-aloud',
        heading: 'Say it aloud before you meet again',
        paragraphs: [
          'Reading a pronunciation note silently does nothing. Say it aloud once before the meeting, ideally in the car or the corridor. Your mouth needs the rehearsal more than your eyes do.',
          'If you are meeting a group, run through the three or four names you are least sure of. Thirty seconds of quiet muttering is a small price.',
        ],
      },
      {
        id: 'mistakes',
        heading: 'When you get it wrong',
        paragraphs: [
          'Correct yourself once, clearly, and continue. "Sorry, Nye-AH-vuh, not Nye-ah-va." Do not turn it into a speech and do not ask the person to reassure you. A clean correction reads as competence.',
          'If you get it wrong repeatedly, say so and ask for a trick. Many people have one ready: "rhymes with sofa", "like the singer".',
        ],
      },
      {
        id: 'spelling',
        heading: 'Spelling, for when it matters',
        paragraphs: [
          'For emails, invitations and anything written, ask for the spelling too. "And how do you spell it?" takes five seconds and prevents the more public error of a misspelled name in an email greeting.',
          'Record both the spelling and the sound. They are different facts and both are useful.',
        ],
      },
    ],
  },
  {
    slug: 'remembering-names-at-weddings',
    order: 11,
    title: 'Remembering names at weddings and big family gatherings',
    metaTitle: 'Remembering names at weddings',
    description: 'How to handle a day with eighty new names, two families and a lot of noise, and still come away knowing people.',
    standfirst: 'A wedding is a memory test disguised as a party. A little preparation goes a long way.',
    image: '/brand/guide-11.avif',
    imageAlt: 'A translucent glass bell with a soft glow inside',
    minutes: 8,
    tryIt: 'Add the couple as a place name and note each guest with the side of the family they belong to.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Burke, D. M. and Shafto, M. A. "Language and aging." In The Handbook of Aging and Cognition.',
    related: ['remembering-partners-family-names', 'what-to-say-when-you-forget-a-name'],
    sections: [
      {
        id: 'before',
        heading: 'Before the day',
        paragraphs: [
          'Ask for the guest list or the table plan in advance if you can. Study the names that matter most: the immediate family, the wedding party, the people you will sit with. Twenty names is a reasonable target; eighty is not.',
          'If you are the plus-one, ask your partner for a two-minute briefing in the car. Who is who, and one detail each. Write it down at the first pause.',
        ],
      },
      {
        id: 'tables',
        heading: 'Use the table plan',
        paragraphs: [
          'The table plan is a gift: it groups people by relationship and gives you a physical location for each name. Photograph it while it is still up, and add your table neighbours to your notes before the meal.',
          'By dessert you will have had a real conversation with eight people. That is eight names you can genuinely keep.',
        ],
      },
      {
        id: 'noise',
        heading: 'Coping with the noise',
        paragraphs: [
          'Weddings are loud, which is exactly the wrong condition for hearing a new name. Position yourself for it: stand side-on, closer than you would normally, and repeat the name back immediately to check you heard it.',
          'If you miss it, ask straight away. Asking during the introduction is normal; asking during the first dance is not.',
        ],
      },
      {
        id: 'photos',
        heading: 'Use the photographs afterwards',
        paragraphs: [
          'The day after, photographs provide a second pass. Go through the ones with people in them and match faces to names while the day is still fresh. Add a card for anyone you spoke to but did not note.',
          'This is one of the few reliable ways to convert a happy blur into a usable memory.',
        ],
      },
      {
        id: 'follow-up',
        heading: 'The follow-up message',
        paragraphs: [
          'A message in the week afterwards is a natural review. "Lovely to meet you on Saturday, hope the journey home was not too bad." Using the name in that message confirms you were paying attention.',
          'If you are unsure between two similar names, keep the message general rather than guess.',
        ],
      },
      {
        id: 'grace',
        heading: 'Give yourself some grace',
        paragraphs: [
          'You will not remember everyone, and neither will anybody else. The goal of the day is to be warm and present, not to pass an exam. A handful of real conversations, remembered properly, beats a strained attempt at the whole room.',
          'Note the people you liked. Those are the relationships worth carrying forward, and they are worth more of your attention than the ones you merely met.',
        ],
      },
    ],
  },
  {
    slug: 'using-spaced-repetition-to-learn-names',
    order: 12,
    title: 'Using spaced repetition to learn names',
    metaTitle: 'Using spaced repetition to learn names',
    description: 'How spaced repetition works for names, how to set a schedule you will keep, and why less is often more.',
    standfirst: 'Reviewing names at the right moment costs less effort than reviewing them constantly.',
    image: '/brand/guide-12.avif',
    imageAlt: 'A translucent glass magnifying lens over a scatter of blank cards',
    minutes: 8,
    tryIt: 'Open Practise for two minutes before a meeting; it will show only the names that are due.',
    updated: UPDATED,
    updatedIso: UPDATED_ISO,
    publishedIso: PUBLISHED_ISO,
    sources: 'Further reading: Cepeda, N. J. et al. "Distributed practice in verbal recall tasks." Psychological Bulletin, 2006. Karpicke, J. D. and Roediger, H. L. Science, 2008.',
    related: ['how-to-remember-names', 'for-teachers-learning-thirty-names'],
    sections: [
      {
        id: 'what',
        heading: 'What spaced repetition is',
        paragraphs: [
          'Spaced repetition means reviewing something just before you are likely to forget it, then waiting longer each time. Reviewing a name after one day, then three, then seven is far more efficient than repeating it ten times in a row.',
          'The technique was formalised in the nineteenth century and has been tested extensively since. The effect is one of the most reliable findings in the study of learning.',
        ],
      },
      {
        id: 'retrieval',
        heading: 'Retrieval beats rereading',
        paragraphs: [
          'Trying to recall a name before seeing it is more effective than reading the name again. The effort of retrieval is what strengthens the memory, not the exposure.',
          'This is why a good practice round shows you a detail and a place, not a name. The work is in the gap between the cue and the answer.',
        ],
      },
      {
        id: 'schedule',
        heading: 'A schedule you will actually keep',
        paragraphs: [
          'The best schedule is the one that survives a busy week. Three exposures, at one day, three days and seven days, then a rest of a few weeks, is plenty for most names.',
          'If you miss a day, do not restart. Pick up at the next session and carry on; the schedule is a guide, not a contract.',
        ],
      },
      {
        id: 'rounds',
        heading: 'Keep rounds short',
        paragraphs: [
          'Two minutes is a good round. Ten cards, at most, and stop while it is still easy. Long sessions create a feeling of effort and a habit you will drop.',
          'Use the small gaps in the day: queueing for coffee, waiting for a meeting to start, sitting in the car before going in.',
        ],
      },
      {
        id: 'honesty',
        heading: 'Be honest about what you knew',
        paragraphs: [
          'The schedule only works if your "Knew it" answer is honest. If you half-remembered, say "Not yet". Half-remembered names come back quickly, but only if you give them an early review.',
          'There is no score, no streak and no audience. A dishonest answer only cheats the person whose name you will forget in a month.',
        ],
      },
      {
        id: 'long-term',
        heading: 'What it looks like after a month',
        paragraphs: [
          'After a month of short rounds, most names will need one review every few weeks. The people you see often will not need reviewing at all, because real life is doing it for you.',
          'At that point the practice round becomes a light touch: ten names before a big meeting, a few before a parents\' evening. That is the system working as intended.',
        ],
      },
    ],
  },
];
