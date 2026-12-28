import type { WellbeingItem } from "@/services/types";

/**
 * SAMPLE CURATED CONTENT for the Wellbeing Space.
 * These are illustrative pieces written for the demo, not clinical advice or real published sources.
 * Every item is labelled as sample in the UI.
 */
export const WELLBEING_ITEMS: WellbeingItem[] = [
  {
    slug: "when-everything-feels-heavy",
    title: "When everything feels heavy",
    summary:
      "For the hours when everything feels like a lot. A short note to read slowly, plus one small way to make the next hour lighter.",
    kind: "perspective",
    readMinutes: 4,
    moods: ["low", "heavy"],
    topics: ["belonging", "body"],
    sections: [
      {
        heading: "You don't have to fix it all right now",
        paragraphs: [
          "When everything feels heavy, the mind often turns “I feel awful” into “something is wrong with me”. One is a feeling; the other is a verdict. You don't have to argue with either. Start by letting this hour be difficult without making it a report card on your life.",
        ],
      },
      {
        heading: "Make the next hour smaller",
        paragraphs: [
          "Heaviness gets louder when the future arrives all at once. Try shrinking the frame to the next sixty minutes and choose one small comfort.",
        ],
        bullets: [
          "Drink some water or eat something small if you haven't yet.",
          "Open a window, step outside, or simply change rooms for two minutes.",
          "Send one low-effort message to someone safe: “Hey, rough day. Free to chat later?”",
          "Pick one body comfort — a blanket, a warm shower, or a stretch on the floor.",
        ],
      },
      {
        heading: "If it stays heavy",
        paragraphs: [
          "If this feeling sticks around for more than a couple of weeks, keeps you away from class or people, or comes with thoughts of hurting yourself, tell someone you trust and reach out to a counsellor or a helpline. You deserve support that is bigger than a webpage.",
        ],
      },
    ],
    tryThis: { label: "Breathe with Mithra for two minutes", href: "/relief?tool=breathing" },
    chatPrompt: "I feel like everything is heavy today. Can you help me make the next hour a little lighter?",
    isSample: true,
  },
  {
    slug: "exam-season-nerves",
    title: "Exam-season nerves without the spiral",
    summary:
      "A practical way to stop worry from turning into a spiral, shrink a scary syllabus into the next doable step, and look after yourself while you study.",
    kind: "guide",
    readMinutes: 5,
    moods: ["heavy", "okay"],
    topics: ["exams"],
    sections: [
      {
        heading: "Give worry a time and a place",
        paragraphs: [
          "Exam worry likes to spread across the whole day. Instead of fighting every worried thought, try a ten-minute “worry window” at a set time. When a worry shows up outside it, jot down two or three words and tell yourself you'll look at it later.",
          "During the window, separate what you can act on from what you can't. A worry you can act on becomes a task. A worry you can't act on gets acknowledged and parked — it does not need a plan tonight.",
        ],
      },
      {
        heading: "Shrink the task below the size of the fear",
        paragraphs: [
          "“Revise everything” is not a task; it's a mood. Make the next step small enough to start while still feeling nervous.",
        ],
        bullets: [
          "Open the notes to one topic and read only the headings.",
          "Write three bullet points from memory, then check them.",
          "Do five practice questions — not a full paper.",
          "Use a short timer and decide what “done enough for now” looks like before you begin.",
        ],
      },
      {
        heading: "Look after the body that has to sit the exam",
        paragraphs: [
          "Sleep, food and movement are not rewards for finishing revision; they are part of how you think. A ten-minute walk, a proper meal and a consistent wake-up time will do more than one more hour of guilt-driven scrolling. If exam stress is affecting your sleep or mood most days, consider talking to a counsellor.",
        ],
      },
    ],
    tryThis: { label: "Start a 10-minute focus block", href: "/relief?tool=focus&minutes=10" },
    chatPrompt: "Exam season is making me anxious. Can you help me break down what to do next?",
    isSample: true,
  },
  {
    slug: "sleep-when-your-brain-wont-stop",
    title: "When your brain won't switch off at night",
    summary:
      "A gentle wind-down routine for busy student nights, and what to do when you're lying awake doing maths with tomorrow.",
    kind: "guide",
    readMinutes: 4,
    moods: ["low", "heavy", "okay"],
    topics: ["sleep"],
    sections: [
      {
        heading: "Park the thoughts before bed",
        paragraphs: [
          "A lot of nighttime thinking is just unfinished admin. Ten minutes before bed, write down what's on your mind and one next step for each item. You are not solving it now; you are telling your brain where it lives so it can stop holding it for you.",
        ],
      },
      {
        heading: "Make the bed a place for sleep",
        paragraphs: ["Small signals matter more than perfect routines."],
        bullets: [
          "Dim the lights and step away from bright screens for the last fifteen minutes.",
          "Keep your wake-up time roughly steady, even after a poor night.",
          "If you're wide awake for what feels like twenty minutes, get up and do something dull in low light until you feel sleepy again.",
          "Skip the late caffeine and the 1 a.m. “one more episode” negotiation when you can.",
        ],
      },
      {
        heading: "When it keeps happening",
        paragraphs: [
          "A rough night before an exam is common. If poor sleep lasts for weeks, comes with loud snoring, low mood or daytime sleepiness that affects your classes, speak to a health professional. This page is a starting point, not a diagnosis.",
        ],
      },
    ],
    tryThis: { label: "Try a two-minute breathing pause", href: "/relief?tool=breathing" },
    chatPrompt: "I can't switch my brain off at night. What can I try tonight?",
    isSample: true,
  },
  {
    slug: "friendship-friction",
    title: "After a friendship wobble",
    summary:
      "When a friend goes quiet or a small thing turns into a big feeling, here is a way to sift what happened from the story you're telling yourself.",
    kind: "guide",
    readMinutes: 4,
    moods: ["heavy", "okay"],
    topics: ["relationships"],
    sections: [
      {
        heading: "Separate the facts from the translation",
        paragraphs: [
          "Your friend left your message on read. That's the fact. “They're done with me” is the translation. The translation might be right, but it is not the only possible one — they could be overwhelmed, asleep, or waiting until they have the energy to reply properly.",
        ],
      },
      {
        heading: "Ask a curious question, not a courtroom one",
        paragraphs: [
          "If you want to repair things, keep the first message short and easy to answer. Try: “Hey, I noticed we haven't really talked this week. I miss you. Is everything okay on your side?” That gives them room to explain without putting them on trial.",
        ],
      },
      {
        heading: "You get to choose your part",
        paragraphs: [
          "If something they said hurt you, say what you felt and what you need, without assigning a motive. And if this friendship consistently leaves you feeling small, you are allowed to take space. Repair is an option, not an obligation.",
        ],
      },
    ],
    tryThis: { label: "Write it out with Mithra", href: "/chat?q=A%20friendship%20feels%20off%20and%20it%27s%20on%20my%20mind" },
    chatPrompt: "A friendship feels off and it's on my mind. Can you help me think about what to say?",
    isSample: true,
  },
  {
    slug: "roommate-boundaries",
    title: "Roommate boundaries that don't feel like a fight",
    summary:
      "A tiny script for asking for what you need in a shared room — without turning one annoying habit into a character judgement.",
    kind: "practice",
    readMinutes: 4,
    moods: ["heavy", "okay"],
    topics: ["relationships"],
    sections: [
      {
        heading: "Pick one thing, not the whole list",
        paragraphs: [
          "When you've been biting your tongue, it's tempting to bring every irritation at once. Choose the one thing that would make the biggest difference this week — noise at midnight, dishes, guests, lights — and start there.",
        ],
      },
      {
        heading: "Use feeling + situation + small ask",
        paragraphs: ["Write it in three short parts before you say it out loud."],
        bullets: [
          "“I feel wired when the light is on after midnight.”",
          "“I need to be asleep around 11 on weekdays.”",
          "“Could we try a desk lamp after 11, or headphones for late videos?”",
        ],
      },
      {
        heading: "Agree on a time to check back",
        paragraphs: [
          "End with a low-pressure follow-up: “Want to see how this week goes and check in on Sunday?” If the conversation keeps going badly, or you feel unsafe in your room, involve your hostel warden or student support office. Boundaries are not rude; they are how shared space stays livable.",
        ],
      },
    ],
    tryThis: { label: "Practise the conversation with Mithra", href: "/chat?q=My%20roommate%20situation%20is%20bothering%20me" },
    chatPrompt: "My roommate situation is bothering me and I want to talk about it without starting a fight.",
    isSample: true,
  },
  {
    slug: "break-up-first-aid",
    title: "A first-aid kit for a break-up",
    summary:
      "For the days after something ends: a few small things that make the grief a little more bearable while your heart catches up.",
    kind: "perspective",
    readMinutes: 4,
    moods: ["low", "heavy"],
    topics: ["relationships", "belonging"],
    sections: [
      {
        heading: "Let it be a loss",
        paragraphs: [
          "Even if you saw it coming, a break-up is a loss: of a person, a routine, a version of the future. You don't have to be over it by next week, and you don't have to prove that you're handling it well.",
        ],
      },
      {
        heading: "Make contact a little harder",
        paragraphs: ["This is not about games. It's about giving your nervous system a break from the slot machine of checking their profile."],
        bullets: [
          "Mute or archive the conversation for a week instead of rereading it at midnight.",
          "Tell one trusted person what happened so you don't have to carry it alone.",
          "Put one thing in your week that has nothing to do with them: a walk, a friend, a film, the gym.",
          "Write the unsent message in your notes app. You never have to send it.",
        ],
      },
      {
        heading: "When the sadness feels too big",
        paragraphs: [
          "Break-ups can stir up old grief or dark thoughts. If you're struggling to function or thinking about hurting yourself, reach out to someone you trust, a counsellor or a helpline. You don't have to wait until it's “bad enough”.",
        ],
      },
    ],
    tryThis: { label: "Let one heavy thought drift for a minute", href: "/relief?tool=drift" },
    chatPrompt: "I'm going through a break-up and I don't know what to do with all these feelings.",
    isSample: true,
  },
  {
    slug: "two-minute-start",
    title: "The two-minute start",
    summary:
      "A tiny practice for when starting feels harder than the task itself. Two minutes, one visible first step, and full permission to stop after.",
    kind: "practice",
    readMinutes: 3,
    moods: ["okay", "good"],
    topics: ["focus", "exams"],
    sections: [
      {
        heading: "Why two minutes?",
        paragraphs: [
          "Procrastination is often less about laziness and more about a task feeling vague, too big or emotionally sticky. Two minutes is small enough to sneak under the fear, and usually enough to get your brain interested in the next step.",
        ],
      },
      {
        heading: "Try it now",
        bullets: [
          "Name the task in one line, starting with a verb: “Open the lab report and write the title.”",
          "Make the first step so small it feels almost silly.",
          "Set a timer for two minutes and start. That's the whole commitment.",
          "When it rings, stop if you want to. If you'd like to keep going, set a longer timer.",
        ],
      },
      {
        heading: "If nothing happens",
        paragraphs: [
          "Notice it without the lecture. Shrink the step again — open the file, not write the intro. If you're chronically stuck on starting, it might be worth talking to a counsellor about focus, anxiety or burnout.",
        ],
      },
    ],
    tryThis: { label: "Open the focus timer", href: "/relief?tool=focus&minutes=5" },
    chatPrompt: "I keep putting things off. Can you help me make a two-minute start?",
    isSample: true,
  },
  {
    slug: "homesick-at-college",
    title: "Homesick in a full hostel",
    summary:
      "Missing home doesn't mean you're bad at college. A few gentle ways to feel anchored while you settle in.",
    kind: "guide",
    readMinutes: 4,
    moods: ["low", "heavy", "okay"],
    topics: ["belonging"],
    sections: [
      {
        heading: "Homesickness is not a character flaw",
        paragraphs: [
          "It's what happens when something important is out of reach. It can show up as missing the food, the language, your own bed, or simply being known without explaining yourself. None of that means you made the wrong choice.",
        ],
      },
      {
        heading: "Build one familiar ritual",
        paragraphs: [
          "Instead of waiting to feel at home, bring a small piece of home into the week. Make the same tea your family makes, call at a regular time, keep one photo on your desk, or find the one canteen dish that tastes like a Sunday.",
        ],
      },
      {
        heading: "Make one low-stakes plan",
        paragraphs: [
          "You don't need a whole friend group by Friday. One shared activity — a mess walk, a study table in the library, a club trial — gives you a repeated reason to see the same faces. And when you call home, it's okay to say “I miss you” and also “I'm still glad I came.”",
        ],
      },
    ],
    tryThis: { label: "Tell Mithra what you miss most", href: "/chat?q=I%20feel%20homesick%20and%20I%20don%27t%20know%20where%20I%20fit%20yet" },
    chatPrompt: "I feel homesick and I don't know where I fit yet.",
    isSample: true,
  },
  {
    slug: "money-worry-at-college",
    title: "When money worry follows you to class",
    summary:
      "Financial stress is real and it's hard to concentrate through. A one-page check-in to separate today's facts from tomorrow's fear.",
    kind: "guide",
    readMinutes: 4,
    moods: ["heavy"],
    topics: ["money", "belonging"],
    sections: [
      {
        heading: "Put the numbers on one page",
        paragraphs: [
          "Money worry grows in the fog. Open a note and write three columns: what's coming in this month, what's definitely going out, and what's still unknown. You're not budgeting your whole life — you're just looking at the facts once so they stop shouting.",
        ],
      },
      {
        heading: "Ask early, before the shame builds",
        paragraphs: [
          "Most colleges have some route for fee questions, emergency support or instalments, even if it isn't obvious on the website. A short, factual email to your student support office or department office works better than waiting until the deadline. If you're unsure who to ask, start with your class mentor or academic advisor.",
        ],
      },
      {
        heading: "Don't confuse your bank balance with your worth",
        paragraphs: [
          "Skip the group plans you can't afford without inventing a story. “I'm on a tight budget this month — I'll sit this one out” is a complete sentence. If money stress is affecting your sleep, eating or mood most days, it's worth talking to a counsellor too.",
        ],
      },
    ],
    tryThis: { label: "Talk it through with Mithra", href: "/chat?q=Money%20stress%20is%20taking%20up%20a%20lot%20of%20space%20in%20my%20head" },
    chatPrompt: "Money stress is taking up a lot of space in my head.",
    isSample: true,
  },
  {
    slug: "body-image-bad-day",
    title: "A kinder mirror on a bad body day",
    summary:
      "For days when your reflection feels like the loudest thing in the room. Less arguing with the mirror, more room to exist.",
    kind: "perspective",
    readMinutes: 3,
    moods: ["low", "heavy"],
    topics: ["body"],
    sections: [
      {
        heading: "Notice the comparison diet",
        paragraphs: [
          "Your feed is a highlights reel, often edited, often paid to look that way. A bad body day is not evidence that something is wrong with you; it's often evidence that you've been marinating in comparison.",
        ],
      },
      {
        heading: "Shift from how you look to what your body does",
        paragraphs: [
          "Try moving the question from “how do I look?” to “what is my body letting me do right now?” Carry your bag, laugh with a friend, walk to the gate, sleep, stretch, breathe. Comfortable clothes are allowed to be part of the plan.",
        ],
      },
      {
        heading: "When it's more than a bad day",
        paragraphs: [
          "If thoughts about food, weight or appearance take up most of your day, or you're avoiding meals or people, please talk to a health professional or counsellor. You deserve care that doesn't start with blaming your body.",
        ],
      },
    ],
    tryThis: { label: "Take a grounding pause", href: "/relief?tool=grounding" },
    chatPrompt: "I'm having a really hard body-image day. Can you help me get out of my head?",
    isSample: true,
  },
  {
    slug: "small-joys-list",
    title: "A small-joys list for ordinary days",
    summary:
      "A three-minute practice for noticing what is already quietly good — not to force positivity, just to balance the ledger.",
    kind: "practice",
    readMinutes: 3,
    moods: ["okay", "good", "bright"],
    topics: ["belonging", "body"],
    sections: [
      {
        heading: "Small doesn't mean unimportant",
        paragraphs: [
          "When you're busy, good moments tend to pass unrecorded while every awkward one gets a highlight reel. This practice is about collecting small, specific, repeatable things that make an ordinary day a little more yours.",
        ],
      },
      {
        heading: "Write three of each",
        bullets: [
          "Sensory: a song, a taste, the first cold shower, sunlight on the hostel wall.",
          "People: a meme from a friend, a nod from the security guard, a voice note from home.",
          "Places: the quiet corner of the library, the tea stall, the long way back to your room.",
        ],
      },
      {
        heading: "Choose one for this week",
        paragraphs: [
          "Don't turn the list into a to-do list. Pick one thing and do it on purpose once this week. If your mood is low and nothing feels good, that's okay too — this practice is an invitation, not a test.",
        ],
      },
    ],
    tryThis: { label: "Try the “Let it drift” minute", href: "/relief?tool=drift" },
    chatPrompt: "I want to notice a few small good things today. Can you ask me about them?",
    isSample: true,
  },
  {
    slug: "supporting-a-friend",
    title: "Supporting a friend who's struggling",
    summary:
      "You don't need the perfect words or a psychology degree. Here's how to show up for a friend — and where your responsibility ends.",
    kind: "guide",
    readMinutes: 4,
    moods: ["okay", "good", "bright"],
    topics: ["relationships"],
    sections: [
      {
        heading: "Listen more than you fix",
        paragraphs: [
          "It's scary to watch a friend struggle, so the urge to problem-solve is strong. Ask what kind of support they want: “Do you want me to help you think of options, or do you just need to vent?” Reflect what you heard instead of topping their story with your own.",
        ],
      },
      {
        heading: "Ask about support, and be direct if you're worried",
        paragraphs: [
          "If they mention hopelessness or not wanting to be here, ask plainly: “Are you having thoughts of hurting yourself?” Asking doesn't plant the idea; it gives them permission to be honest. If they might be in immediate danger, call 112 or help them reach a trusted adult or counsellor. Tele-MANAS 14416 is available 24/7.",
        ],
      },
      {
        heading: "You are a friend, not their therapist",
        paragraphs: [
          "You can care deeply and still have limits. Encourage professional support, keep your own sleep and study rhythm, and tell a counsellor or trusted staff member if you're carrying something too heavy alone. Supporting someone doesn't mean being available every hour of the night.",
        ],
      },
    ],
    tryThis: { label: "Read sample support resources", href: "/resources?category=support" },
    chatPrompt: "A friend of mine seems to be struggling. How can I support them without taking over?",
    isSample: true,
  },
];
