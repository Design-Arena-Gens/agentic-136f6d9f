const random = <T,>(items: T[]): T =>
  items[Math.floor(Math.random() * items.length)];

const poetryHooks = [
  "Begin with a rhythmic clapping game using the sounds of local markets.",
  "Play a quick riddle relay where learners guess the object by acting it out.",
  "Use a chime to signal a 'mystery word' that unlocks the day's adventure.",
  "Ask learners to draw a mystery bag of objects and connect them to today's topic.",
];

const artIntegrations = [
  "Integrate a Warli art border in the notebook margins to retell the concept visually.",
  "Create a quick clay modelling station to build key ideas in 3D.",
  "Use kolam-inspired patterns to represent number bonds or story paths.",
  "Compose a circle dance with folk steps that mirror the lesson flow.",
];

const classroomTransitions = [
  "Transition with a call-and-response chant in both English and the home language.",
  "Use a breathing pattern synced to a tabla beat to refocus attention.",
  "Invite a 'movement freeze' where learners hold a pose linked to the concept.",
  "Play a two-beat drum cue that signals the switch to partner work.",
];

const inclusiveStrategies = [
  "Pair learners strategically so confident readers support emergent readers.",
  "Offer tactile manipulatives and bilingual word cards on every table.",
  "Create a quiet reflection corner with sentence stems for shy speakers.",
  "Allow voice-notes submissions for learners who prefer speaking to writing.",
];

const formativeChecks = [
  "Exit ticket: learners complete a comic strip frame summarising the concept.",
  "Gallery walk: peers leave 'glow and grow' sticky notes beside each team's work.",
  "Traffic-light cards: learners flash colours to show their comfort level.",
  "Think-pair-share: learners co-create a two-line rap explaining the idea.",
];

const sdgLinks = [
  "Connect to SDG 4 (Quality Education) by highlighting inclusive strategies.",
  "Link to SDG 3 (Good Health) through a well-being mini routine.",
  "Connect to SDG 11 (Sustainable Cities) by exploring community helpers.",
  "Link to SDG 12 (Responsible Consumption) with a mindful material use pledge.",
];

const indianContexts = [
  "Set the scene in a bustling Kerala spice market on a monsoon morning.",
  "Frame the story around a kite festival in Ahmedabad's old city.",
  "Begin in a coastal Odia fishing village preparing for Rath Yatra.",
  "Travel to a Ladakhi school where learners build solar cookers.",
  "Visit a tea garden in Assam where families celebrate Bihu together.",
];

const skillBuilders = [
  "Vocabulary ladder that steps from familiar words to richer synonyms.",
  "STEAM challenge where learners prototype a simple gadget using junk art.",
  "Drama circle with freeze frames to retell key moments.",
  "Mindful journaling with doodles, keywords, and reflections.",
];

const celebrationIdeas = [
  "End with a mini 'learning mela' where stations showcase artefacts.",
  "Host a microphone moment where each child shares a proud takeaway.",
  "Create a collaborative mural capturing the day's highlights.",
  "Record a class podcast episode summarising the story in two languages.",
];

const storyPatterns = [
  "Journey map",
  "Problem-solution twist",
  "Festival countdown",
  "Magical classroom visitor",
];

const moralThemes = [
  "Kindness grows when we share our gifts.",
  "Curiosity helps us reimagine the everyday.",
  "Working together keeps everyone safe.",
  "Nature whispers secrets when we listen closely.",
];

const visualStyles = [
  "Vibrant Madhubani motifs with bold borders.",
  "Muted pastel watercolours with delicate textures.",
  "Collage style using recycled paper cut-outs.",
  "Crayon-resist illustrations with wax textures.",
];

const reflectionPrompts = [
  "If you could send a postcard to the characters, what would you say?",
  "How would you retell this moment to your grandparents?",
  "What part of the story needs a song? Compose two lines now.",
  "Where in India could this story travel next, and what would change?",
];

