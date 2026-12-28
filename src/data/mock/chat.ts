import type { NextStep, SourceKind } from "@/services/types";

/**
 * SAMPLE MOCK CHAT SCRIPT.
 * This is a deterministic demo script, not a language model. A RAG backend will replace it.
 * Replies avoid diagnosis and point to sample resources, grounding practices and sample support.
 */

export type MockSourceSeed = {
  library: "wellbeing" | "resources";
  slug: string;
};

export interface MockAnswer {
  text: string;
  sourceSeeds: MockSourceSeed[];
  nextSteps: NextStep[];
}

export interface MockIntent {
  id: string;
  patterns: RegExp[];
  clarify: {
    question: string;
    options: string[];
  };
  answers: Record<string, MockAnswer>;
  /** Used if the user replies to a clarify prompt with something unexpected. */
  fallbackOption: string;
}

const wb = (slug: string): MockSourceSeed => ({ library: "wellbeing", slug });
const res = (slug: string): MockSourceSeed => ({ library: "resources", slug });

const STEPS = {
  breathe: {
    id: "breathe",
    title: "Breathe with Mithra for two minutes",
    description: "A slow 4-4-6 rhythm with a timer you can stop whenever you like.",
    href: "/relief?tool=breathing",
    ctaLabel: "Open breathing",
    icon: "wind",
  },
  grounding: {
    id: "grounding",
    title: "Try a 5-4-3-2-1 grounding pause",
    description: "Move through your five senses, one small step at a time.",
    href: "/relief?tool=grounding",
    ctaLabel: "Open grounding",
    icon: "wind",
  },
  focus5: {
    id: "focus-5",
    title: "Start a 5-minute focus block",
    description: "One tiny task, one short timer. You can stop when it rings.",
    href: "/relief?tool=focus&minutes=5",
    ctaLabel: "Open focus timer",
    icon: "timer",
  },
  focus10: {
    id: "focus-10",
    title: "Start a 10-minute focus block",
    description: "Pick one task and let the rest wait until the timer rings.",
    href: "/relief?tool=focus&minutes=10",
    ctaLabel: "Open focus timer",
    icon: "timer",
  },
  drift: {
    id: "drift",
    title: "Let one worry drift for a minute",
    description: "Set a worry on a paper boat and give your mind a short break.",
    href: "/relief?tool=drift",
    ctaLabel: "Let it drift",
    icon: "pen",
  },
  support: {
    id: "support",
    title: "Talk this through with a real person",
    description: "Sample counsellor profiles and a sample appointment request form.",
    href: "/support",
    ctaLabel: "Open Support Connect",
    icon: "support",
  },
  library: {
    id: "library",
    title: "Browse the wellbeing library",
    description: "Short reads and practices you can choose by mood and topic.",
    href: "/wellbeing",
    ctaLabel: "Open Wellbeing Space",
    icon: "book",
  },
} satisfies Record<string, NextStep>;

