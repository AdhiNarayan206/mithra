import type { ResourceItem } from "@/services/types";

const SAMPLE_NOTE =
  "Sample resource created for this Mithra demo. It is not an official college document, office, policy or verified local service.";

/**
 * SAMPLE RESOURCE LIBRARY.
 * No real college offices, staff, emails, phone numbers or policies are represented here.
 * All items are labelled "Sample" in the UI.
 */
export const RESOURCE_ITEMS: ResourceItem[] = [
  {
    slug: "one-page-revision-plan",
    title: "Build a one-page revision plan",
    summary:
      "Turn a sprawling syllabus into six realistic study blocks on a single page. A template you can copy into a notebook in five minutes.",
    category: "academic",
    kind: "template",
    tags: ["exams", "planning", "focus", "revision"],
    readMinutes: 3,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "Start with the ending",
        paragraphs: [
          "Write the date of the exam at the top. Then list the topics you're actually responsible for, not the whole textbook. Group them into “can already explain it”, “shaky” and “haven't opened it”.",
        ],
      },
      {
        heading: "Make six blocks, not a colour-coded timetable",
        bullets: [
          "Block 1: the shakiest topic — 40 minutes.",
          "Block 2: a second shaky topic — 30 minutes, different day if possible.",
          "Block 3: active recall from memory — 20 minutes.",
          "Block 4: five practice questions under timed conditions.",
          "Block 5: review the mistakes only.",
          "Block 6: a buffer block for the thing that ran late.",
        ],
      },
      {
        heading: "Decide what done looks like",
        paragraphs: [
          "For each block, write one finishing line: “I can explain X without notes” or “I finished five questions and marked them.” When the block ends, stop and tick it off. If the plan slips, move the next block; don't add a punishment block.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "Can you help me make a one-page revision plan for my exams?",
    isSample: true,
  },
  {
    slug: "ask-for-an-extension",
    title: "Asking for an extension: a simple script",
    summary:
      "A short, honest email template for when a deadline is at risk — plus what to check before you send it.",
    category: "academic",
    kind: "template",
    tags: ["deadlines", "communication", "extensions", "email"],
    readMinutes: 4,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "Check the real process first",
        paragraphs: [
          "Before writing, open your course handbook or ask your department office how extensions and late submissions are handled. This page gives you wording; your college's actual policy and deadlines are the authority.",
        ],
      },
      {
        heading: "A short, factual script",
        bullets: [
          "Subject: Extension request — [course code] — [your name] — [assignment]",
          "“Dear [name], I'm writing to ask whether an extension of [number] days is possible for [assignment], due on [date].”",
          "“The reason is [brief, factual reason — e.g. a health issue, a family emergency, or two deadlines falling together]. I can share any documents your process requires.”",
          "“I have completed [what's done] and plan to submit by [proposed date]. I understand this is subject to your approval and the course policy.”",
          "“Thank you for your time, [name], [roll number or student ID].”",
        ],
      },
      {
        heading: "Send it earlier than feels comfortable",
        paragraphs: [
          "Ask as soon as you know there's a problem. If you haven't heard back and the deadline is close, follow up politely or visit the office. Asking is information-gathering, not a confession.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "I need to ask for an extension and I'm not sure how to word the email.",
    isSample: true,
  },
  {
    slug: "referencing-without-panic",
    title: "Referencing without panic",
    summary:
      "A calm routine for keeping track of sources while you write, so formatting doesn't become a midnight emergency.",
    category: "academic",
    kind: "guide",
    tags: ["assignments", "writing", "library", "citations"],
    readMinutes: 4,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "Capture the source when you first open it",
        paragraphs: [
          "Keep a running list at the top of your draft. For every source, paste the title, author, year, link or DOI, and the page number if there is one. It takes twenty seconds now and saves an hour later.",
        ],
      },
      {
        heading: "Write first, format second",
        paragraphs: [
          "Use a simple in-text marker like (Author, year) while drafting. Don't stop your argument to get every comma right in the reference list. Do one dedicated formatting pass at the end and use the style your course actually asks for.",
        ],
      },
      {
        heading: "When you're unsure, ask",
        paragraphs: [
          "Your library's reference desk or writing centre is there for exactly this. If your college offers a citation tool or style guide, use it; this page is only a sample routine, not an official style manual.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "Referencing is overwhelming me. Can you help me make a simple plan for my assignment?",
    isSample: true,
  },
  {
    slug: "presentation-nerves-checklist",
    title: "A presentation-nerves checklist",
    summary:
      "Things to do the night before, ten minutes before and during a class presentation so your nerves don't run the whole show.",
    category: "academic",
    kind: "checklist",
    tags: ["presentations", "speaking", "nerves", "class"],
    readMinutes: 3,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "The night before",
        bullets: [
          "Rehearse the first thirty seconds and the final sentence out loud.",
          "Know your first slide and what you'll click; don't redesign it at 1 a.m.",
          "Write your notes as prompts, not a full script.",
          "Set two alarms and decide what you'll wear.",
        ],
      },
      {
        heading: "Ten minutes before",
        bullets: [
          "Find the room and test the laptop or clicker if you can.",
          "Do a slow exhale that lasts longer than your inhale — three times is plenty.",
          "Unclench your jaw, drop your shoulders, plant both feet on the floor.",
        ],
      },
      {
        heading: "During the talk",
        paragraphs: [
          "You will feel nervous; that's allowed. Pick three friendly faces or points on the back wall and move between them. If you blank, look at your prompt, take a breath and read it. A pause feels much longer to you than to the room.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "I have a class presentation coming up and I'm dreading it. Can we make a plan?",
    isSample: true,
  },
  {
    slug: "hostel-first-week",
    title: "Your first week in the hostel",
    summary:
      "A low-pressure checklist for settling into hostel life: essentials, people, routines and the things you can figure out later.",
    category: "college",
    kind: "checklist",
    tags: ["hostel", "belonging", "settling in", "checklist"],
    readMinutes: 4,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "The first 48 hours",
        bullets: [
          "Learn where your room's water, electricity and Wi-Fi switches are.",
          "Save two numbers: the hostel warden or caretaker, and one person from home.",
          "Find the nearest drinking water, washroom and place to eat.",
          "Introduce yourself to the people next door. “Hi, I'm new here” is enough.",
        ],
      },
      {
        heading: "The first week",
        bullets: [
          "Set a rough sleep and wake time that protects your first classes.",
          "Walk one campus route once before the day you need to be there on time.",
          "Keep a small laundry plan: bag, detergent or nearby service.",
          "Find one quiet place to study that isn't your bed.",
        ],
      },
      {
        heading: "You don't have to become best friends by Sunday",
        paragraphs: [
          "Settling in is slow, especially if you're also missing home. Keep plans small and repeatable. If your room or hostel feels unsafe at any point, contact the warden or student support office — you don't have to manage that alone.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "I just moved into the hostel and don't know where to start. Can you help me settle in?",
    isSample: true,
  },
  {
    slug: "clubs-without-pressure",
    title: "Finding a club without the pressure to “fit in”",
    summary:
      "How to try out a campus activity without treating it like a personality test — and how to leave if it isn't for you.",
    category: "college",
    kind: "guide",
    tags: ["clubs", "friends", "belonging", "activities"],
    readMinutes: 3,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "Look for repeated contact, not instant besties",
        paragraphs: [
          "Friendship at college usually grows from seeing the same people again and again. Pick an activity you can tolerate on a dull Tuesday: a sport, a society, a volunteering slot, a study group or a weekly film screening.",
        ],
      },
      {
        heading: "Try it for three sessions before judging it",
        paragraphs: [
          "The first session is always a bit awkward. Go twice more before deciding. Notice how you feel afterwards: lighter, neutral or drained? All three are useful information.",
        ],
      },
      {
        heading: "If it isn't for you",
        paragraphs: [
          "You're allowed to leave. “Thanks for having me — I'm going to sit this semester out” is a complete exit. You can also ask a classmate to come with you if walking in alone feels like a lot.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "I want to find my people at college but clubs feel like a lot. Can you help?",
    isSample: true,
  },
  {
    slug: "asking-for-help-on-campus",
    title: "Who to ask when you're stuck on campus",
    summary:
      "A sample map of the kinds of offices that usually help with common problems — and what to say when you walk in.",
    category: "college",
    kind: "guide",
    tags: ["help", "offices", "navigation", "sample directory"],
    readMinutes: 3,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "This is a sample directory, not your real campus map",
        paragraphs: [
          "Names and structures differ between colleges. Use these descriptions to work out who to ask in your college, then check your official handbook, noticeboard or student portal for the real room numbers, emails and timings.",
        ],
      },
      {
        heading: "Types of help that commonly exist",
        bullets: [
          "A class mentor, tutor or academic advisor for course and deadline questions.",
          "A department office for forms, records and extension procedures.",
          "A student support or counselling cell for wellbeing and personal difficulties.",
          "A hostel warden or residential office for room, safety and mess issues.",
          "A library or writing centre for research and assignment help.",
          "An equal opportunity or anti-harassment cell if you're facing discrimination or harassment.",
        ],
      },
      {
        heading: "What to say at the door",
        paragraphs: [
          "“Hi, I'm [name] from [course and year]. I'm not sure if this is the right office — I need help with [one sentence]. Could you point me to the right person?” Being unsure is normal; staff are used to pointing students in the right direction.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "I'm stuck with a college problem and don't know which office can help.",
    isSample: true,
  },
  {
    slug: "planning-around-a-long-commute",
    title: "Planning around a long commute",
    summary:
      "If you spend hours getting to campus, here are small ways to protect your study time, sleep and energy without optimising every minute.",
    category: "college",
    kind: "guide",
    tags: ["commute", "time", "routine", "day scholars"],
    readMinutes: 3,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "Decide what the commute is for",
        paragraphs: [
          "You don't have to study on every train or bus ride. Some trips are for listening to something you enjoy, some for a short nap, and some for reviewing flashcards. Pick one purpose for each direction of the journey so you're not guilt-tripping through every stop.",
        ],
      },
      {
        heading: "Protect the edges of the day",
        bullets: [
          "Pack your bag and water the night before.",
          "Keep one snack and a power bank in your bag so hunger doesn't run the afternoon.",
          "If a class ends late, plan the safe route home in advance.",
          "Cluster library time so you don't carry every book back and forth.",
        ],
      },
      {
        heading: "Build in one buffer",
        paragraphs: [
          "Long commutes leave little room for delays. Treat one evening a week as a buffer with nothing scheduled. If the commute is regularly leaving you exhausted, see whether a classmate or student support office knows about any flexibility or hostel options — that's a systems question, not a personal failing.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "My commute takes up so much of my day. How can I plan around it?",
    isSample: true,
  },
  {
    slug: "how-to-request-counselling",
    title: "How to request counselling support",
    summary:
      "What counselling is (and isn't), what to expect from a first contact, and a low-pressure way to ask for an appointment.",
    category: "support",
    kind: "guide",
    tags: ["counselling", "first step", "appointments", "support"],
    readMinutes: 3,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "You don't need a “big enough” reason",
        paragraphs: [
          "Students contact counselling for exam stress, sleep, relationships, family pressure, low mood, loneliness, identity questions and plenty of things that don't have a neat label. If something is bothering you most days, that's reason enough to talk to someone.",
        ],
      },
      {
        heading: "What a first step can look like",
        bullets: [
          "Write one or two lines about what's been hard. You can read it aloud or hand it over.",
          "Say what kind of support you're looking for — a one-off conversation, ongoing sessions, or just information.",
          "Ask about confidentiality and what gets shared, so you know where you stand.",
          "Ask for a different counsellor if the fit doesn't feel right. That's allowed.",
        ],
      },
      {
        heading: "Counselling is not the same as emergency care",
        paragraphs: [
          "Counselling is a planned conversation with a trained professional; it is not a crisis service and cannot monitor you between appointments. If you need urgent help, call Tele-MANAS 14416 or, in immediate danger, 112. In this demo, Support Connect shows sample counsellors and doesn't send real requests.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "I'm thinking about talking to a counsellor but I'm nervous. What should I expect?",
    isSample: true,
  },
  {
    slug: "first-counselling-session",
    title: "What happens in a first counselling session",
    summary:
      "A plain-language walkthrough of a typical first session, including the awkward parts and the choices you have.",
    category: "support",
    kind: "guide",
    tags: ["counselling", "first session", "nerves", "support"],
    readMinutes: 4,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "Before you go",
        paragraphs: [
          "Note one or two things you'd like to be different, and one thing you'd like the counsellor to know about how you prefer to talk. You don't need notes, but they help if your mind goes blank.",
        ],
      },
      {
        heading: "In the room",
        paragraphs: [
          "The counsellor usually starts by explaining confidentiality and its limits, then asks what brings you in. They may ask about sleep, mood, studies, relationships and safety. You can ask what they're writing down, say “I'd rather not answer that yet”, or ask for a moment to think.",
        ],
      },
      {
        heading: "Afterwards",
        paragraphs: [
          "You might feel lighter, wrung out, or nothing much at all. Plan something low-key for afterwards. If the counsellor isn't the right fit, ask to see someone else or get another perspective. The relationship matters more than getting the first session perfect.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "I have my first counselling session soon. What should I expect?",
    isSample: true,
  },
  {
    slug: "worried-about-a-friend",
    title: "When you're worried about a friend",
    summary:
      "A checklist for having a caring conversation, responding to self-harm or suicidal thoughts, and looking after yourself afterwards.",
    category: "support",
    kind: "checklist",
    tags: ["friends", "crisis", "boundaries", "support"],
    readMinutes: 4,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "Start a conversation",
        bullets: [
          "Pick a quiet moment and keep it private.",
          "Describe what you've noticed without diagnosing: “You've seemed really flat this week.”",
          "Ask directly about thoughts of self-harm or suicide if you're worried. It gives permission to be honest.",
          "Listen without rushing to reassure or fix.",
        ],
      },
      {
        heading: "If they might be in danger",
        paragraphs: [
          "Don't leave them alone if they are in immediate danger. Call 112, or help them contact Tele-MANAS 14416. If you're on campus, involve a warden, counsellor or another trusted adult. You can call on their behalf when they can't do it themselves. Mithra is an AI demo and cannot contact anyone for you.",
        ],
      },
      {
        heading: "Look after yourself too",
        bullets: [
          "You are not their therapist or their only lifeline.",
          "Keep your own sleep, classes and support network going.",
          "Tell a trusted adult or counsellor if you're carrying it alone — without gossiping.",
          "It's okay to set a limit on when you're available.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "I'm worried about a friend and I don't know how to bring it up.",
    isSample: true,
  },
  {
    slug: "wind-down-kit",
    title: "A 20-minute wind-down kit",
    summary:
      "A simple sequence to help your body shift out of “on” mode before bed. Mix and match — it's a menu, not a rulebook.",
    category: "wellbeing",
    kind: "toolkit",
    tags: ["sleep", "routine", "wind-down", "evening"],
    readMinutes: 3,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "The kit",
        bullets: [
          "Minute 0–3: dim the brightest light and put your phone across the room.",
          "Minute 3–8: write tomorrow's top three tasks on paper, then close the notebook.",
          "Minute 8–13: wash up or shower, or simply change into something comfortable.",
          "Minute 13–18: do a slow breathing pause or gentle stretch on the floor.",
          "Minute 18–20: get into bed. If your mind is loud, let thoughts pass like background radio.",
        ],
      },
      {
        heading: "Make it easier to repeat",
        paragraphs: [
          "Habit sticks better when the first step is tiny. If twenty minutes is too much, do only the first five. The aim isn't a perfect routine; it's a cue that tells your body the day is closing.",
        ],
      },
      {
        heading: "If sleep still doesn't come",
        paragraphs: [
          "Lying awake is frustrating, but trying harder usually wakes you up more. If you're still awake after about twenty minutes, get up and do something quiet in low light. Persistent sleep difficulties are worth raising with a health professional.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "I want to build a wind-down routine for better sleep. Where do I start?",
    isSample: true,
  },
  {
    slug: "money-admin-starter",
    title: "A money-admin starter sheet",
    summary:
      "A one-page template for understanding your month without shame or spreadsheets. Fifteen minutes, once a month.",
    category: "wellbeing",
    kind: "template",
    tags: ["money", "budget", "admin", "planning"],
    readMinutes: 3,
    updatedLabel: "Sample edition · 2026",
    sections: [
      {
        heading: "Four boxes on one page",
        bullets: [
          "Coming in: stipend, allowance, salary, refunds.",
          "Fixed going out: fees, rent, phone, transport, mess or groceries.",
          "Flexible going out: eating out, subscriptions, plans with friends.",
          "Buffer: even a small amount set aside for the surprise thing.",
        ],
      },
      {
        heading: "Look for one leak, not ten cuts",
        paragraphs: [
          "You don't need to overhaul your whole life. Find one recurring cost that isn't giving you much back, and decide what you'd rather do with it. Cancel one subscription, carry one water bottle, or set a weekly cash limit for eating out.",
        ],
      },
      {
        heading: "If the numbers don't work",
        paragraphs: [
          "A tight month is not a moral failing. Ask early about instalment options or emergency support at your college, and tell a trusted person if you're skipping meals to pay for something else. If money stress is affecting your health, counselling can help too.",
        ],
      },
    ],
    sourceNote: SAMPLE_NOTE,
    chatPrompt: "Money admin stresses me out. Can you walk me through a simple monthly check?",
    isSample: true,
  },
];