const ebookBlurbs = [
  "A joyful classroom adventure rooted in India's vibrant cultures.",
  "Story-led explorations that nurture foundational literacy and joy.",
  "Illustrated journeys that celebrate curiosity in every child.",
  "Playful narratives aligned with NEP 2020's experiential learning ethos.",
];

const glossarySeeds = [
  { word: "Chaupal", meaning: "A village gathering space where stories are shared." },
  { word: "Saathi", meaning: "A supportive friend who learns alongside you." },
  { word: "Jugalbandi", meaning: "A playful duet between artists, sounds, or ideas." },
  { word: "Kalpana", meaning: "Imagination that brings new possibilities alive." },
  { word: "Badal", meaning: "Clouds that carry monsoon magic for farmers." },
];

const chapterTemplates = [
  {
    frame: "Discovery",
    prompt:
      "Introduce an everyday hero who invites learners into the topic through a curious observation.",
  },
  {
    frame: "Teamwork",
    prompt:
      "Highlight a collaborative moment where children solve a challenge using local wisdom.",
  },
  {
    frame: "Reflection",
    prompt:
      "Bring the focus back to the classroom with mindful questions and creative expression.",
  },
  {
    frame: "Celebration",
    prompt:
      "Conclude with a community celebration that reinforces the key message of the story.",
  },
];

export interface LessonRequest {
  grade: string;
  subject: string;
  topic: string;
  focus: string;
  language: string;
  duration: string;
}

export interface LessonSegment {
  title: string;
  description: string;
  activities: string[];
  questions: string[];
}

export interface LessonPlan {
  title: string;
  hook: string;
  context: string;
  sdgConnection: string;
  transitions: string[];
  inclusivity: string;
  artIntegration: string;
  skillSpotlight: string;
  segments: LessonSegment[];
  formativeAssessment: string;
  celebration: string;
}

export const generateLessonPlan = (input: LessonRequest): LessonPlan => {
  const { grade, subject, topic, focus, language, duration } = input;
  const planTitle = `${topic} Explorer Lab`;

  const segmentBlueprints = [
    {
      title: "Spark & Wonder",
      description: random(indianContexts),
      activities: [
        poetryHooks[Math.floor(Math.random() * poetryHooks.length)],
        `Learners create a quick mind-map of what they already know about ${topic}.`,
        `Introduce a tactile prop linked to ${subject} and invite predictions in ${language}.`,
      ],
      questions: [
        `What might happen if we could zoom into ${topic}?`,
        `How does this connect with something you experienced outside school?`,
      ],
    },
    {
      title: "Hands-on Discovery",
      description: `Guided exploration using a ${random([
        "STEAM centre",
        "story circle",
        "peer learning hub",
        "maker table",
      ])}.`,
      activities: [
        `Design a mini challenge lasting ${duration} minutes that blends ${subject} with art integration.`,
        `Invite learners to document the process using quick sketches and bilingual keywords.`,
      ],
      questions: [
        `What did your team discover about ${topic}?`,
        `How did you support each other during the task?`,
      ],
    },
    {
      title: "Connect & Express",
      description:
        "Learners consolidate understanding through storytelling, movement, or drawing.",
      activities: [
        `Craft a short script or rap summarising the big idea in ${language}.`,
        `Build a community mural showing how ${topic} impacts everyday life.`,
        random(skillBuilders),
      ],
      questions: [
        `Which part of ${topic} felt surprising or joyful?`,
        `How could we explain this to a younger sibling at home?`,
      ],
    },
  ];

  return {
    title: planTitle,
    hook: poetryHooks[Math.floor(Math.random() * poetryHooks.length)],
    context: `${grade} ${subject} classroom focusing on ${focus.toLowerCase()}.`,
    sdgConnection: random(sdgLinks),
    transitions: [
      classroomTransitions[Math.floor(Math.random() * classroomTransitions.length)],
      classroomTransitions[Math.floor(Math.random() * classroomTransitions.length)],
    ],
    inclusivity: random(inclusiveStrategies),
    artIntegration: random(artIntegrations),
    skillSpotlight: `Amplify ${focus.toLowerCase()} through ${random(skillBuilders)
      .toLowerCase()
      .replace(/^\w/, (c) => c.toUpperCase())}.`,
    segments: segmentBlueprints,
    formativeAssessment: random(formativeChecks),
    celebration: random(celebrationIdeas),
  };
};