export const CHAT_INTENTS: MockIntent[] = [
  {
    id: "exams",
    patterns: [
      /\b(?:exam|exams|revision|syllabus|viva|marks|results?|backlog|semester|failing|fail)\b/i,
      /\b(?:test|tests|quiz|quizzes)\b/i,
    ],
    clarify: {
      question: "Exams can take over everything. What's the hardest part right now?",
      options: ["The workload feels endless", "I'm scared of failing", "I can't make myself start"],
    },
    answers: {
      "The workload feels endless": {
        text: "That sounds exhausting — when the whole syllabus is in the room, every hour feels like it isn't enough.\n\nTry shrinking it to a page:\n\n• Pick three topics that are most likely to appear and rate them: solid, shaky, or not opened.\n• Give the two shakiest topics a 30–40 minute block each — not a whole day.\n• Finish each block with one small proof: three points from memory or five practice questions.\n\nYou don't have to feel calm before you start. You only need the next block to be small enough to begin.",
        sourceSeeds: [wb("exam-season-nerves"), res("one-page-revision-plan")],
        nextSteps: [STEPS.focus10, STEPS.breathe],
      },
      "I'm scared of failing": {
        text: "Fear of failing is heavy because it usually isn't just about a paper — it feels like a verdict on you.\n\nA few things that can help:\n\n• Separate the result from your worth: a low mark is information about one exam, not a statement about your whole future.\n• Make a small “if this goes badly” plan — who you'd tell, what you'd ask about re-evaluation or the next attempt. Having a plan makes the fear less bottomless.\n• Do one tiny piece today: review five questions or the first page of notes.\n\nIf this fear is following you most days, talking to a counsellor can help. That's a normal reason to reach out.",
        sourceSeeds: [wb("exam-season-nerves"), wb("two-minute-start")],
        nextSteps: [STEPS.breathe, STEPS.support],
      },
      "I can't make myself start": {
        text: "That stuck feeling is really common — and it's usually about the task feeling too big or too vague, not about you being lazy.\n\nTry a two-minute start:\n\n• Name a step so small it feels almost silly: “Open the notes and read the headings.”\n• Set a timer for two minutes and start. That's the entire commitment.\n• When it rings, you can stop or choose to keep going.\n\nIf even that feels impossible today, begin with the 5-minute focus block and count showing up as enough.",
        sourceSeeds: [wb("two-minute-start"), res("one-page-revision-plan")],
        nextSteps: [STEPS.focus5, STEPS.library],
      },
    },
    fallbackOption: "The workload feels endless",
  },
  {
    id: "sleep",
    patterns: [
      /\b(?:sleep|sleeping|slept|insomnia|awake|tired|exhausted|nap|nightmares?)\b/i,
      /\bcan(?:'|’)?t\s+(?:sleep|stay\s+asleep)\b/i,
    ],
    clarify: {
      question: "Hard nights can look different. What's closest to what's happening for you?",
      options: ["My mind won't switch off", "I keep waking up", "My sleep schedule is upside down"],
    },
    answers: {
      "My mind won't switch off": {
        text: "A busy mind at bedtime is often trying to hold onto unfinished things so you don't forget them.\n\nTry this tonight:\n\n• Ten minutes before bed, write down what's on your mind and one next step for each item. You're parking it, not solving it now.\n• Dim the lights and step away from bright screens for the last fifteen minutes.\n• If you're still wide awake after about twenty minutes, get up and do something quiet in low light until sleepiness returns.\n\nOne rough night is not a crisis. If it's happening most nights for weeks, it's worth mentioning to a health professional.",
        sourceSeeds: [wb("sleep-when-your-brain-wont-stop"), res("wind-down-kit")],
        nextSteps: [STEPS.breathe],
      },
      "I keep waking up": {
        text: "Waking up in the night is frustrating — and the frustration itself can keep you awake.\n\nA few gentle adjustments:\n\n• Keep your wake-up time roughly steady, even after a broken night.\n• Check the basics: too much light or noise, a late heavy meal, or late caffeine.\n• If you wake up, avoid watching the clock. Resting quietly still counts as rest.\n• Write down what you notice for a week — it can help you spot a pattern.\n\nIf you're sleepy through classes most days, or someone notices loud snoring or pauses in your breathing, speak to a doctor.",
        sourceSeeds: [wb("sleep-when-your-brain-wont-stop"), res("wind-down-kit")],
        nextSteps: [STEPS.breathe, STEPS.support],
      },
      "My sleep schedule is upside down": {
        text: "When your body clock drifts, willpower alone rarely fixes it — small, repeated cues work better.\n\n• Pick one wake-up time you can keep most days, and get bright light soon after waking.\n• Move your bedtime earlier by 20–30 minutes at a time rather than trying to jump hours.\n• Keep screens and revision out of bed; use a chair or the library for study.\n• Protect the night before important classes, and be kind about the odd bad night.\n\nIf your schedule is flipped because of work, caregiving or stress, a counsellor can help you plan around the real constraint.",
        sourceSeeds: [res("wind-down-kit"), wb("sleep-when-your-brain-wont-stop")],
        nextSteps: [STEPS.focus10, STEPS.support],
      },
    },
    fallbackOption: "My mind won't switch off",
  },
  {
    id: "relationships",
    patterns: [
      /\b(?:friend|friends|friendship|roommate|roommates|partner|boyfriend|girlfriend|breakup|break-up|broke\s+up|relationship|argument|fight|family|parents?|sibling)\b/i,
    ],
    clarify: {
      question: "Connection stuff can be tender. What's closest to what's going on?",
      options: [
        "A friendship feels off",
        "I'm clashing with someone I live with",
        "A relationship ended or changed",
      ],
    },
    answers: {
      "A friendship feels off": {
        text: "Friendship wobbles can sting more than people expect — especially when you're not sure where you stand.\n\nTry separating the facts from the translation:\n\n• “They left my message on read” is the fact. “They're done with me” is one possible translation, not the only one.\n• If you want to repair it, ask a short, curious question: “Hey, I feel like we haven't really talked this week. Is everything okay on your side?”\n• If something hurt you, name the feeling and what you need without assigning a motive.\n\nAnd if this friendship consistently leaves you feeling small, taking some space is allowed too.",
        sourceSeeds: [wb("friendship-friction")],
        nextSteps: [STEPS.support, STEPS.library],
      },
      "I'm clashing with someone I live with": {
        text: "Shared-space friction builds fast because there's no easy escape from it. It makes sense that it's taking up room in your head.\n\nTry narrowing it to one issue and one clear ask:\n\n• Choose the single thing that would make the biggest difference this week.\n• Use three parts: how you feel, the situation, and a small request. For example: “I feel wired when the light is on after midnight. Could we try a desk lamp after 11?”\n• Agree to check back in a few days, away from the heated moment.\n\nIf the conversation keeps going badly or you feel unsafe where you live, involve your warden or student support office — you don't have to handle that alone.",
        sourceSeeds: [wb("roommate-boundaries"), wb("friendship-friction")],
        nextSteps: [STEPS.support, STEPS.drift],
      },
      "A relationship ended or changed": {
        text: "I'm sorry — that's a real loss, even if you saw it coming. You don't have to be over it on any timetable.\n\nA little first aid for the next few days:\n\n• Make contact a bit harder: mute or archive the chat for a week instead of rereading it at midnight.\n• Tell one trusted person so you don't have to carry it alone.\n• Put one thing in your week that has nothing to do with them — a walk, a friend, a film.\n• If you want to message them, write it in your notes app first. You never have to send it.\n\nIf the sadness gets too big or you have thoughts of hurting yourself, please reach out to a counsellor or call Tele-MANAS 14416.",
        sourceSeeds: [wb("break-up-first-aid"), wb("when-everything-feels-heavy")],
        nextSteps: [STEPS.drift, STEPS.support],
      },
    },
    fallbackOption: "A friendship feels off",
  },
  {
    id: "focus",
    patterns: [
      /\b(?:procrastinat\w*|distract\w*|focus(?:ed|ing)?|concentrat\w*|motivation|unmotivated)\b/i,
      /\b(?:putting\s+off|can(?:'|’)?t\s+start|can(?:'|’)?t\s+get\s+started|wasting\s+time)\b/i,
      /\b(?:assignment|deadline)s?\b/i,
    ],
    clarify: {
      question: "When you think about starting, what gets in the way most?",
      options: ["The task feels too big", "I'm scared it won't be good enough", "I keep getting pulled away"],
    },
    answers: {
      "The task feels too big": {
        text: "When a task feels huge, the brain treats “start” as “climb the whole mountain” — and refuses. The fix is to make the first step almost embarrassingly small.\n\n• Rewrite the task as a verb-led one-liner: “Open the document and type a rough title.”\n• Set a timer for two minutes. That's the whole deal.\n• When it rings, stop if you want. Or set a 10-minute block for the next tiny step.\n\nA scrappy first sentence beats a perfect plan you never open.",
        sourceSeeds: [wb("two-minute-start"), res("one-page-revision-plan")],
        nextSteps: [STEPS.focus5, STEPS.library],
      },
      "I'm scared it won't be good enough": {
        text: "That's perfectionism doing its quiet sabotage — if it can't be brilliant, it says, why begin?\n\nTry giving yourself a “draft zero”:\n\n• For the first 10 minutes, your only job is to produce something messy. Editing comes later and is a different job.\n• Lower the target on purpose: “one ugly paragraph” or “five rough bullet points”.\n• Notice the urge to research one more thing, and write it on a parking list instead.\n\nIf the fear of not being good enough is showing up across classes and stopping you from handing things in, a counsellor can help you work through it.",
        sourceSeeds: [wb("two-minute-start"), wb("exam-season-nerves")],
        nextSteps: [STEPS.focus10, STEPS.support],
      },
      "I keep getting pulled away": {
        text: "Getting pulled away is usually a environment problem before it's a willpower problem. Let's make the pull slightly harder.\n\n• Put your phone in another room or inside a bag, not face-up on the desk.\n• Close every tab except the one you need. Write the next step on paper where you can see it.\n• Set a 10-minute timer and tell yourself you only have to stay until it rings.\n• When you notice you've drifted, skip the lecture and come back to the next step.\n\nShort, repeated blocks work better than waiting for a long stretch of perfect focus.",
        sourceSeeds: [wb("two-minute-start"), res("wind-down-kit")],
        nextSteps: [STEPS.focus10, STEPS.breathe],
      },
    },
    fallbackOption: "The task feels too big",
  },
  {
    id: "career",
    patterns: [
      /\b(?:placement|placements|internship|intern|job|career|interview|future|graduat\w*|salary|resume|cv)\b/i,
    ],
    clarify: {
      question: "The future can feel very loud. What's weighing on you most?",
      options: [
        "Placements and comparisons",
        "I don't know what I want to do",
        "I feel like everyone else is ahead",
      ],
    },
    answers: {
      "Placements and comparisons": {
        text: "Placement season can turn a whole campus into a scoreboard — and it's hard not to read every offer as a judgment on yourself.\n\nA steadier way through:\n\n• Separate a setback from a verdict. One rejection is information about a fit or a moment, not proof of your ability.\n• Choose one controllable next step this week: update one section of your CV, practise one answer, or talk to one senior.\n• Limit how much placement talk you absorb after a certain hour. You don't owe anyone a progress report.\n\nIf the pressure is affecting your sleep or mood most days, a counsellor can help you put it back in proportion.",
        sourceSeeds: [wb("two-minute-start"), wb("how-to-request-counselling")],
        nextSteps: [STEPS.focus10, STEPS.support],
      },
      "I don't know what I want to do": {
        text: "Not knowing is uncomfortable, but it isn't a failure — it's a genuinely early stage of a decision most people revise many times.\n\nInstead of choosing a whole life, run small experiments:\n\n• List three things that make you lose track of time, and three kinds of work you find draining.\n• Have two low-pressure chats with seniors or people doing work that mildly interests you. Ask what a normal Tuesday looks like.\n• Try one small thing: a workshop, a project, a volunteering slot, or a club.\n\nYou're collecting data, not signing a contract. Career questions are also welcome in a counselling conversation.",
        sourceSeeds: [res("clubs-without-pressure"), wb("how-to-request-counselling")],
        nextSteps: [STEPS.support, STEPS.library],
      },
      "I feel like everyone else is ahead": {
        text: "That feeling is painful and extremely common — and it's built on a bad comparison.\n\nYou're seeing everyone's highlight reel and your own behind-the-scenes footage. You don't see their rejected applications, changed plans, or the parts they're quietly struggling with.\n\n• Write down three things you can do this month that you couldn't do last semester — however small.\n• Pick one person you'd genuinely like to learn from, and ask them one question rather than measuring yourself against them.\n• Return to your own next step, not their timeline.\n\nIf comparison is turning into constant self-criticism, it's worth talking it through with someone.",
        sourceSeeds: [wb("how-to-request-counselling"), wb("small-joys-list")],
        nextSteps: [STEPS.breathe, STEPS.support],
      },
    },
    fallbackOption: "Placements and comparisons",
  },
  {
    id: "belonging",
    patterns: [
      /\b(?:lonely|alone|homesick|home\s?sick|miss(?:ing)?\s+home|left\s+out|no\s+friends|don(?:'|’)?t\s+fit|belong|sad|low|empty|numb|hopeless|overwhelmed|heavy|burnt?\s*out|not\s+okay|not\s+fine|feel(?:ing)?\s+off|going\s+through\s+it)\b/i,
    ],
    clarify: {
      question: "Thank you for telling me. What would feel most supportive right now?",
      options: ["Help me get through today", "I want to feel less alone", "I'm not sure — I just feel off"],
    },
    answers: {
      "Help me get through today": {
        text: "Let's make the next hour smaller. You don't have to fix the whole day from here.\n\n• Drink some water or eat something small if you haven't yet.\n• Change one thing about your surroundings: open a window, step outside, or move to another room for two minutes.\n• Send one low-effort message to someone safe. “Hey, rough day. Free to chat later?” is enough.\n• Pick one comfort for your body: a blanket, a warm shower, or a stretch on the floor.\n\nIf this heaviness sticks around for more than a couple of weeks or comes with thoughts of hurting yourself, please tell someone you trust and reach out to a counsellor or Tele-MANAS 14416.",
        sourceSeeds: [wb("when-everything-feels-heavy")],
        nextSteps: [STEPS.breathe, STEPS.support],
      },
      "I want to feel less alone": {
        text: "Feeling unseen in a crowded place is its own kind of lonely. It doesn't mean something is wrong with you — it usually means you haven't found your people yet, or you're missing the people you already have.\n\n• Bring one familiar ritual into your week: a call home at a regular time, the same tea, a photo on your desk.\n• Make one low-stakes plan that puts you near the same faces more than once: a study table, a mess walk, a club session.\n• Tell one person one true thing about how you're doing. You don't need a whole friend group to feel less alone for ten minutes.\n\nIf the loneliness is heavy most days, a counsellor is a good person to talk it through with — that's exactly what they're there for.",
        sourceSeeds: [wb("homesick-at-college"), wb("when-everything-feels-heavy")],
        nextSteps: [STEPS.support, STEPS.library],
      },
      "I'm not sure — I just feel off": {
        text: "You don't need a neat label for it. “Off” is a real thing to feel, and you don't have to explain it perfectly for it to count.\n\nSometimes it helps to get curious rather than fix it straight away:\n\n• When did you last feel a little more like yourself? What was different that day?\n• Has anything changed with sleep, food, people or screen time this week?\n• Would it help more to talk it out, move your body, or simply sit with a distraction-free minute?\n\nIf “off” has been hanging around for a while, or is affecting classes and sleep, consider telling someone you trust or booking a chat with a counsellor.",
        sourceSeeds: [wb("when-everything-feels-heavy"), wb("small-joys-list")],
        nextSteps: [STEPS.grounding, STEPS.support],
      },
    },
    fallbackOption: "I'm not sure — I just feel off",
  },
];

export const GENERIC_REPLY: MockAnswer & { quickReplies: string[] } = {
  text: "I'm here with you. I can't diagnose what's going on, but I can help you make sense of it and find a next step.\n\nWhat's been weighing on you most today? You can pick one below or tell me in your own words.",
  sourceSeeds: [wb("when-everything-feels-heavy")],
  nextSteps: [STEPS.breathe, STEPS.library],
  quickReplies: ["Exam stress", "Sleep", "Relationships", "Just feeling off"],
};

export const GENERIC_QUICK_REPLY_INTENTS: Record<string, string> = {
  "Exam stress": "exams",
  Sleep: "sleep",
  Relationships: "relationships",
  "Just feeling off": "belonging",
};

export const SOURCE_KIND_LABELS: Record<SourceKind, string> = {
  guide: "Guide",
  practice: "Practice",
  perspective: "Perspective",
  resource: "Resource",
};
