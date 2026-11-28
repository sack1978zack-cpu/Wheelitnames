#!/usr/bin/env python3
"""One-off: adds two substantive sections to each guide that was under the
900-word floor. Copy is written in place, in British English, with sources
already cited in the guide's sources line."""
import re
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent / 'src/content/index.mjs'
text = SRC.read_text()

ADDITIONS = {
    'what-to-say-when-you-forget-a-name': [
        ('scripts', 'Four scripts for four situations', [
            'At work, with a colleague you see weekly: "I know your face and I have gone completely blank on your name. Remind me?" Short, warm, and it treats the gap as ordinary.',
            'At a school gate, with a parent you have chatted to twice: "I am so sorry, your name has gone completely. We spoke by the gate last week." The place does half the work, and it shows you remember the conversation even if the label has slipped.',
            'At a family gathering, with a relative by marriage: "Help me out, remind me of your name." Nobody in a family expects to be remembered by everyone, and asking is far better than a vague "hello you".',
            'After a long gap, with someone who clearly knows you well: "I am going to be honest, I have completely lost your name, and I am embarrassed about it. Remind me?" The honesty lands better than a bluff, almost every time.',
        ]),
        ('avoidance', 'The cost of avoidance', [
            'The alternative to asking is avoidance, and it is more expensive than it looks. You start taking a different route past the desk. You leave the school pick-up two minutes later. You stop going to the thing where the person might be.',
            'None of that is a conscious decision, which is what makes it corrosive. A single unasked question turns into a small, unspoken withdrawal from a relationship you actually value.',
            'The moment you ask, the avoidance stops. It is often the shortest path back to an ordinary friendship, and it costs one slightly awkward sentence.',
        ]),
    ],
    'why-we-forget-names': [
        ('what-to-do', 'What to do with this, practically', [
            'If names are arbitrary labels, give them a hook: a picture, a rhyme, a place. If introductions divide your attention, give the name one deliberate second and then write it down. If retrieval is slower than it used to be, use a cue rather than effort.',
            'None of this requires a better memory. It requires a small set of habits that make up for the way memory actually works, which is the whole point of keeping notes on the people you meet.',
            'The reassuring part is that the same findings explain why a simple system works so well. You are not fighting your memory; you are giving it a second route to the same information.',
        ]),
        ('myth', 'Three myths worth dropping', [
            'The first myth is that you are either good with names or you are not. In practice, most of the difference between people comes from what they do at the moment of introduction and afterwards, not from raw ability.',
            'The second is that repeating a name many times in a row helps. It feels useful and mostly is not; spaced retrieval is what makes a name stick.',
            "The third is that forgetting someone's name means you do not care. Attention, noise and divided focus explain far more forgetting than indifference does, which is why the kindest response to a blank is to give the name and move on.",
        ]),
    ],
    'remembering-names-at-a-networking-event': [
        ('room', 'Reading the room', [
            'Most events have a rhythm: a noisy arrival, a talk or a formal bit, then a quieter period with drinks. The quiet period is where conversations happen and where names are learned. The noisy arrival is where names are lost.',
            'If you can choose, arrive early. The first twenty people in a room are easy to meet one at a time, and they are often the ones you will talk to properly later. Arriving late means meeting everyone at once, in a crowd, at volume.',
            'Position yourself away from the speakers and the door. A corner with three people is a conversation; the middle of the room with thirty is a scrum.',
        ]),
        ('honest', 'Being honest about your memory', [
            'A short, cheerful admission early in a conversation does more for you than any technique. "I am terrible with names, so bear with me" gives the other person permission to repeat theirs and removes the pressure from both sides.',
            'It also sets up the second ask, which is the one that matters most. If you need the name again ten minutes later, you have already made it a joke you both understand rather than an insult.',
            'People judge the effort far more than the memory. The person who asks twice and gets it right is remembered more warmly than the person who never asks and never gets it right.',
        ]),
    ],
    'starting-a-new-job-learning-names': [
        ('tools', 'Use the tools the job already gives you', [
            'A new job usually comes with artefacts that do the work for you: an org chart, a team page, a seating plan, a calendar of recurring meetings. Each one is a free review, if you look at it with names in mind rather than admin.',
            'The org chart is especially useful in the first week, because it gives you the shape of the place before you know the people. Learn the names of the five people closest to you in it, and let the rest fill in as you meet them.',
            'Meeting invites are a quiet daily review. Before each one, glance at who is coming. Two seconds, and you arrive knowing who you are about to speak to.',
        ]),
        ('mistakes', 'The three mistakes new starters make', [
            'The first is trying to learn everyone in week one. It cannot be done, and the attempt burns the attention you need for the people you will actually work with.',
            'The second is not writing anything down, on the grounds that it will stick. It will not, and the colleague whose name you got wrong three times in a fortnight notices.',
            'The third is never asking for pronunciation. A name said wrongly every day for a year is a small, constant irritation that a five-second question in week one would have prevented.',
        ]),
    ],
    'for-teachers-learning-thirty-names': [
        ('parents', 'Parents and carers, too', [
            "The class list is only half the names. Parents and carers arrive at the gate, at parents' evening and at events, and they are harder because you see them less often and often in groups.",
            "Attach a parent to their child in your notes. \"Ravi's dad, blue van, talks about cricket\" is a cue that works at the gate in a way that a surname never would.",
            'Keep it separate from the pupil records. A personal notebook about the people you meet is not a school system, and it should not try to be one.',
        ]),
        ('handover', 'At the end of the year', [
            'When a class moves on, your notes about them should go too. That is a privacy point as much as a practical one: the reasons you needed their names have ended, and the notes should follow.',
            'Delete the pupils and parents at the end of the year, or archive them and delete at the start of the next. What you keep is the technique, not the data.',
            'The exception is the handful of colleagues you now know well. Those belong in your real contacts, which is exactly what the archive action is for.',
        ]),
    ],
    'how-to-ask-someone-to-repeat-their-name': [
        ('phones', 'When you cannot hear at all', [
            'Loud rooms, bad phone lines and masks all create the same problem: the name arrives as a shape rather than a sound. Asking is the only fix, and asking early is much easier than asking late.',
            'A useful sentence for a noisy room: "I missed that, the room is loud. Say it again?" It puts the blame on the room, which is where it belongs, and it is true.',
            'On a video call, ask for the spelling in the chat. It is a normal thing to do, it gets you a written record, and it does not interrupt the conversation.',
        ]),
        ('check', 'Checking you have it right', [
            'Repeating a name back is the single best way to confirm you heard it, and it is a natural part of a good introduction. "Anita, yes?" takes a second and settles it.',
            'If you are not sure of the pronunciation, say it and invite correction in the same breath: "Anita, with the stress on the first bit?" People correct a friendly attempt far more readily than they volunteer a correction unprompted.',
            'Then write it down while it is still in your ears. A name you have just confirmed is the easiest one you will ever record.',
        ]),
    ],
    'memory-palace-for-names': [
        ('choosing-images', 'Choosing images that actually stick', [
            'The best images are concrete, exaggerated and, ideally, moving. A man called Mark becomes a giant marker pen, wobbling. A woman called Holly becomes a holly bush that scratches as you pass.',
            'Abstract associations do not work. "Mark reminds me of marketing" is a thought, not an image, and thoughts slide off. You need something you could draw.',
            'If an image will not stay, it is usually too polite. Make it bigger, louder or more ridiculous until it holds. Nobody is watching, and the sillier the image the less likely it is to be confused with another.',
        ]),
        ('practice', 'Practising the route before you need it', [
            'Build the route once, at home, with names you already know. Walk it aloud. Add an image, then walk it again. Ten minutes of practice is enough to make the technique usable in a real introduction.',
            'Then use it for a real occasion: a party, a class, a first day. Afterwards, walk the route and write down whatever survived. You will be surprised how much does.',
            'Like any skill, it improves with use. The first attempt is slow and slightly self-conscious. The fifth is quick enough to do while shaking hands.',
        ]),
    ],
    'remembering-partners-family-names': [
        ('siblings', 'Siblings, partners and children', [
            "Family networks are dense, and the most useful thing you can note is who belongs with whom. \"Rachel, Tom's sister, married to James, two children\" tells you more at a glance than a job title ever will.",
            'Children are a particular case, because they change quickly and you may meet them at very different ages. Note the name and the age at the time, and update it when you next see them.',
            "Pets are not a joke here; they are some of the strongest retrieval cues in a family. The greyhound's name will bring the owner back faster than anything else on the card.",
        ]),
        ('awkward', 'The awkward relatives', [
            'Every family has a relationship that is complicated: the uncle nobody mentions, the cousin who fell out with someone, the ex who is still at Christmas. You do not need the history to get the name right.',
            'Note the name and the neutral facts, and let your partner fill in the rest in the car. A private note is not the place for family politics, and getting the name right is the only job you actually have.',
            'If you are unsure whether to use a name, use it. A friendly "hello, how are you?" with the correct name will land well in almost every situation, and the alternative, avoiding the person, lands badly in all of them.',
        ]),
    ],
    'getting-names-right-pronunciation': [
        ('varies', 'When the same name varies by family', [
            'Many names have more than one accepted pronunciation, and which one is right depends on the family. Ree-ann and Ray-ann are both Ann(e); the person in front of you is the authority.',
            'That means asking is not a sign of ignorance; it is the only way to be correct. "Is that Ree-ann or Ray-ann?" is a question people answer gladly, because it shows you are paying attention to them rather than to the spelling.',
            'Once you know, use it consistently. Switching between two pronunciations reads as not having listened, even if you were being flexible.',
        ]),
        ('respect', 'Why this matters more than it seems', [
            'A name is one of the few things a person carries everywhere. Getting it right is a small, repeated act of respect; getting it wrong, repeatedly, is a small, repeated signal that they are not quite worth the effort.',
            'The effort involved is genuinely tiny: ask once, write the sound down, say it aloud before you meet again. That is perhaps thirty seconds in total, spread across months.',
            'It is also one of the cheapest ways to be memorable for the right reason. People remember the person who learned to say their name.',
        ]),
    ],
    'remembering-names-at-weddings': [
        ('week-before', 'The week before', [
            'If you are close to the couple, you may get the guest list. If you are not, ask your partner or your host for a short briefing. Five names and how you know them is enough to transform the day.',
            'Write the briefing down the same evening, while the person explaining it is still available to correct you. A list in your head will be gone by Saturday.',
            'Decide in advance what you will do about photographs. Taking two minutes to capture the table plan and the order of service gives you a written record that will be useful the next day.',
        ]),
        ('aftermath', 'The days after', [
            'The day after a wedding, most people have a warm blur and very few names. Fifteen minutes with the photographs is the highest-value review you will do all week.',
            'Work through the pictures with people in them and match faces to names while the conversations are still fresh. Add a card for anyone you spoke to at length and would like to see again.',
            'Then send one or two messages. A short note to the person you spent an hour talking to is both good manners and a second review, and it is how a good conversation becomes a friendship.',
        ]),
    ],
    'using-spaced-repetition-to-learn-names': [
        ('scheduling', 'Scheduling around real life', [
            'A schedule that assumes a quiet Sunday will fail in a busy week. Build the habit around moments you already have: the kettle, the queue, the two minutes before a meeting starts.',
            'If you miss three days, do not restart and do not compensate. Pick up where you left off. The intervals are a guide to spacing, not a contract you can break.',
            'The best sign that a schedule is working is that it feels almost too easy. Ten names, once, in a gap. That is the design.',
        ]),
        ('evidence', 'What the evidence says, briefly', [
            'The spacing effect is one of the most replicated findings in the study of learning: material reviewed at intervals is retained far better than the same material reviewed in one block. The retrieval effect is the other half: trying to recall strengthens memory more than rereading does.',
            'Both findings come from laboratory work on words and facts, and names behave the same way because they are a kind of fact attached to a face. The app applies both: spaced intervals, and a cue with the answer hidden.',
            'What the evidence does not support is cramming, streaks or scores. Those feel motivating and do very little for long-term retention, which is why none of them are in Wheel It Names.',
        ]),
    ],
}


def js_str(value: str) -> str:
    return "'" + value.replace('\\', '\\\\').replace("'", "\\'") + "'"


def block(sections) -> str:
    out = []
    for sid, heading, paragraphs in sections:
        out.append('      {\n')
        out.append(f"        id: '{sid}',\n")
        out.append(f"        heading: {js_str(heading)},\n")
        out.append('        paragraphs: [\n')
        for p in paragraphs:
            out.append(f"          {js_str(p)},\n")
        out.append('        ],\n')
        out.append('      },\n')
    return ''.join(out)


for slug, sections in ADDITIONS.items():
    marker = f"slug: '{slug}',"
    start = text.index(marker)
    # Find the end of this guide's sections array: the closing "    ],\n  },\n" after it.
    end = text.index('\n    ],\n  },', start)
    text = text[:end] + '\n' + block(sections).rstrip('\n') + text[end:]

SRC.write_text(text)
print('expanded', len(ADDITIONS), 'guides')