export interface StoryRequest {
  grade: string;
  theme: string;
  setting: string;
  language: string;
  duration: string;
}

export interface StoryFrame {
  sceneTitle: string;
  narration: string;
  visualPrompt: string;
  studentAction: string;
}

export interface VisualStory {
  title: string;
  moral: string;
  style: string;
  frames: StoryFrame[];
  reflectiveTasks: string[];
}

export const generateVisualStory = (input: StoryRequest): VisualStory => {
  const { grade, theme, setting, language, duration } = input;
  const frameCount = 4;

  const frames: StoryFrame[] = Array.from({ length: frameCount }).map((_, index) => {
    const sceneTitle = `${index + 1}. ${random(storyPatterns)} moment`;
    return {
      sceneTitle,
      narration: `Learners in grade ${grade} discover ${theme.toLowerCase()} at ${setting.toLowerCase()} using clues hidden in their surroundings.`,
      visualPrompt: `Illustrate using ${random(visualStyles)}. Focus on gestures and facial expressions that show curiosity.`,
      studentAction: `Invite learners to create a ${duration}-minute tableau and explain it in ${language}.`,
    };
  });

  return {
    title: `${theme} Chronicles at ${setting}`,
    moral: random(moralThemes),
    style: random(visualStyles),
    frames,
    reflectiveTasks: [
      reflectionPrompts[Math.floor(Math.random() * reflectionPrompts.length)],
      reflectionPrompts[Math.floor(Math.random() * reflectionPrompts.length)],
    ],
  };
};

export interface EbookRequest {
  title: string;
  grade: string;
  theme: string;
  chapters: number;
  language: string;
}

export interface EbookChapter {
  title: string;
  overview: string;
  paragraphs: string[];
  activity: string;
  vocabulary: string[];
}

export interface EbookBundle {
  title: string;
  subtitle: string;
  readingLevel: string;
  blurb: string;
  chapters: EbookChapter[];
  glossary: { word: string; meaning: string }[];
  extensionIdeas: string[];
}

const buildChapter = (
  title: string,
  template: (typeof chapterTemplates)[number],
  theme: string,
  language: string,
) => {
  const vocab = glossarySeeds
    .slice()
    .sort(() => 0.5 - Math.random())
    .slice(0, 3)
    .map((entry) => entry.word);

  return {
    title,
    overview: template.prompt,
    paragraphs: [
      `The story begins with a sensory detail that anchors the reader in ${theme.toLowerCase()}.`,
      `Learners narrate the moment in ${language}, switching between descriptive words and onomatopoeia.`,
      `A reflective pause invites readers to connect the scene with their own life.`,
    ],
    activity: random(skillBuilders),
    vocabulary: vocab,
  };
};

export const generateEbook = (input: EbookRequest): EbookBundle => {
  const { title, grade, theme, chapters, language } = input;
  const usableChapters = Math.max(2, Math.min(6, chapters));

  const chosenTemplates = chapterTemplates
    .slice()
    .sort(() => 0.5 - Math.random())
    .slice(0, usableChapters);

  return {
    title,
    subtitle: `${theme} adventures for grade ${grade} explorers`,
    readingLevel: `Aligned to foundational literacy for grade ${grade}`,
    blurb: random(ebookBlurbs),
    chapters: chosenTemplates.map((template, index) =>
      buildChapter(`Chapter ${index + 1}: ${template.frame}`, template, theme, language),
    ),
    glossary: glossarySeeds
      .slice()
      .sort(() => 0.5 - Math.random())
      .slice(0, 4),
    extensionIdeas: [
      "Invite learners to record an audio book version using classroom tablets.",
      "Co-create a travelling library box and share the ebook with another section.",
      "Design an interactive bulletin board where each chapter becomes a flip-book page.",
    ],
  };
};
