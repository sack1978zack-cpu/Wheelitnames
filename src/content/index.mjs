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
      {
        id: 'the-supermarket',
        heading: 'The supermarket problem',
        paragraphs: [
          'The most common place a forgotten name catches up with you is not a meeting room. It is a supermarket aisle, a school car park or a train platform, where there is no agenda to hide behind. Someone says hello with real warmth, and you have four seconds to decide what to do.',
          'The worst option is the one most people choose: a bright, general greeting and a fast exit. It works once. The second time it happens, the other person notices, and the third time they stop saying hello. What looked like a small social saving quietly costs a relationship.',
          'The better habit is a small, honest sentence and then a real conversation. "I am so sorry, remind me of your name." Most people will tell you, and many will add where you last met, which is exactly the cue you needed. You leave the aisle with the name, the context, and a warmer exchange than the escape would have given you.',
        ],
      },
      {
        id: 'repair-after',
        heading: 'Repairing things afterwards',
        paragraphs: [
          'If you did the bright-and-exit thing, it can be repaired. The next time you see the person, name it before they do: "I saw you in the Co-op last week and I completely blanked on your name. I am sorry." That sentence does three useful things at once. It shows you recognised them, it shows you cared enough to come back to it, and it gives them permission to be generous.',
          'Most people have done the same thing themselves, often that week. The awkwardness you are imagining is usually much larger in your head than in theirs, and an honest repair is usually met with relief rather than judgement.',
          'If you are likely to see the person again in a specific setting, note them now, with the place and the detail. The repair is the moment to write it down, not a later moment you will forget.',
        ],
      },
      {
        id: 'scripts',
        heading: 'Four scripts for four situations',
        paragraphs: [
          'At work, with a colleague you see weekly: "I know your face and I have gone completely blank on your name. Remind me?" Short, warm, and it treats the gap as ordinary.',
          'At a school gate, with a parent you have chatted to twice: "I am so sorry, your name has gone completely. We spoke by the gate last week." The place does half the work, and it shows you remember the conversation even if the label has slipped.',
          'At a family gathering, with a relative by marriage: "Help me out, remind me of your name." Nobody in a family expects to be remembered by everyone, and asking is far better than a vague "hello you".',
          'After a long gap, with someone who clearly knows you well: "I am going to be honest, I have completely lost your name, and I am embarrassed about it. Remind me?" The honesty lands better than a bluff, almost every time.',
        ],
      },
      {
        id: 'avoidance',
        heading: 'The cost of avoidance',
        paragraphs: [
          'The alternative to asking is avoidance, and it is more expensive than it looks. You start taking a different route past the desk. You leave the school pick-up two minutes later. You stop going to the thing where the person might be.',
          'None of that is a conscious decision, which is what makes it corrosive. A single unasked question turns into a small, unspoken withdrawal from a relationship you actually value.',
          'The moment you ask, the avoidance stops. It is often the shortest path back to an ordinary friendship, and it costs one slightly awkward sentence.',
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
      {
        id: 'face-name',
        heading: 'Faces and names are stored differently',
        paragraphs: [
          'A face is processed as a whole pattern, quickly and largely automatically. You can recognise someone you last saw a decade ago, in a different haircut, without effort. Names are different: they behave more like a fact you have to look up, attached to a person rather than part of them.',
          'Research on naming describes this as a two-stage process. You recognise the person, which produces a warm sense of familiarity, and then you retrieve the name, which is a separate lookup. The lookup can fail while the recognition succeeds, which is exactly why you can be certain you know someone and still have nothing to call them.',
          'Once you know that these are two different jobs, the experience makes more sense. It is not that you have forgotten the person. It is that the label has come loose.',
        ],
      },
      {
        id: 'older',
        heading: 'What changes as we get older',
        paragraphs: [
          'Most people notice names getting harder in their forties and fifties, and assume the worst. In ordinary healthy ageing, the usual change is speed of retrieval rather than loss of knowledge. The name is still there; it takes a moment longer to arrive.',
          'That matters for how you respond. Pushing harder at a retrieval that is already slow tends to make it slower. Giving it a cue, a place, a first letter or a context, usually works better than effort alone.',
          'It also matters for how you design your own system. If retrieval is slower, a written note is worth more, not less. The note is doing the lookup for you at the exact moment the lookup is least reliable.',
        ],
      },
      {
        id: 'what-to-do',
        heading: 'What to do with this, practically',
        paragraphs: [
          'If names are arbitrary labels, give them a hook: a picture, a rhyme, a place. If introductions divide your attention, give the name one deliberate second and then write it down. If retrieval is slower than it used to be, use a cue rather than effort.',
          'None of this requires a better memory. It requires a small set of habits that make up for the way memory actually works, which is the whole point of keeping notes on the people you meet.',
          'The reassuring part is that the same findings explain why a simple system works so well. You are not fighting your memory; you are giving it a second route to the same information.',
        ],
      },
      {
        id: 'myth',
        heading: 'Three myths worth dropping',
        paragraphs: [
          'The first myth is that you are either good with names or you are not. In practice, most of the difference between people comes from what they do at the moment of introduction and afterwards, not from raw ability.',
          'The second is that repeating a name many times in a row helps. It feels useful and mostly is not; spaced retrieval is what makes a name stick.',
          'The third is that forgetting someone\'s name means you do not care. Attention, noise and divided focus explain far more forgetting than indifference does, which is why the kindest response to a blank is to give the name and move on.',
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
      {
        id: 'badges',
        heading: 'Use the badges, carefully',
        paragraphs: [
          'If the event provides name badges, use them, but use them the way a polite person would: glance once, then talk to the face. Reading a badge while someone is speaking to you is worse than not knowing the name at all.',
          'Badges are particularly useful at the end of a conversation, when you are noting the person down. Take thirty seconds in a quiet spot to write the card properly while the badge and the conversation are both fresh.',
          'If a badge is hand-written and ambiguous, ask. "Is that Anita with an i?" is a natural question and settles it for good.',
        ],
      },
      {
        id: 'leaving',
        heading: 'Leaving well, and what to send afterwards',
        paragraphs: [
          'The last thirty seconds of a conversation are the best place to lock a name in. "It was good to meet you, Dan" does the job in four words, and it gives the other person a chance to correct you while correcting is still easy.',
          'If you are collecting several people in one evening, a short note at the door pays for itself. Name, where you spoke, one detail, and what you said you would do. Two minutes at the door beats an hour of reconstruction the next morning.',
          'The follow-up message the next day is a second review disguised as good manners. "Hello Anita, we met by the coffee at the Leeds event." Keep it short, reference something specific, and do not attach a request unless you actually have one.',
        ],
      },
      {
        id: 'room',
        heading: 'Reading the room',
        paragraphs: [
          'Most events have a rhythm: a noisy arrival, a talk or a formal bit, then a quieter period with drinks. The quiet period is where conversations happen and where names are learned. The noisy arrival is where names are lost.',
          'If you can choose, arrive early. The first twenty people in a room are easy to meet one at a time, and they are often the ones you will talk to properly later. Arriving late means meeting everyone at once, in a crowd, at volume.',
          'Position yourself away from the speakers and the door. A corner with three people is a conversation; the middle of the room with thirty is a scrum.',
        ],
      },
      {
        id: 'honest',
        heading: 'Being honest about your memory',
        paragraphs: [
          'A short, cheerful admission early in a conversation does more for you than any technique. "I am terrible with names, so bear with me" gives the other person permission to repeat theirs and removes the pressure from both sides.',
          'It also sets up the second ask, which is the one that matters most. If you need the name again ten minutes later, you have already made it a joke you both understand rather than an insult.',
          'People judge the effort far more than the memory. The person who asks twice and gets it right is remembered more warmly than the person who never asks and never gets it right.',
        ],
      },
      {
        id: 'networking-notes',
        heading: 'Notes are not rude',
        paragraphs: [
          'There is an old etiquette that says writing something down while people are talking is impolite. It is not, if you do it at the right moment. The right moment is the gap after a conversation, not the middle of one.',
          'What is rude is the opposite: appearing to listen, then leaving with no idea who you were speaking to. A notebook, or two lines on a phone at the end of the room, is a sign that the conversation mattered enough to record.',
          'If someone notices, a short explanation is all it takes. "I am terrible at names, so I write them down" is a sentence almost everyone understands, and it often starts a good conversation of its own about exactly this problem.',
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
      {
        id: 'buddy',
        heading: 'Find one person who can check you',
        paragraphs: [
          'Every new job has someone who knows everyone: the person on reception, the office manager, the longest-serving colleague on your floor. Asking them once, early, whether you have a name right is worth a week of guessing.',
          'Choose your moment and keep it small. "Can I check I have this right, is it Niamh as in Neev?" is a question people are happy to answer. A running commentary of your uncertainties is not.',
          'Write the correction down straight away. Asking the same person twice because you did not note the answer is the thing that actually wears thin.',
        ],
      },
      {
        id: 'first-weeks',
        heading: 'The first six weeks in practice',
        paragraphs: [
          'Week one is a flood; weeks two to four are where the gaps show. By the end of the first month you will know the people you work with daily and be hazy on everyone else. That is normal, and it is the moment to spend five minutes reviewing the cards for the people you see weekly rather than daily.',
          'Week five and six are when the second wave arrives: the people from other teams, the contractors, the regular visitors. Add them as you meet them rather than promising yourself you will look them up later.',
          'At the end of the first month, export a backup. Your phone has been in a bag, on a canteen table and possibly in a taxi. Ten seconds of housekeeping protects everything you have learned.',
        ],
      },
      {
        id: 'tools',
        heading: 'Use the tools the job already gives you',
        paragraphs: [
          'A new job usually comes with artefacts that do the work for you: an org chart, a team page, a seating plan, a calendar of recurring meetings. Each one is a free review, if you look at it with names in mind rather than admin.',
          'The org chart is especially useful in the first week, because it gives you the shape of the place before you know the people. Learn the names of the five people closest to you in it, and let the rest fill in as you meet them.',
          'Meeting invites are a quiet daily review. Before each one, glance at who is coming. Two seconds, and you arrive knowing who you are about to speak to.',
        ],
      },
      {
        id: 'mistakes',
        heading: 'The three mistakes new starters make',
        paragraphs: [
          'The first is trying to learn everyone in week one. It cannot be done, and the attempt burns the attention you need for the people you will actually work with.',
          'The second is not writing anything down, on the grounds that it will stick. It will not, and the colleague whose name you got wrong three times in a fortnight notices.',
          'The third is never asking for pronunciation. A name said wrongly every day for a year is a small, constant irritation that a five-second question in week one would have prevented.',
        ],
      },
      {
        id: 'job-notes',
        heading: 'Keeping the notes separate from the job',
        paragraphs: [
          'Your name notebook is not a work document. Keep it on your own device, do not sync it to a work account, and do not export it to a shared drive. The point of the tool is that it belongs to you.',
          'That separation also makes it safe. A personal record of who you met and where is a different thing from a staff directory, and it should stay that way. If a colleague asks what you are typing, the honest answer is a private note about names, which is not sensitive.',
          'When you leave the job, the notes are still yours. Some of those people will turn into real contacts, and the ones who do not can be archived or deleted without affecting anyone else.',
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
      {
        id: 'first-lesson',
        heading: 'The first lesson, minute by minute',
        paragraphs: [
          'Stand at the door and greet each pupil by name as they come in. With a seating plan in your hand and thirty faces in front of you, this is alarming for the first two minutes and then it becomes a rhythm. Say the name, look at the face, let them in.',
          'Do not test yourself publicly. If a name will not come, look at the plan without comment and carry on. Pupils do not mind you checking; they mind being made into the quiz.',
          'By the end of the first lesson you will have said every name at least once, attached to the correct face, in the correct seat. That single pass is worth more than an hour of studying photographs at home.',
        ],
      },
      {
        id: 'pronunciation-class',
        heading: 'Names that need care in a class',
        paragraphs: [
          'A class list often contains names from several languages, and some will be unfamiliar to you. The work is the same as anywhere else, but the stakes are higher, because a pupil who is never named correctly may stop correcting and start avoiding.',
          'Ask privately, early, and write the sound in your own notation. "How do you say your name?" takes a moment at the door or after a lesson, and it is a question that reads as respect rather than ignorance.',
          'Then use it. A name said correctly in week one is a small, repeated signal that this is a room where people are seen. That is worth more than any display on the wall.',
        ],
      },
      {
        id: 'parents',
        heading: 'Parents and carers, too',
        paragraphs: [
          'The class list is only half the names. Parents and carers arrive at the gate, at parents\' evening and at events, and they are harder because you see them less often and often in groups.',
          'Attach a parent to their child in your notes. "Ravi\'s dad, blue van, talks about cricket" is a cue that works at the gate in a way that a surname never would.',
          'Keep it separate from the pupil records. A personal notebook about the people you meet is not a school system, and it should not try to be one.',
        ],
      },
      {
        id: 'handover',
        heading: 'At the end of the year',
        paragraphs: [
          'When a class moves on, your notes about them should go too. That is a privacy point as much as a practical one: the reasons you needed their names have ended, and the notes should follow.',
          'Delete the pupils and parents at the end of the year, or archive them and delete at the start of the next. What you keep is the technique, not the data.',
          'The exception is the handful of colleagues you now know well. Those belong in your real contacts, which is exactly what the archive action is for.',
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
      {
        id: 'groups',
        heading: 'When there are several people at once',
        paragraphs: [
          'A group introduction is the hardest case, because everyone says their name in a rush and everyone is also thinking about their own. The trick is to take them one at a time. "Sorry, start with me: your name again?"',
          'Then go round in order and repeat each name back as you hear it. "So that is Rachel, Tom, Anita and Sam." It takes eight seconds and turns a blur into a list. Nobody minds; most people are quietly grateful, because they were about to forget too.',
          'If there are more than five, write them down as soon as you sit down. A short note in the gap beats trying to hold a room in your head.',
        ],
      },
      {
        id: 'difficult-sounds',
        heading: 'Sounds your language does not have',
        paragraphs: [
          'Some names contain sounds that do not exist in English, and no amount of good will makes them easy on the first attempt. The useful approach is to ask for the sound slowly, try it, and accept correction without embarrassment.',
          'A practical trick: ask the person to say the name twice, once slowly and once at normal speed. The slow version gives you the pieces; the normal version gives you the rhythm and the stress, which matter more than any individual consonant.',
          'Record it in your own spelling, with the stressed syllable in capitals. Your notation does not need to be correct by any standard; it needs to be readable by you in the corridor before the next meeting.',
        ],
      },
      {
        id: 'phones',
        heading: 'When you cannot hear at all',
        paragraphs: [
          'Loud rooms, bad phone lines and masks all create the same problem: the name arrives as a shape rather than a sound. Asking is the only fix, and asking early is much easier than asking late.',
          'A useful sentence for a noisy room: "I missed that, the room is loud. Say it again?" It puts the blame on the room, which is where it belongs, and it is true.',
          'On a video call, ask for the spelling in the chat. It is a normal thing to do, it gets you a written record, and it does not interrupt the conversation.',
        ],
      },
      {
        id: 'check',
        heading: 'Checking you have it right',
        paragraphs: [
          'Repeating a name back is the single best way to confirm you heard it, and it is a natural part of a good introduction. "Anita, yes?" takes a second and settles it.',
          'If you are not sure of the pronunciation, say it and invite correction in the same breath: "Anita, with the stress on the first bit?" People correct a friendly attempt far more readily than they volunteer a correction unprompted.',
          'Then write it down while it is still in your ears. A name you have just confirmed is the easiest one you will ever record.',
        ],
      },
      {
        id: 'repeating',
        heading: 'The repeat that confirms it',
        paragraphs: [
          'When someone repeats their name, say it back immediately, even if you are fairly sure. "Ravi, thank you." The repetition does two jobs: it locks the sound in and it gives the other person a chance to correct you before the conversation moves on.',
          'If there is any doubt about the pronunciation, this is the moment for it. "Ravi, is that Rah-vee?" People almost always answer gladly, because it shows you are trying to get it right rather than settling for close enough.',
          'Then let it go. Asking once, repeating once and moving on is the social version of the technique; asking three times in the same introduction is not more accurate, just more awkward.',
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
      {
        id: 'worked-example',
        heading: 'A worked example, start to finish',
        paragraphs: [
          'Suppose you meet four people at a neighbour\'s barbecue: Rachel, who has an allotment; Dan, who cycles everywhere; Anita, who is a nurse; and Tom, who is moving house next month.',
          'Your route has six stops. At the front door, Rachel is digging a huge vegetable patch in your hallway. On the shoe rack, Dan\'s bicycle is balanced on the shoes. On the hall table, Anita is bandaging the table leg. At the kitchen doorway, Tom is carrying a sofa through it sideways.',
          'Walk the route once, in order, before you sit down. Do not add more stops than you have people. The next day, walk it again. By the third day the images will have become attached to the names, and the written cards will carry the details after that.',
        ],
      },
      {
        id: 'limits',
        heading: 'Where the technique stops working',
        paragraphs: [
          'A memory palace is excellent for a handful of names over a day or two, and poor for a hundred names over a year. The images fade if they are never walked, and a route holding four sets of images becomes a muddle.',
          'It is also difficult to use while you are being introduced, because building an image takes a second or two of apparent distraction. Practise it at home first, with names you already know, until it is quick enough to do while nodding.',
          'The honest summary: use the palace to bridge the first two days, and use written notes to carry the rest. Neither replaces the other, and together they are very hard to beat.',
        ],
      },
      {
        id: 'choosing-images',
        heading: 'Choosing images that actually stick',
        paragraphs: [
          'The best images are concrete, exaggerated and, ideally, moving. A man called Mark becomes a giant marker pen, wobbling. A woman called Holly becomes a holly bush that scratches as you pass.',
          'Abstract associations do not work. "Mark reminds me of marketing" is a thought, not an image, and thoughts slide off. You need something you could draw.',
          'If an image will not stay, it is usually too polite. Make it bigger, louder or more ridiculous until it holds. Nobody is watching, and the sillier the image the less likely it is to be confused with another.',
        ],
      },
      {
        id: 'practice',
        heading: 'Practising the route before you need it',
        paragraphs: [
          'Build the route once, at home, with names you already know. Walk it aloud. Add an image, then walk it again. Ten minutes of practice is enough to make the technique usable in a real introduction.',
          'Then use it for a real occasion: a party, a class, a first day. Afterwards, walk the route and write down whatever survived. You will be surprised how much does.',
          'Like any skill, it improves with use. The first attempt is slow and slightly self-conscious. The fifth is quick enough to do while shaking hands.',
        ],
      },
      {
        id: 'daily',
        heading: 'Using it on an ordinary day',
        paragraphs: [
          'You do not need an event to practise. The next time you meet three new people, place them on your route as you would furniture. A neighbour, a shopkeeper, a new colleague: each gets a stop.',
          'The point is not to build a permanent system. It is to get so used to the movement that your mind does it while your mouth is still saying hello. That fluency is what makes the technique usable under pressure.',
          'Once you have done it ten times, you will notice that the images arrive faster than the reasoning. That is the technique becoming a habit, which is exactly what you want.',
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
      {
        id: 'first-meeting',
        heading: 'The first meeting, handled well',
        paragraphs: [
          'The first time you meet a partner\'s family, the pressure is doing the forgetting, not the remembering. You are meeting eight people at once, in a house you do not know, with a partner who is also nervous.',
          'Lower the target. Aim to leave with four names and four details, not twelve. The people who matter most on the day are the ones you will see most often over the next year, and they are usually the ones you actually spoke to.',
          'In the car on the way, ask your partner to run the names once more. Write them down when you stop. Nobody expects you to arrive knowing everyone; they expect you to make an effort, and notes are an effort that shows up later as getting it right.',
        ],
      },
      {
        id: 'annual',
        heading: 'The once-a-year problem',
        paragraphs: [
          'Some relatives you see once a year, at the same event, every time. Those are the names most likely to go, because there is no natural review in between and the occasion is dense.',
          'Before the event, look at the cards for five minutes. Not a study session; a glance at who is coming and one detail each. Then use the name early when you greet them, which closes the loop and does most of the work.',
          'Afterwards, update anything that changed: a new baby, a move, a job. Those updates are what make the next year\'s glance useful rather than stale.',
        ],
      },
      {
        id: 'siblings',
        heading: 'Siblings, partners and children',
        paragraphs: [
          'Family networks are dense, and the most useful thing you can note is who belongs with whom. "Rachel, Tom\'s sister, married to James, two children" tells you more at a glance than a job title ever will.',
          'Children are a particular case, because they change quickly and you may meet them at very different ages. Note the name and the age at the time, and update it when you next see them.',
          'Pets are not a joke here; they are some of the strongest retrieval cues in a family. The greyhound\'s name will bring the owner back faster than anything else on the card.',
        ],
      },
      {
        id: 'awkward',
        heading: 'The awkward relatives',
        paragraphs: [
          'Every family has a relationship that is complicated: the uncle nobody mentions, the cousin who fell out with someone, the ex who is still at Christmas. You do not need the history to get the name right.',
          'Note the name and the neutral facts, and let your partner fill in the rest in the car. A private note is not the place for family politics, and getting the name right is the only job you actually have.',
          'If you are unsure whether to use a name, use it. A friendly "hello, how are you?" with the correct name will land well in almost every situation, and the alternative, avoiding the person, lands badly in all of them.',
        ],
      },
      {
        id: 'time',
        heading: 'Give it time',
        paragraphs: [
          'Nobody learns a new family in an afternoon, and trying too hard can look like performance. The realistic goal for the first year is to be reliable with the eight or so people you see most often and to be accurate with everyone at Christmas.',
          'That is plenty. The relatives who notice will notice mostly because someone took the trouble, and the ones who do not notice will simply treat you as a person who knows their name.',
          'Keep the notes private and keep them current. A card updated twice a year is worth more than an elaborate system you abandoned in March.',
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
      {
        id: 'names-you-know',
        heading: 'Names you think you know',
        paragraphs: [
          'Some of the errors that sting most are not unusual names at all. They are ordinary names said the wrong way: the Siobhan who is not "see-ob-han", the Naomi with a different stress from the one you expected, the Graham who is definitely not "gram".',
          'The safest habit is to listen before you assume. When someone says their own name, hear it rather than pattern-matching it to the nearest familiar name. If it differs from what you expected, note the difference immediately, because your expectation will overwrite your memory within minutes.',
          'If you have known someone for years under the wrong pronunciation, you can still fix it. "I have been saying this wrong for two years, sorry. How is it really?" is a slightly awkward sentence that people almost always take well.',
        ],
      },
      {
        id: 'written-names',
        heading: 'When the written name and the spoken name differ',
        paragraphs: [
          'Many names are spelled one way and said another, and many more are spelled the same and said differently by different families. The spelling is for writing; the sound is for talking. Treat them as two separate facts and record both.',
          'For emails and invitations, ask for the spelling even if you have heard the name many times. "And how do you spell that?" takes five seconds and prevents the more public error of a misspelt name in a greeting.',
          'For anything formal, wedding invitations or a name on a card, get it confirmed in writing before it is printed. That is not pedantry; it is the difference between a keepsake and an apology.',
        ],
      },
      {
        id: 'varies',
        heading: 'When the same name varies by family',
        paragraphs: [
          'Many names have more than one accepted pronunciation, and which one is right depends on the family. Ree-ann and Ray-ann are both Ann(e); the person in front of you is the authority.',
          'That means asking is not a sign of ignorance; it is the only way to be correct. "Is that Ree-ann or Ray-ann?" is a question people answer gladly, because it shows you are paying attention to them rather than to the spelling.',
          'Once you know, use it consistently. Switching between two pronunciations reads as not having listened, even if you were being flexible.',
        ],
      },
      {
        id: 'respect',
        heading: 'Why this matters more than it seems',
        paragraphs: [
          'A name is one of the few things a person carries everywhere. Getting it right is a small, repeated act of respect; getting it wrong, repeatedly, is a small, repeated signal that they are not quite worth the effort.',
          'The effort involved is genuinely tiny: ask once, write the sound down, say it aloud before you meet again. That is perhaps thirty seconds in total, spread across months.',
          'It is also one of the cheapest ways to be memorable for the right reason. People remember the person who learned to say their name.',
        ],
      },
      {
        id: 'effort',
        heading: 'Effort is visible',
        paragraphs: [
          'People can usually tell the difference between someone who has never thought about their name and someone who has tried and got it slightly wrong. The second is warmly received; the first is quietly noted.',
          'That means trying is the right strategy even when it is imperfect. Saying a name with a reasonable attempt and asking for correction beats avoiding the name entirely, which is the one option nobody forgives for long.',
          'The exception is carelessness. Once someone has told you how they say it, write it down. Asking twice because you did not record the answer is the behaviour that actually reads as not caring.',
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
      {
        id: 'plus-one',
        heading: 'If you are the plus-one',
        paragraphs: [
          'Being the plus-one at a wedding is its own challenge: a whole family, a whole friendship group, and nobody expects you to know anyone. That low expectation is also your opportunity, because four or five names learned properly will make you memorable for the right reasons.',
          'Ask your partner for a briefing in the car or on the train: who the key people are, how you know them, and one detail each. Write it down at the first quiet moment, before the ceremony starts.',
          'During the day, concentrate on the people at your table. You have three hours and eight people; those are the names you can genuinely keep, and they are the people you are most likely to see again.',
        ],
      },
      {
        id: 'speeches',
        heading: 'The names that get said out loud',
        paragraphs: [
          'Speeches are a gift for name learning, because the important names are repeated, in context, in front of you. Listen for the names that come up more than once: those are the people at the centre of the day, and they are worth noting.',
          'A photograph of the order of service or the seating plan, taken while it is still on the table, gives you a written record to check against later. It is the fastest way to convert a happy blur into something you can use.',
          'The next day, match the photographs to the names while the day is fresh. It takes ten minutes and it is the difference between remembering the wedding and remembering the people.',
        ],
      },
      {
        id: 'week-before',
        heading: 'The week before',
        paragraphs: [
          'If you are close to the couple, you may get the guest list. If you are not, ask your partner or your host for a short briefing. Five names and how you know them is enough to transform the day.',
          'Write the briefing down the same evening, while the person explaining it is still available to correct you. A list in your head will be gone by Saturday.',
          'Decide in advance what you will do about photographs. Taking two minutes to capture the table plan and the order of service gives you a written record that will be useful the next day.',
        ],
      },
      {
        id: 'aftermath',
        heading: 'The days after',
        paragraphs: [
          'The day after a wedding, most people have a warm blur and very few names. Fifteen minutes with the photographs is the highest-value review you will do all week.',
          'Work through the pictures with people in them and match faces to names while the conversations are still fresh. Add a card for anyone you spoke to at length and would like to see again.',
          'Then send one or two messages. A short note to the person you spent an hour talking to is both good manners and a second review, and it is how a good conversation becomes a friendship.',
        ],
      },
      {
        id: 'small',
        heading: 'Small talk that carries names',
        paragraphs: [
          'The most useful thing you can do at a wedding is ask people how they know the couple. It starts a real conversation and, almost always, produces the name in context: "I am Anita, I work with Rachel."',
          'Listen for the name in that sentence and repeat it once. Then you have the name, the relationship and the cue, all from one question that people are delighted to answer.',
          'Do this four or five times during the day and you will leave knowing more people properly than most guests, without once looking like you were collecting them.',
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
      {
        id: 'why-effort',
        heading: 'Why the effort feels wrong at first',
        paragraphs: [
          'Retrieval practice feels harder than rereading, and that is the point. When you try to recall a name before seeing it, you are doing the work that strengthens the memory. When you read a list of names, you are doing something that feels productive and mostly is not.',
          'This is why a good practice round shows you everything except the name. The place, the detail, the face, and a gap where the name should be. Filling that gap is the exercise.',
          'Expect the first few rounds to feel slightly uncomfortable. That discomfort is the retrieval working, not the system failing, and it fades as the names become secure.',
        ],
      },
      {
        id: 'two-minutes',
        heading: 'Two minutes, done properly',
        paragraphs: [
          'A good round is short and calm. Ten names, one at a time, no timer and no score. If you have two minutes in a queue, that is a round. If you have ten minutes, do two rounds and stop.',
          'The best moment to practise is just before you are likely to need the names. Ten cards before a parents\' evening, or five before a meeting with a new team, beats an hour on a Sunday with no context.',
          'Then close it. The app will bring the names back when they are due, which is exactly the behaviour that makes the whole system work without willpower.',
        ],
      },
      {
        id: 'scheduling',
        heading: 'Scheduling around real life',
        paragraphs: [
          'A schedule that assumes a quiet Sunday will fail in a busy week. Build the habit around moments you already have: the kettle, the queue, the two minutes before a meeting starts.',
          'If you miss three days, do not restart and do not compensate. Pick up where you left off. The intervals are a guide to spacing, not a contract you can break.',
          'The best sign that a schedule is working is that it feels almost too easy. Ten names, once, in a gap. That is the design.',
        ],
      },
      {
        id: 'evidence',
        heading: 'What the evidence says, briefly',
        paragraphs: [
          'The spacing effect is one of the most replicated findings in the study of learning: material reviewed at intervals is retained far better than the same material reviewed in one block. The retrieval effect is the other half: trying to recall strengthens memory more than rereading does.',
          'Both findings come from laboratory work on words and facts, and names behave the same way because they are a kind of fact attached to a face. The app applies both: spaced intervals, and a cue with the answer hidden.',
          'What the evidence does not support is cramming, streaks or scores. Those feel motivating and do very little for long-term retention, which is why none of them are in Wheel It Names.',
        ],
      },
      {
        id: 'names-vs',
        heading: 'Why names suit this better than facts',
        paragraphs: [
          'Spaced repetition has a reputation as a chore, mostly because it is applied to things you have to learn and do not care about. Names are the opposite: they are attached to people you actually want to know.',
          'That changes the emotional weight. Reviewing ten names is not a study session, it is a two-minute reminder of the people you met last week. The same mechanism, with a friendlier purpose.',
          'It also means the review has an immediate payoff. You will use the name the next day, in a real conversation, and the memory will strengthen in the way that matters most.',
        ],
      },
    ],
  },
];
