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
        ('the-supermarket', 'The supermarket problem', [
            'The most common place a forgotten name catches up with you is not a meeting room. It is a supermarket aisle, a school car park or a train platform, where there is no agenda to hide behind. Someone says hello with real warmth, and you have four seconds to decide what to do.',
            'The worst option is the one most people choose: a bright, general greeting and a fast exit. It works once. The second time it happens, the other person notices, and the third time they stop saying hello. What looked like a small social saving quietly costs a relationship.',
            'The better habit is a small, honest sentence and then a real conversation. "I am so sorry, remind me of your name." Most people will tell you, and many will add where you last met, which is exactly the cue you needed. You leave the aisle with the name, the context, and a warmer exchange than the escape would have given you.',
        ]),
        ('repair-after', 'Repairing things afterwards', [
            'If you did the bright-and-exit thing, it can be repaired. The next time you see the person, name it before they do: "I saw you in the Co-op last week and I completely blanked on your name. I am sorry." That sentence does three useful things at once. It shows you recognised them, it shows you cared enough to come back to it, and it gives them permission to be generous.',
            'Most people have done the same thing themselves, often that week. The awkwardness you are imagining is usually much larger in your head than in theirs, and an honest repair is usually met with relief rather than judgement.',
            'If you are likely to see the person again in a specific setting, note them now, with the place and the detail. The repair is the moment to write it down, not a later moment you will forget.',
        ]),
    ],
    'why-we-forget-names': [
        ('face-name', 'Faces and names are stored differently', [
            'A face is processed as a whole pattern, quickly and largely automatically. You can recognise someone you last saw a decade ago, in a different haircut, without effort. Names are different: they behave more like a fact you have to look up, attached to a person rather than part of them.',
            'Research on naming describes this as a two-stage process. You recognise the person, which produces a warm sense of familiarity, and then you retrieve the name, which is a separate lookup. The lookup can fail while the recognition succeeds, which is exactly why you can be certain you know someone and still have nothing to call them.',
            'Once you know that these are two different jobs, the experience makes more sense. It is not that you have forgotten the person. It is that the label has come loose.',
        ]),
        ('older', 'What changes as we get older', [
            'Most people notice names getting harder in their forties and fifties, and assume the worst. In ordinary healthy ageing, the usual change is speed of retrieval rather than loss of knowledge. The name is still there; it takes a moment longer to arrive.',
            'That matters for how you respond. Pushing harder at a retrieval that is already slow tends to make it slower. Giving it a cue, a place, a first letter or a context, usually works better than effort alone.',
            'It also matters for how you design your own system. If retrieval is slower, a written note is worth more, not less. The note is doing the lookup for you at the exact moment the lookup is least reliable.',
        ]),
    ],
    'remembering-names-at-a-networking-event': [
        ('badges', 'Use the badges, carefully', [
            'If the event provides name badges, use them, but use them the way a polite person would: glance once, then talk to the face. Reading a badge while someone is speaking to you is worse than not knowing the name at all.',
            'Badges are particularly useful at the end of a conversation, when you are noting the person down. Take thirty seconds in a quiet spot to write the card properly while the badge and the conversation are both fresh.',
            'If a badge is hand-written and ambiguous, ask. "Is that Anita with an i?" is a natural question and settles it for good.',
        ]),
        ('leaving', 'Leaving well, and what to send afterwards', [
            'The last thirty seconds of a conversation are the best place to lock a name in. "It was good to meet you, Dan" does the job in four words, and it gives the other person a chance to correct you while correcting is still easy.',
            'If you are collecting several people in one evening, a short note at the door pays for itself. Name, where you spoke, one detail, and what you said you would do. Two minutes at the door beats an hour of reconstruction the next morning.',
            'The follow-up message the next day is a second review disguised as good manners. "Hello Anita, we met by the coffee at the Leeds event." Keep it short, reference something specific, and do not attach a request unless you actually have one.',
        ]),
    ],
    'starting-a-new-job-learning-names': [
        ('buddy', 'Find one person who can check you', [
            'Every new job has someone who knows everyone: the person on reception, the office manager, the longest-serving colleague on your floor. Asking them once, early, whether you have a name right is worth a week of guessing.',
            'Choose your moment and keep it small. "Can I check I have this right, is it Niamh as in Neev?" is a question people are happy to answer. A running commentary of your uncertainties is not.',
            'Write the correction down straight away. Asking the same person twice because you did not note the answer is the thing that actually wears thin.',
        ]),
        ('first-weeks', 'The first six weeks in practice', [
            'Week one is a flood; weeks two to four are where the gaps show. By the end of the first month you will know the people you work with daily and be hazy on everyone else. That is normal, and it is the moment to spend five minutes reviewing the cards for the people you see weekly rather than daily.',
            'Week five and six are when the second wave arrives: the people from other teams, the contractors, the regular visitors. Add them as you meet them rather than promising yourself you will look them up later.',
            'At the end of the first month, export a backup. Your phone has been in a bag, on a canteen table and possibly in a taxi. Ten seconds of housekeeping protects everything you have learned.',
        ]),
    ],
    'for-teachers-learning-thirty-names': [
        ('first-lesson', 'The first lesson, minute by minute', [
            'Stand at the door and greet each pupil by name as they come in. With a seating plan in your hand and thirty faces in front of you, this is alarming for the first two minutes and then it becomes a rhythm. Say the name, look at the face, let them in.',
            'Do not test yourself publicly. If a name will not come, look at the plan without comment and carry on. Pupils do not mind you checking; they mind being made into the quiz.',
            'By the end of the first lesson you will have said every name at least once, attached to the correct face, in the correct seat. That single pass is worth more than an hour of studying photographs at home.',
        ]),
        ('pronunciation-class', 'Names that need care in a class', [
            'A class list often contains names from several languages, and some will be unfamiliar to you. The work is the same as anywhere else, but the stakes are higher, because a pupil who is never named correctly may stop correcting and start avoiding.',
            'Ask privately, early, and write the sound in your own notation. "How do you say your name?" takes a moment at the door or after a lesson, and it is a question that reads as respect rather than ignorance.',
            'Then use it. A name said correctly in week one is a small, repeated signal that this is a room where people are seen. That is worth more than any display on the wall.',
        ]),
    ],
    'how-to-ask-someone-to-repeat-their-name': [
        ('groups', 'When there are several people at once', [
            'A group introduction is the hardest case, because everyone says their name in a rush and everyone is also thinking about their own. The trick is to take them one at a time. "Sorry, start with me: your name again?"',
            'Then go round in order and repeat each name back as you hear it. "So that is Rachel, Tom, Anita and Sam." It takes eight seconds and turns a blur into a list. Nobody minds; most people are quietly grateful, because they were about to forget too.',
            'If there are more than five, write them down as soon as you sit down. A short note in the gap beats trying to hold a room in your head.',
        ]),
        ('difficult-sounds', 'Sounds your language does not have', [
            'Some names contain sounds that do not exist in English, and no amount of good will makes them easy on the first attempt. The useful approach is to ask for the sound slowly, try it, and accept correction without embarrassment.',
            'A practical trick: ask the person to say the name twice, once slowly and once at normal speed. The slow version gives you the pieces; the normal version gives you the rhythm and the stress, which matter more than any individual consonant.',
            'Record it in your own spelling, with the stressed syllable in capitals. Your notation does not need to be correct by any standard; it needs to be readable by you in the corridor before the next meeting.',
        ]),
    ],
    'memory-palace-for-names': [
        ('worked-example', 'A worked example, start to finish', [
            'Suppose you meet four people at a neighbour\'s barbecue: Rachel, who has an allotment; Dan, who cycles everywhere; Anita, who is a nurse; and Tom, who is moving house next month.',
            'Your route has six stops. At the front door, Rachel is digging a huge vegetable patch in your hallway. On the shoe rack, Dan\'s bicycle is balanced on the shoes. On the hall table, Anita is bandaging the table leg. At the kitchen doorway, Tom is carrying a sofa through it sideways.',
            'Walk the route once, in order, before you sit down. Do not add more stops than you have people. The next day, walk it again. By the third day the images will have become attached to the names, and the written cards will carry the details after that.',
        ]),
        ('limits', 'Where the technique stops working', [
            'A memory palace is excellent for a handful of names over a day or two, and poor for a hundred names over a year. The images fade if they are never walked, and a route holding four sets of images becomes a muddle.',
            'It is also difficult to use while you are being introduced, because building an image takes a second or two of apparent distraction. Practise it at home first, with names you already know, until it is quick enough to do while nodding.',
            'The honest summary: use the palace to bridge the first two days, and use written notes to carry the rest. Neither replaces the other, and together they are very hard to beat.',
        ]),
    ],
    'remembering-partners-family-names': [
        ('first-meeting', 'The first meeting, handled well', [
            'The first time you meet a partner\'s family, the pressure is doing the forgetting, not the remembering. You are meeting eight people at once, in a house you do not know, with a partner who is also nervous.',
            'Lower the target. Aim to leave with four names and four details, not twelve. The people who matter most on the day are the ones you will see most often over the next year, and they are usually the ones you actually spoke to.',
            'In the car on the way, ask your partner to run the names once more. Write them down when you stop. Nobody expects you to arrive knowing everyone; they expect you to make an effort, and notes are an effort that shows up later as getting it right.',
        ]),
        ('annual', 'The once-a-year problem', [
            'Some relatives you see once a year, at the same event, every time. Those are the names most likely to go, because there is no natural review in between and the occasion is dense.',
            'Before the event, look at the cards for five minutes. Not a study session; a glance at who is coming and one detail each. Then use the name early when you greet them, which closes the loop and does most of the work.',
            'Afterwards, update anything that changed: a new baby, a move, a job. Those updates are what make the next year\'s glance useful rather than stale.',
        ]),
    ],
    'getting-names-right-pronunciation': [
        ('names-you-know', 'Names you think you know', [
            'Some of the errors that sting most are not unusual names at all. They are ordinary names said the wrong way: the Siobhan who is not "see-ob-han", the Naomi with a different stress from the one you expected, the Graham who is definitely not "gram".',
            'The safest habit is to listen before you assume. When someone says their own name, hear it rather than pattern-matching it to the nearest familiar name. If it differs from what you expected, note the difference immediately, because your expectation will overwrite your memory within minutes.',
            'If you have known someone for years under the wrong pronunciation, you can still fix it. "I have been saying this wrong for two years, sorry. How is it really?" is a slightly awkward sentence that people almost always take well.',
        ]),
        ('written-names', 'When the written name and the spoken name differ', [
            'Many names are spelled one way and said another, and many more are spelled the same and said differently by different families. The spelling is for writing; the sound is for talking. Treat them as two separate facts and record both.',
            'For emails and invitations, ask for the spelling even if you have heard the name many times. "And how do you spell that?" takes five seconds and prevents the more public error of a misspelt name in a greeting.',
            'For anything formal, wedding invitations or a name on a card, get it confirmed in writing before it is printed. That is not pedantry; it is the difference between a keepsake and an apology.',
        ]),
    ],
    'remembering-names-at-weddings': [
        ('plus-one', 'If you are the plus-one', [
            'Being the plus-one at a wedding is its own challenge: a whole family, a whole friendship group, and nobody expects you to know anyone. That low expectation is also your opportunity, because four or five names learned properly will make you memorable for the right reasons.',
            'Ask your partner for a briefing in the car or on the train: who the key people are, how you know them, and one detail each. Write it down at the first quiet moment, before the ceremony starts.',
            'During the day, concentrate on the people at your table. You have three hours and eight people; those are the names you can genuinely keep, and they are the people you are most likely to see again.',
        ]),
        ('speeches', 'The names that get said out loud', [
            'Speeches are a gift for name learning, because the important names are repeated, in context, in front of you. Listen for the names that come up more than once: those are the people at the centre of the day, and they are worth noting.',
            'A photograph of the order of service or the seating plan, taken while it is still on the table, gives you a written record to check against later. It is the fastest way to convert a happy blur into something you can use.',
            'The next day, match the photographs to the names while the day is fresh. It takes ten minutes and it is the difference between remembering the wedding and remembering the people.',
        ]),
    ],
    'using-spaced-repetition-to-learn-names': [
        ('why-effort', 'Why the effort feels wrong at first', [
            'Retrieval practice feels harder than rereading, and that is the point. When you try to recall a name before seeing it, you are doing the work that strengthens the memory. When you read a list of names, you are doing something that feels productive and mostly is not.',
            'This is why a good practice round shows you everything except the name. The place, the detail, the face, and a gap where the name should be. Filling that gap is the exercise.',
            'Expect the first few rounds to feel slightly uncomfortable. That discomfort is the retrieval working, not the system failing, and it fades as the names become secure.',
        ]),
        ('two-minutes', 'Two minutes, done properly', [
            'A good round is short and calm. Ten names, one at a time, no timer and no score. If you have two minutes in a queue, that is a round. If you have ten minutes, do two rounds and stop.',
            'The best moment to practise is just before you are likely to need the names. Ten cards before a parents\' evening, or five before a meeting with a new team, beats an hour on a Sunday with no context.',
            'Then close it. The app will bring the names back when they are due, which is exactly the behaviour that makes the whole system work without willpower.',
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
