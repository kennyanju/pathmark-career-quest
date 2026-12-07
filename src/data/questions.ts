import type { ChapterMeta, Question, WorkValue } from "../types/assessment";

export const CHAPTERS: ChapterMeta[] = [
  {
    id: "personality",
    number: "01",
    title: "Personality Compass",
    stampLabel: "COMPASS",
    estimatedMinutes: 2,
    subtitleByAge: {
      "10-13": "How you handle new ideas, friends, plans, and tricky days.",
      "14-17": "How you approach curiosity, deadlines, groups, and pressure.",
      "18+": "Your natural habits around novelty, structure, people, and stress.",
    },
  },
  {
    id: "interests",
    number: "02",
    title: "Interest Radar",
    stampLabel: "RADAR",
    estimatedMinutes: 2,
    subtitleByAge: {
      "10-13": "Pick the Saturday projects and school tasks you would enjoy most.",
      "14-17": "Choose the activities and projects that actually hold your attention.",
      "18+": "Compare hands-on, investigative, creative, social, and organizing tasks.",
    },
  },
  {
    id: "patterns",
    number: "03",
    title: "Pattern Arena",
    stampLabel: "LOGIC",
    estimatedMinutes: 2,
    subtitleByAge: {
      "10-13": "Visual shape puzzles. Look closely at what changes across each row.",
      "14-17": "Spot the hidden rule in shape sequences and matrix grids.",
      "18+": "Abstract spatial and logical rules under clean visual constraints.",
    },
  },
  {
    id: "wordnumber",
    number: "04",
    title: "Word & Number Lab",
    stampLabel: "LAB",
    estimatedMinutes: 2,
    subtitleByAge: {
      "10-13": "Everyday word links and pocket-money maths from real life.",
      "14-17": "Verbal reasoning and practical numerical problem solving.",
      "18+": "Analogical reasoning and applied everyday estimation.",
    },
  },
  {
    id: "memory",
    number: "05",
    title: "Signal Tap Sprint",
    stampLabel: "FOCUS",
    estimatedMinutes: 1,
    subtitleByAge: {
      "10-13": "Watch the squares light up, then tap them back in the same order.",
      "14-17": "Short working-memory sprints: watch the sequence and repeat it cleanly.",
      "18+": "Working-memory recall under increasing sequence length.",
    },
  },
  {
    id: "values",
    number: "06",
    title: "Work Style & Drivers",
    stampLabel: "DRIVERS",
    estimatedMinutes: 1,
    subtitleByAge: {
      "10-13": "What makes a school project or future job feel rewarding to you.",
      "14-17": "Balance independence, teamwork, creativity, security, and social impact.",
      "18+": "Allocate your priority tokens across the conditions you need to thrive.",
    },
  },
];

const STANDARD_SPECTRUM_LABELS: [string, string, string, string, string] = [
  "Almost never me",
  "Rarely me",
  "Depends on the day",
  "Often me",
  "Almost always me",
];

export const QUESTIONS: Question[] = [
  // Chapter 1: Personality Compass (10 items: 5 in quick mode, 10 in full)
  {
    id: "p_open_1",
    chapter: "personality",
    inQuickMode: true,
    kind: "spectrum",
    trait: "openness",
    prompt: {
      "10-13": "When a teacher gives a weird or unfamiliar project, you want to test unusual ideas instead of copying an example.",
      "14-17": "When starting a new assignment, you prefer inventing a fresh angle rather than following a safe template.",
      "18+": "When tackling an open-ended problem, you actively look for unconventional approaches even if the standard way works.",
    },
    leftAnchor: {
      "10-13": "I prefer clear examples to follow",
      "14-17": "I prefer proven templates",
      "18+": "Prefer proven methods",
    },
    rightAnchor: {
      "10-13": "I like inventing my own way",
      "14-17": "I like testing original ideas",
      "18+": "Prefer experimenting",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },
  {
    id: "p_consc_1",
    chapter: "personality",
    inQuickMode: true,
    kind: "spectrum",
    trait: "conscientiousness",
    prompt: {
      "10-13": "You pack your bag or finish homework early so you are not rushing at the last minute.",
      "14-17": "You break big coursework or exam revision into small steps days before the deadline.",
      "18+": "You organize tasks ahead of time and tie up loose ends before moving on to something new.",
    },
    leftAnchor: {
      "10-13": "I usually rush at the end",
      "14-17": "I leave things until the deadline",
      "18+": "Spontaneous, last-minute sprint",
    },
    rightAnchor: {
      "10-13": "I prepare step by step early",
      "14-17": "I plan early and check it off",
      "18+": "Structured and ahead of schedule",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },
  {
    id: "p_extra_1",
    chapter: "personality",
    inQuickMode: true,
    kind: "spectrum",
    trait: "extraversion",
    prompt: {
      "10-13": "Meeting new kids at a camp, church, mosque, or club gives you energy rather than making you tired.",
      "14-17": "Walking into a busy room of people you do not know feels energizing rather than draining.",
      "18+": "Spending a full day collaborating and talking with different groups leaves you energized rather than worn out.",
    },
    leftAnchor: {
      "10-13": "Quiet time recharges me",
      "14-17": "Big crowds drain me fast",
      "18+": "Recharge in quiet solo time",
    },
    rightAnchor: {
      "10-13": "People give me energy",
      "14-17": "Busy rooms wake me up",
      "18+": "Recharge around people",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },
  {
    id: "p_agree_1",
    chapter: "personality",
    inQuickMode: true,
    kind: "spectrum",
    trait: "agreeableness",
    prompt: {
      "10-13": "When two friends argue during a game, you try to help them find a fair compromise so everyone stays included.",
      "14-17": "In group work, you notice who feels left out and adjust so everyone's voice is heard.",
      "18+": "During disagreements, you look for common ground and care how decisions affect the people involved.",
    },
    leftAnchor: {
      "10-13": "I stick strictly to my view",
      "14-17": "Debate first, feelings later",
      "18+": "Direct, competitive focus",
    },
    rightAnchor: {
      "10-13": "I help everyone get along",
      "14-17": "I keep the group united",
      "18+": "Cooperative and empathetic",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },
  {
    id: "p_stab_1",
    chapter: "personality",
    inQuickMode: true,
    kind: "spectrum",
    trait: "stability",
    prompt: {
      "10-13": "If something goes wrong right before a test or performance, you stay calm enough to think clearly.",
      "14-17": "When plans change suddenly before an important presentation or exam, you settle down quickly.",
      "18+": "Under tight pressure or unexpected setbacks, you stay steady and focus on the next practical step.",
    },
    leftAnchor: {
      "10-13": "I get worried very easily",
      "14-17": "Sudden changes rattle me",
      "18+": "Feel stress deeply at first",
    },
    rightAnchor: {
      "10-13": "I stay steady and figure it out",
      "14-17": "I stay calm under pressure",
      "18+": "Calm and steady in a storm",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },
  {
    id: "p_open_2",
    chapter: "personality",
    inQuickMode: false,
    kind: "spectrum",
    trait: "openness",
    prompt: {
      "10-13": "You enjoy reading or watching videos about places, science facts, or art styles from far outside your everyday life.",
      "14-17": "You frequently follow rabbit holes into topics outside your school subjects just out of curiosity.",
      "18+": "You regularly seek out unfamiliar disciplines, cultures, or abstract ideas just to see how they connect.",
    },
    leftAnchor: {
      "10-13": "I stick to things I know",
      "14-17": "I focus on practical basics",
      "18+": "Grounded in concrete facts",
    },
    rightAnchor: {
      "10-13": "I love exploring new worlds",
      "14-17": "I chase curious rabbit holes",
      "18+": "Broad intellectual curiosity",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },
  {
    id: "p_consc_2",
    chapter: "personality",
    inQuickMode: false,
    kind: "spectrum",
    trait: "conscientiousness",
    reverse: true,
    prompt: {
      "10-13": "You often start three different hobbies or projects in one week and leave two half-finished.",
      "14-17": "You tend to misplace notes or switch tasks mid-way when something more exciting pops up.",
      "18+": "You frequently lose track of small administrative details when juggling multiple priorities.",
    },
    leftAnchor: {
      "10-13": "I finish what I start",
      "14-17": "I track details closely",
      "18+": "Rarely miss small details",
    },
    rightAnchor: {
      "10-13": "I jump between half-done ideas",
      "14-17": "I lose track when excited",
      "18+": "Often scattered across tasks",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },
  {
    id: "p_extra_2",
    chapter: "personality",
    inQuickMode: false,
    kind: "spectrum",
    trait: "extraversion",
    prompt: {
      "10-13": "In class or club discussions, you are usually one of the first people to speak up or volunteer.",
      "14-17": "You enjoy pitching ideas aloud in front of a class or taking the mic at an event.",
      "18+": "You naturally step into visible leadership or speaking roles when a group needs someone to set the pace.",
    },
    leftAnchor: {
      "10-13": "I listen quietly first",
      "14-17": "I prefer observing first",
      "18+": "Prefer behind-the-scenes work",
    },
    rightAnchor: {
      "10-13": "I speak up right away",
      "14-17": "I like taking the floor",
      "18+": "Comfortable leading aloud",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },
  {
    id: "p_agree_2",
    chapter: "personality",
    inQuickMode: false,
    kind: "spectrum",
    trait: "agreeableness",
    reverse: true,
    prompt: {
      "10-13": "If you think a rule or score is wrong, you do not mind arguing hard until people see your point.",
      "14-17": "You would rather win a debate honestly than keep everyone smiling.",
      "18+": "You comfortably challenge teammates directly, even when it creates brief tension in the room.",
    },
    leftAnchor: {
      "10-13": "I prefer keeping the peace",
      "14-17": "I soften tough feedback",
      "18+": "Diplomatic and gentle",
    },
    rightAnchor: {
      "10-13": "I argue strongly if right",
      "14-17": "Truth over smooth feelings",
      "18+": "Blunt and debate-ready",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },
  {
    id: "p_stab_2",
    chapter: "personality",
    inQuickMode: false,
    kind: "spectrum",
    trait: "stability",
    reverse: true,
    prompt: {
      "10-13": "One small mistake can stick in your head for hours and make it hard to enjoy the rest of the day.",
      "14-17": "Criticism or a lower mark than expected lingers in your mind long after everyone else moved on.",
      "18+": "Minor setbacks or critical feedback tend to replay in your mind for days.",
    },
    leftAnchor: {
      "10-13": "I shake off mistakes quickly",
      "14-17": "I move on after feedback",
      "18+": "Bounce back quickly",
    },
    rightAnchor: {
      "10-13": "Mistakes bother me for hours",
      "14-17": "Setbacks linger in my head",
      "18+": "Ruminate after setbacks",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },

  // Chapter 2: Interest Radar (RIASEC, 6 items)
  {
    id: "r_pick_1",
    chapter: "interests",
    inQuickMode: true,
    kind: "choice",
    selectionMode: "single",
    prompt: {
      "10-13": "Your school gives you one free afternoon to run a mini-project. Which booth do you pick?",
      "14-17": "You join a weekend community challenge. Which team role do you choose first?",
      "18+": "On a cross-functional project team, which piece of work pulls you in first?",
    },
    options: [
      {
        id: "r1_build",
        label: "Build and wire a working physical prototype or repair kit",
        labelByAge: {
          "10-13": "Build a working model bridge, solar fan, or repair station",
          "14-17": "Wire up hardware, solar parts, or build the physical prototype",
        },
        riasecWeights: { R: 3, I: 1 },
      },
      {
        id: "r1_investigate",
        label: "Dig into test results, spot patterns, and figure out why something failed",
        labelByAge: {
          "10-13": "Run experiments and solve the mystery of why something works",
          "14-17": "Test samples, analyze clues, and prove which idea actually works",
        },
        riasecWeights: { I: 3, R: 1 },
      },
      {
        id: "r1_create",
        label: "Design the look, story, sound, or visual layout from scratch",
        labelByAge: {
          "10-13": "Draw, film, design posters, or write the story for the booth",
          "14-17": "Shape the visual design, video, music, or storytelling",
        },
        riasecWeights: { A: 3 },
      },
      {
        id: "r1_help",
        label: "Coach newcomers, answer questions, and help people feel confident",
        labelByAge: {
          "10-13": "Teach younger students and help visitors try the activities",
          "14-17": "Guide guests, teach peers, and support anyone who is stuck",
        },
        riasecWeights: { S: 3 },
      },
    ],
  },
  {
    id: "r_pick_2",
    chapter: "interests",
    inQuickMode: true,
    kind: "choice",
    selectionMode: "single",
    prompt: {
      "10-13": "If you earned a free pass to shadow someone for a day, whose day sounds most interesting?",
      "14-17": "For a one-week work placement, which day-to-day environment fits you best?",
      "18+": "Which workday description sounds most satisfying six months in?",
    },
    promptByRegion: {
      nigeria: {
        "14-17": "For a holiday internship in Lagos, Abuja, or remotely, which workspace excites you?",
        "18+": "Which workday description sounds most rewarding to spend 40 hours a week doing?",
      },
      uk: {
        "14-17": "For a Year 10/Year 12 work experience week, which placement would you pick first?",
        "18+": "Which workday description sounds most rewarding to spend 40 hours a week doing?",
      },
    },
    options: [
      {
        id: "r2_enterprise",
        label: "Pitching a product, negotiating deals, and steering a growing team",
        labelByAge: {
          "10-13": "Running a mini market stall, setting prices, and persuading buyers",
          "14-17": "Pitching a business idea, rallying people, and managing sales",
        },
        riasecWeights: { E: 3, S: 1 },
      },
      {
        id: "r2_conventional",
        label: "Keeping budgets accurate, auditing records, and making operations run smoothly",
        labelByAge: {
          "10-13": "Tracking scores, organizing supplies, and checking every list is right",
          "14-17": "Organizing schedules, spreadsheets, and accurate records",
        },
        riasecWeights: { C: 3, I: 1 },
      },
      {
        id: "r2_realistic",
        label: "Working outdoors or in a workshop with tools, equipment, or sensors",
        labelByAge: {
          "10-13": "Working outdoors with plants, animals, sports gear, or tools",
          "14-17": "Hands-on lab, field, engineering, or workshop work",
        },
        riasecWeights: { R: 3 },
      },
      {
        id: "r2_artistic",
        label: "Producing original media, spaces, interfaces, or written pieces",
        labelByAge: {
          "10-13": "Creating comics, animations, music, or room designs",
          "14-17": "Creating visual media, digital interfaces, architecture, or writing",
        },
        riasecWeights: { A: 3 },
      },
    ],
  },
  {
    id: "r_pick_3",
    chapter: "interests",
    inQuickMode: true,
    kind: "choice",
    selectionMode: "single",
    prompt: {
      "10-13": "A local community centre wants to solve a problem: wasted electricity and messy rooms. How would you help?",
      "14-17": "A local clinic needs help modernizing how patients book visits and understand health advice. Pick your role:",
      "18+": "A city energy or health service asks you to improve how it runs. Which angle do you pick?",
    },
    options: [
      {
        id: "r3_tech_data",
        label: "Analyze usage patterns and design a clear tracking system",
        labelByAge: {
          "10-13": "Count how much power each room uses and make a smart chart",
        },
        riasecWeights: { I: 2, C: 2 },
      },
      {
        id: "r3_care_teach",
        label: "Listen to visitors and create friendly guides so nobody gets confused",
        labelByAge: {
          "10-13": "Talk to everyone using the centre and make friendly signs",
        },
        riasecWeights: { S: 3, A: 1 },
      },
      {
        id: "r3_lead_plan",
        label: "Organize sponsors, set targets, and get local leaders on board",
        labelByAge: {
          "10-13": "Convince classmates and adults to join a clean-up and energy challenge",
        },
        riasecWeights: { E: 3, C: 1 },
      },
      {
        id: "r3_fix_build",
        label: "Install timers, fix faulty switches, and improve the physical setup",
        labelByAge: {
          "10-13": "Put up shelves, label bins, and check which switches stay on",
        },
        riasecWeights: { R: 3 },
      },
    ],
  },
  {
    id: "r_pick_4",
    chapter: "interests",
    inQuickMode: true,
    kind: "choice",
    selectionMode: "single",
    prompt: {
      "10-13": "When you open YouTube or pick a book for fun, what pulls you in most often?",
      "14-17": "Which topic could you talk about for 20 minutes without checking the clock?",
      "18+": "Which kind of documentary, podcast, or article do you finish every time?",
    },
    options: [
      {
        id: "r4_science",
        label: "How machines, medicine, code, or the brain actually work",
        riasecWeights: { I: 3, R: 1 },
      },
      {
        id: "r4_design",
        label: "How films, games, clothes, buildings, or music are crafted",
        riasecWeights: { A: 3 },
      },
      {
        id: "r4_people",
        label: "Why people behave the way they do and how communities thrive",
        riasecWeights: { S: 3, I: 1 },
      },
      {
        id: "r4_money",
        label: "How businesses grow, how laws work, or how systems stay organized",
        riasecWeights: { E: 2, C: 2 },
      },
    ],
  },
  {
    id: "r_pick_5",
    chapter: "interests",
    inQuickMode: false,
    kind: "choice",
    selectionMode: "single",
    prompt: {
      "10-13": "If your school offered one extra club this term, which would you sign up for?",
      "14-17": "You have space for one major elective or weekend workshop. Which do you choose?",
      "18+": "You get funding for one six-week evening course outside work. Which do you pick?",
    },
    options: [
      {
        id: "r5_robotics",
        label: "Robotics, electronics, or hands-on engineering lab",
        riasecWeights: { R: 2, I: 2 },
      },
      {
        id: "r5_debate",
        label: "Mock trial, entrepreneurship, or public speaking",
        riasecWeights: { E: 3, S: 1 },
      },
      {
        id: "r5_media",
        label: "Digital illustration, filmmaking, or creative writing",
        riasecWeights: { A: 3 },
      },
      {
        id: "r5_finance",
        label: "Data spreadsheets, bookkeeping, or logistics planning",
        riasecWeights: { C: 3, I: 1 },
      },
    ],
  },
  {
    id: "r_pick_6",
    chapter: "interests",
    inQuickMode: false,
    kind: "choice",
    selectionMode: "single",
    prompt: {
      "10-13": "Which compliment would make you feel proudest?",
      "14-17": "Which feedback from a teacher or mentor means the most to you?",
      "18+": "Which recognition from colleagues would feel most meaningful?",
    },
    options: [
      {
        id: "r6_fixed",
        label: "\"You built something solid that actually works in the real world.\"",
        riasecWeights: { R: 3 },
      },
      {
        id: "r6_solved",
        label: "\"You spotted the root cause nobody else saw.\"",
        riasecWeights: { I: 3 },
      },
      {
        id: "r6_helped",
        label: "\"Because of your patience, someone else succeeded.\"",
        riasecWeights: { S: 3 },
      },
      {
        id: "r6_organized",
        label: "\"You turned a messy plan into a clear, reliable system.\"",
        riasecWeights: { C: 2, E: 2 },
      },
    ],
  },

  // Chapter 3: Pattern Arena (Visual matrices and sequences)
  {
    id: "pat_1",
    chapter: "patterns",
    inQuickMode: true,
    kind: "pattern_matrix",
    domain: "pattern",
    gridCols: 3,
    prompt: {
      "10-13": "Look across each row. Which tile completes the bottom-right corner?",
      "14-17": "Identify the rule across rows and columns to complete the bottom-right tile.",
      "18+": "Deduce the row and column transformations to complete the matrix.",
    },
    // Row 1: circle 1 outline, circle 2 outline, circle 3 outline
    // Row 2: square 1 striped, square 2 striped, square 3 striped
    // Row 3: triangle 1 solid, triangle 2 solid, ? -> triangle 3 solid
    cells: [
      { shape: "circle", fill: "outline", count: 1, rotation: 0 },
      { shape: "circle", fill: "outline", count: 2, rotation: 0 },
      { shape: "circle", fill: "outline", count: 3, rotation: 0 },
      { shape: "square", fill: "striped", count: 1, rotation: 0 },
      { shape: "square", fill: "striped", count: 2, rotation: 0 },
      { shape: "square", fill: "striped", count: 3, rotation: 0 },
      { shape: "triangle", fill: "solid", count: 1, rotation: 0 },
      { shape: "triangle", fill: "solid", count: 2, rotation: 0 },
      null,
    ],
    options: [
      {
        id: "pat1_a",
        label: "Two solid triangles",
        visual: { shape: "triangle", fill: "solid", count: 2, rotation: 0 },
        isCorrect: false,
      },
      {
        id: "pat1_b",
        label: "Three solid triangles",
        visual: { shape: "triangle", fill: "solid", count: 3, rotation: 0 },
        isCorrect: true,
      },
      {
        id: "pat1_c",
        label: "Three outline triangles",
        visual: { shape: "triangle", fill: "outline", count: 3, rotation: 0 },
        isCorrect: false,
      },
      {
        id: "pat1_d",
        label: "Three solid squares",
        visual: { shape: "square", fill: "solid", count: 3, rotation: 0 },
        isCorrect: false,
      },
    ],
    explanation: {
      "10-13": "Each row keeps the same shape and fill, and adds 1 more item from left to right (1, 2, 3).",
      "14-17": "Each row holds shape and fill constant while increasing the count from 1 to 3.",
      "18+": "Shape and fill remain invariant per row while item count increments 1, 2, 3 across columns.",
    },
  },
  {
    id: "pat_2",
    chapter: "patterns",
    inQuickMode: true,
    kind: "pattern_matrix",
    domain: "pattern",
    gridCols: 3,
    prompt: {
      "10-13": "Each row has all three shapes and all three fills once. Which tile fits the empty corner?",
      "14-17": "Each row contains each shape and each fill pattern exactly once. Find the missing tile.",
      "18+": "Determine which shape, fill, and orientation satisfies the Latin-square rule.",
    },
    // Row 1: circle outline, square solid, diamond striped
    // Row 2: square striped, diamond outline, circle solid
    // Row 3: diamond solid, circle striped, ? -> square outline
    cells: [
      { shape: "circle", fill: "outline", count: 1, rotation: 0 },
      { shape: "square", fill: "solid", count: 1, rotation: 0 },
      { shape: "diamond", fill: "striped", count: 1, rotation: 0 },
      { shape: "square", fill: "striped", count: 1, rotation: 0 },
      { shape: "diamond", fill: "outline", count: 1, rotation: 0 },
      { shape: "circle", fill: "solid", count: 1, rotation: 0 },
      { shape: "diamond", fill: "solid", count: 1, rotation: 0 },
      { shape: "circle", fill: "striped", count: 1, rotation: 0 },
      null,
    ],
    options: [
      {
        id: "pat2_a",
        label: "Outline square",
        visual: { shape: "square", fill: "outline", count: 1, rotation: 0 },
        isCorrect: true,
      },
      {
        id: "pat2_b",
        label: "Solid square",
        visual: { shape: "square", fill: "solid", count: 1, rotation: 0 },
        isCorrect: false,
      },
      {
        id: "pat2_c",
        label: "Outline diamond",
        visual: { shape: "diamond", fill: "outline", count: 1, rotation: 0 },
        isCorrect: false,
      },
      {
        id: "pat2_d",
        label: "Striped square",
        visual: { shape: "square", fill: "striped", count: 1, rotation: 0 },
        isCorrect: false,
      },
    ],
    explanation: {
      "10-13": "Row 3 already has diamond and circle, so it needs a square. It has solid and striped, so it needs outline.",
      "14-17": "Row 3 lacks the square shape and the outline fill.",
      "18+": "By elimination across row 3, both shape (square) and fill (outline) are missing.",
    },
  },
  {
    id: "pat_3",
    chapter: "patterns",
    inQuickMode: true,
    kind: "pattern_matrix",
    domain: "pattern",
    gridCols: 4,
    prompt: {
      "10-13": "Watch how the triangle turns clockwise step by step. Which picture comes fourth?",
      "14-17": "Follow the rotation and fill pattern across this 4-step sequence.",
      "18+": "Track the angular rotation and fill alternation across the sequence.",
    },
    // Sequence: tri 0 solid, tri 90 outline, tri 180 solid, ? -> tri 270 outline
    cells: [
      { shape: "triangle", fill: "solid", count: 1, rotation: 0 },
      { shape: "triangle", fill: "outline", count: 1, rotation: 90 },
      { shape: "triangle", fill: "solid", count: 1, rotation: 180 },
      null,
    ],
    options: [
      {
        id: "pat3_a",
        label: "Solid triangle pointing left (270°)",
        visual: { shape: "triangle", fill: "solid", count: 1, rotation: 270 },
        isCorrect: false,
      },
      {
        id: "pat3_b",
        label: "Outline triangle pointing left (270°)",
        visual: { shape: "triangle", fill: "outline", count: 1, rotation: 270 },
        isCorrect: true,
      },
      {
        id: "pat3_c",
        label: "Outline triangle pointing up (0°)",
        visual: { shape: "triangle", fill: "outline", count: 1, rotation: 0 },
        isCorrect: false,
      },
      {
        id: "pat3_d",
        label: "Outline triangle pointing right (90°)",
        visual: { shape: "triangle", fill: "outline", count: 1, rotation: 90 },
        isCorrect: false,
      },
    ],
    explanation: {
      "10-13": "The triangle turns 90 degrees clockwise each step (up, right, down, left) and switches solid, outline, solid, outline.",
      "14-17": "Each step rotates 90 degrees clockwise and alternates between solid and outline.",
      "18+": "Rotation advances +90 degrees per step while fill alternates solid/outline, giving 270 degrees outline.",
    },
  },
  {
    id: "pat_4",
    chapter: "patterns",
    inQuickMode: false,
    kind: "pattern_matrix",
    domain: "pattern",
    gridCols: 3,
    prompt: {
      "10-13": "Notice how both the number of shapes and the highlight color change. What goes in the corner?",
      "14-17": "Combine the count rule across rows with the accent-color rule down columns.",
      "18+": "Synthesize both horizontal count progression and vertical accent-state shifts.",
    },
    // Row 1: hex 1-3 outline (accent alternates false, true, false)
    // Row 2: diamond 2-4 striped (accent alternates true, false, true)
    // Row 3: circle 1-3 solid (accent alternates false, true, false)
    cells: [
      { shape: "hex", fill: "outline", count: 1, rotation: 0, accent: false },
      { shape: "hex", fill: "outline", count: 2, rotation: 0, accent: true },
      { shape: "hex", fill: "outline", count: 3, rotation: 0, accent: false },
      { shape: "diamond", fill: "striped", count: 2, rotation: 0, accent: true },
      { shape: "diamond", fill: "striped", count: 3, rotation: 0, accent: false },
      { shape: "diamond", fill: "striped", count: 4, rotation: 0, accent: true },
      { shape: "circle", fill: "solid", count: 1, rotation: 0, accent: false },
      { shape: "circle", fill: "solid", count: 2, rotation: 0, accent: true },
      null,
    ],
    options: [
      {
        id: "pat4_a",
        label: "Three solid circles (accent color)",
        visual: { shape: "circle", fill: "solid", count: 3, rotation: 0, accent: true },
        isCorrect: false,
      },
      {
        id: "pat4_b",
        label: "Three solid circles (base ink)",
        visual: { shape: "circle", fill: "solid", count: 3, rotation: 0, accent: false },
        isCorrect: true,
      },
      {
        id: "pat4_c",
        label: "Four solid circles (base ink)",
        visual: { shape: "circle", fill: "solid", count: 4, rotation: 0, accent: false },
        isCorrect: false,
      },
      {
        id: "pat4_d",
        label: "Three outline circles (base ink)",
        visual: { shape: "circle", fill: "outline", count: 3, rotation: 0, accent: false },
        isCorrect: false,
      },
    ],
    explanation: {
      "10-13": "Across each row you add 1 shape, and the color flips back and forth each step.",
      "14-17": "Count increases by +1 left-to-right while color alternates each step, returning to base ink on tile 3.",
      "18+": "Count increments +1 across the row and color polarity alternates per cell (false, true, false).",
    },
  },
  {
    id: "pat_5",
    chapter: "patterns",
    inQuickMode: false,
    kind: "pattern_matrix",
    domain: "pattern",
    gridCols: 4,
    prompt: {
      "10-13": "Look at both the number of shapes and how they turn. Which tile comes next?",
      "14-17": "Track two rules at once: item count and rotation.",
      "18+": "Identify the fourth term combining count progression and alternating fill.",
    },
    cells: [
      { shape: "diamond", fill: "solid", count: 1, rotation: 0 },
      { shape: "diamond", fill: "outline", count: 2, rotation: 45 },
      { shape: "diamond", fill: "solid", count: 3, rotation: 0 },
      null,
    ],
    options: [
      {
        id: "pat5_a",
        label: "Four outline rotated diamonds",
        visual: { shape: "diamond", fill: "outline", count: 4, rotation: 45 },
        isCorrect: true,
      },
      {
        id: "pat5_b",
        label: "Four solid rotated diamonds",
        visual: { shape: "diamond", fill: "solid", count: 4, rotation: 45 },
        isCorrect: false,
      },
      {
        id: "pat5_c",
        label: "Four outline upright diamonds",
        visual: { shape: "diamond", fill: "outline", count: 4, rotation: 0 },
        isCorrect: false,
      },
      {
        id: "pat5_d",
        label: "Three outline rotated diamonds",
        visual: { shape: "diamond", fill: "outline", count: 3, rotation: 45 },
        isCorrect: false,
      },
    ],
    explanation: {
      "10-13": "Count goes 1, 2, 3, 4; fill switches solid, outline, solid, outline; and shape switches upright, tilted, upright, tilted.",
      "14-17": "Count adds 1 per step while fill (solid/outline) and tilt (0°/45°) both alternate.",
      "18+": "Count = 4, fill alternates to outline, and orientation alternates to 45°.",
    },
  },

  // Chapter 4: Word and Number Lab (6 items)
  {
    id: "wn_verb_1",
    chapter: "wordnumber",
    inQuickMode: true,
    kind: "mcq",
    domain: "verbal",
    prompt: {
      "10-13": "Compass is to Direction as Thermometer is to ___.",
      "14-17": "Architect is to Blueprint as Composer is to ___.",
      "18+": "Hypothesis is to Experiment as Prototype is to ___.",
    },
    options: [
      { id: "v1_a", label: "Temperature", labelByAge: { "14-17": "Musical score", "18+": "User testing" }, isCorrect: true },
      { id: "v1_b", label: "Rain", labelByAge: { "14-17": "Concert hall", "18+": "Final invoice" }, isCorrect: false },
      { id: "v1_c", label: "Clock", labelByAge: { "14-17": "Violin bow", "18+": "Patent law" }, isCorrect: false },
      { id: "v1_d", label: "Speed", labelByAge: { "14-17": "Audience applause", "18+": "Job interview" }, isCorrect: false },
    ],
    explanation: {
      "10-13": "A compass measures direction, and a thermometer measures temperature.",
      "14-17": "An architect writes the blueprint before building; a composer writes the musical score before playing.",
      "18+": "A hypothesis is built to be evaluated by an experiment; a prototype is built to be evaluated by user testing.",
    },
  },
  {
    id: "wn_quant_1",
    chapter: "wordnumber",
    inQuickMode: true,
    kind: "mcq",
    domain: "quantitative",
    prompt: {
      "10-13": "You save $4 each week. How many weeks does it take to buy a $28 kit?",
      "14-17": "A student saves $15 a week and already has $35. How many weeks until they reach $110?",
      "18+": "A small project costs $420 up front and saves $70 per month. How many months to break even?",
    },
    promptByRegion: {
      nigeria: {
        "10-13": "You save ₦500 each week from your allowance. How many weeks to save ₦3,500 for a science kit?",
        "14-17": "Tunde saves ₦1,500 a week and already has ₦3,500. How many weeks until he reaches ₦11,000?",
        "18+": "A small solar fan setup costs ₦180,000 up front and cuts fuel spend by ₦30,000 per month. How many months to break even?",
      },
      uk: {
        "10-13": "You save £4 each week from pocket money. How many weeks to save £28 for a robotics kit?",
        "14-17": "Amara saves £15 a week and already has £35. How many weeks until she reaches £110?",
        "18+": "A railcard costs £30 up front and saves £7.50 per trip. How many trips before it pays for itself?",
      },
    },
    options: [
      { id: "q1_a", label: "6", labelByAge: { "14-17": "4", "18+": "5" }, isCorrect: false },
      { id: "q1_b", label: "7", labelByAge: { "14-17": "5", "18+": "6" }, isCorrect: true },
      { id: "q1_c", label: "8", labelByAge: { "14-17": "6", "18+": "7" }, isCorrect: false },
      { id: "q1_d", label: "9", labelByAge: { "14-17": "7", "18+": "8" }, isCorrect: false },
    ],
    optionsByRegion: {
      nigeria: [
        { id: "q1_ng_a", label: "6", labelByAge: { "14-17": "4", "18+": "5" }, isCorrect: false },
        { id: "q1_ng_b", label: "7", labelByAge: { "14-17": "5", "18+": "6" }, isCorrect: true },
        { id: "q1_ng_c", label: "8", labelByAge: { "14-17": "6", "18+": "7" }, isCorrect: false },
        { id: "q1_ng_d", label: "9", labelByAge: { "14-17": "7", "18+": "8" }, isCorrect: false },
      ],
      uk: [
        { id: "q1_uk_a", label: "6", labelByAge: { "14-17": "4", "18+": "3" }, isCorrect: false },
        { id: "q1_uk_b", label: "7", labelByAge: { "14-17": "5", "18+": "4" }, isCorrect: true },
        { id: "q1_uk_c", label: "8", labelByAge: { "14-17": "6", "18+": "5" }, isCorrect: false },
        { id: "q1_uk_d", label: "9", labelByAge: { "14-17": "7", "18+": "6" }, isCorrect: false },
      ],
    },
    explanation: {
      "10-13": "Divide the total price by the amount saved each week.",
      "14-17": "Subtract what is already saved from the goal, then divide by the weekly savings.",
      "18+": "Divide the upfront cost by the monthly or per-trip saving.",
    },
  },
  {
    id: "wn_verb_2",
    chapter: "wordnumber",
    inQuickMode: true,
    kind: "mcq",
    domain: "verbal",
    prompt: {
      "10-13": "Which word does NOT belong with the others? Apple, Mango, Carrot, Banana.",
      "14-17": "Read carefully: \"Every coding club member uses Python. Some maths club members are in the coding club.\" Which statement MUST be true?",
      "18+": "Statement: \"All clinic nurses passed triage training. Nobody on the weekend rota missed triage training.\" Which conclusion follows strictly?",
    },
    options: [
      {
        id: "v2_a",
        label: "Carrot (it is a root vegetable, the others are tree fruits)",
        labelByAge: {
          "14-17": "At least some maths club members use Python",
          "18+": "Insufficient info to say all weekend staff are clinic nurses",
        },
        isCorrect: true,
      },
      {
        id: "v2_b",
        label: "Banana (it is yellow)",
        labelByAge: {
          "14-17": "Every Python user is in the maths club",
          "18+": "Everyone on the weekend rota is a clinic nurse",
        },
        isCorrect: false,
      },
      {
        id: "v2_c",
        label: "Mango (it has one big seed)",
        labelByAge: {
          "14-17": "All maths club members are in the coding club",
          "18+": "No clinic nurse works on the weekend rota",
        },
        isCorrect: false,
      },
      {
        id: "v2_d",
        label: "Apple (it grows in cooler weather)",
        labelByAge: {
          "14-17": "No coding club member likes maths",
          "18+": "Triage training is only for weekend staff",
        },
        isCorrect: false,
      },
    ],
    explanation: {
      "10-13": "Apple, mango, and banana are fruits; carrot is a root vegetable.",
      "14-17": "The overlap between maths club and coding club must follow the coding club rule: using Python.",
      "18+": "Sharing triage training does not mean the weekend group equals the clinic nurse group.",
    },
  },
  {
    id: "wn_quant_2",
    chapter: "wordnumber",
    inQuickMode: true,
    kind: "mcq",
    domain: "quantitative",
    prompt: {
      "10-13": "A classroom has 24 chairs in 4 equal rows. If 2 chairs are moved out of each row, how many chairs are left in total?",
      "14-17": "A 600 MB file downloads at 15 MB per second for 20 seconds, then slows to 10 MB per second. How many more seconds does it need?",
      "18+": "A team's weekly sprint handles 40 tickets. After automating repetitive checks, capacity rises 25%. How many tickets can they handle in 2 weeks?",
    },
    options: [
      {
        id: "q2_a",
        label: "12",
        labelByAge: { "14-17": "20", "18+": "90" },
        isCorrect: false,
      },
      {
        id: "q2_b",
        label: "16",
        labelByAge: { "14-17": "30", "18+": "100" },
        isCorrect: true,
      },
      {
        id: "q2_c",
        label: "18",
        labelByAge: { "14-17": "40", "18+": "110" },
        isCorrect: false,
      },
      {
        id: "q2_d",
        label: "20",
        labelByAge: { "14-17": "50", "18+": "125" },
        isCorrect: false,
      },
    ],
    explanation: {
      "10-13": "4 rows x 2 chairs removed = 8 chairs removed. 24 - 8 = 16 chairs left.",
      "14-17": "20s x 15 MB/s = 300 MB downloaded. 300 MB left at 10 MB/s = 30 more seconds.",
      "18+": "40 + 25% of 40 = 50 tickets per week, so 100 tickets across 2 weeks.",
    },
  },
  {
    id: "wn_verb_3",
    chapter: "wordnumber",
    inQuickMode: false,
    kind: "mcq",
    domain: "verbal",
    prompt: {
      "10-13": "Choose the closest meaning to \"reliable\" in: \"Zainab is a reliable teammate.\"",
      "14-17": "Choose the word that best completes: \"Because the solar batteries held enough charge, the evening class continued without ___.\"",
      "18+": "In a technical report, which sentence states the cause-and-effect most precisely without exaggerating?",
    },
    options: [
      {
        id: "v3_a",
        label: "Someone you can count on to do what they promised",
        labelByAge: {
          "14-17": "interruption",
          "18+": "\"Page load time dropped from 2.4s to 1.1s after compressing images.\"",
        },
        isCorrect: true,
      },
      {
        id: "v3_b",
        label: "Someone who always talks the loudest",
        labelByAge: {
          "14-17": "invitation",
          "18+": "\"Images were improved, making the site feel dramatically better for everyone.\"",
        },
        isCorrect: false,
      },
      {
        id: "v3_c",
        label: "Someone who finishes first even if messy",
        labelByAge: {
          "14-17": "explanation",
          "18+": "\"The platform revolutionized speed across all user journeys.\"",
        },
        isCorrect: false,
      },
      {
        id: "v3_d",
        label: "Someone who never asks questions",
        labelByAge: {
          "14-17": "decoration",
          "18+": "\"Load speed probably became faster because the server felt lighter.\"",
        },
        isCorrect: false,
      },
    ],
    explanation: {
      "10-13": "Reliable means trustworthy and consistent, someone others can depend on.",
      "14-17": "\"Without interruption\" fits the meaning of continuous power.",
      "18+": "Stating the exact measured before/after numbers and the action avoids vague claims.",
    },
  },
  {
    id: "wn_quant_3",
    chapter: "wordnumber",
    inQuickMode: false,
    kind: "mcq",
    domain: "quantitative",
    prompt: {
      "10-13": "A school bus holds 18 students. 50 students are going on a trip. How many buses are needed so nobody is left behind?",
      "14-17": "A 20% discount reduces a jacket's price to $48. What was the original price before the discount?",
      "18+": "Revenue grows from 80,000 to 100,000, while costs grow from 50,000 to 65,000. Did profit margin percentage go up or down?",
    },
    promptByRegion: {
      nigeria: {
        "14-17": "After a 20% discount, a textbook costs ₦4,800. What was the original price before the discount?",
        "18+": "A shop's sales rise from ₦800,000 to ₦1,000,000, while costs rise from ₦500,000 to ₦650,000. What happened to profit margin %?",
      },
      uk: {
        "14-17": "After a 20% student discount, a coat costs £48. What was the original price?",
        "18+": "A bakery's revenue rises from £80,000 to £100,000, while costs rise from £50,000 to £65,000. What happened to profit margin %?",
      },
    },
    options: [
      {
        id: "q3_a",
        label: "2 buses",
        labelByAge: { "14-17": "58", "18+": "Margin went up (from 37.5% to 40%)" },
        isCorrect: false,
      },
      {
        id: "q3_b",
        label: "3 buses",
        labelByAge: { "14-17": "60", "18+": "Margin went down (from 37.5% to 35%)" },
        isCorrect: true,
      },
      {
        id: "q3_c",
        label: "4 buses",
        labelByAge: { "14-17": "64", "18+": "Margin stayed identical at 37.5%" },
        isCorrect: false,
      },
      {
        id: "q3_d",
        label: "5 buses",
        labelByAge: { "14-17": "72", "18+": "Profit amount fell too" },
        isCorrect: false,
      },
    ],
    optionsByRegion: {
      nigeria: [
        { id: "q3_ng_a", label: "2 buses", labelByAge: { "14-17": "₦5,760", "18+": "Margin went up (from 37.5% to 40%)" }, isCorrect: false },
        { id: "q3_ng_b", label: "3 buses", labelByAge: { "14-17": "₦6,000", "18+": "Margin went down (from 37.5% to 35%)" }, isCorrect: true },
        { id: "q3_ng_c", label: "4 buses", labelByAge: { "14-17": "₦6,400", "18+": "Margin stayed identical at 37.5%" }, isCorrect: false },
        { id: "q3_ng_d", label: "5 buses", labelByAge: { "14-17": "₦7,200", "18+": "Total profit amount dropped" }, isCorrect: false },
      ],
      uk: [
        { id: "q3_uk_a", label: "2 buses", labelByAge: { "14-17": "£57.60", "18+": "Margin went up (from 37.5% to 40%)" }, isCorrect: false },
        { id: "q3_uk_b", label: "3 buses", labelByAge: { "14-17": "£60.00", "18+": "Margin went down (from 37.5% to 35%)" }, isCorrect: true },
        { id: "q3_uk_c", label: "4 buses", labelByAge: { "14-17": "£64.00", "18+": "Margin stayed identical at 37.5%" }, isCorrect: false },
        { id: "q3_uk_d", label: "5 buses", labelByAge: { "14-17": "£72.00", "18+": "Total profit amount dropped" }, isCorrect: false },
      ],
    },
    explanation: {
      "10-13": "2 buses hold 36 students, which leaves 14 behind. You need 3 buses (capacity 54).",
      "14-17": "If 20% is off, you paid 80% (0.8) of the original price. Divide by 0.8 to get 60 (or ₦6,000 / £60).",
      "18+": "Profit rose from 30k/80k (37.5%) to 35k/100k (35%), so total profit grew while margin % slipped.",
    },
  },

  // Chapter 5: Signal Tap Sprint (2 working-memory rounds)
  {
    id: "mem_1",
    chapter: "memory",
    inQuickMode: true,
    kind: "memory_sprint",
    domain: "memory",
    gridSize: 3,
    prompt: {
      "10-13": "Round 1: Press \"Play Signal\" and watch the 3 tiles light up. Then tap them in the same order.",
      "14-17": "Round 1: Press \"Play Signal\", watch the 4-tile sequence, and repeat it accurately.",
      "18+": "Round 1: Press \"Play Signal\", memorize the 5-tile sequence, and reproduce it in order.",
    },
    sequencesByAge: {
      "10-13": [0, 4, 7],
      "14-17": [1, 3, 8, 4],
      "18+": [2, 4, 6, 1, 7],
    },
    displayMsByAge: {
      "10-13": 700,
      "14-17": 620,
      "18+": 540,
    },
  },
  {
    id: "mem_2",
    chapter: "memory",
    inQuickMode: true,
    kind: "memory_sprint",
    domain: "memory",
    gridSize: 3,
    prompt: {
      "10-13": "Round 2: One step longer! Watch the 4 tiles light up, then tap them back in order.",
      "14-17": "Round 2: Watch the 5-tile sequence carefully and repeat it cleanly.",
      "18+": "Round 2: Watch the 6-tile sequence carefully and repeat it cleanly.",
    },
    sequencesByAge: {
      "10-13": [2, 5, 3, 8],
      "14-17": [0, 4, 2, 7, 5],
      "18+": [0, 5, 7, 2, 4, 8],
    },
    displayMsByAge: {
      "10-13": 680,
      "14-17": 600,
      "18+": 520,
    },
  },

  // Chapter 6: Work Style and Drivers (3 items)
  {
    id: "val_budget",
    chapter: "values",
    inQuickMode: true,
    kind: "token_budget",
    totalTokens: 10,
    prompt: {
      "10-13": "You have 10 Priority Tokens. Spend them on what would make a future job feel awesome to you.",
      "14-17": "Distribute 10 Priority Tokens across the five job conditions you care about most.",
      "18+": "Allocate 10 Priority Tokens to reflect the trade-offs you want in your ideal career.",
    },
    buckets: [
      {
        key: "autonomy" as WorkValue,
        title: "Independence",
        description: {
          "10-13": "Deciding how to do my own tasks without someone watching every move",
          "14-17": "Freedom over how and when you solve problems",
          "18+": "High autonomy over schedule, methods, and ownership",
        },
      },
      {
        key: "teamwork" as WorkValue,
        title: "People & Teamwork",
        description: {
          "10-13": "Working closely with friendly teammates every day",
          "14-17": "Daily collaboration and lively group energy",
          "18+": "Close-knit collaboration, mentoring, and shared wins",
        },
      },
      {
        key: "creativity" as WorkValue,
        title: "Originality & Making",
        description: {
          "10-13": "Making new designs, stories, code, or physical builds",
          "14-17": "Inventing fresh ideas instead of repeating routine steps",
          "18+": "Creative freedom to design, invent, and shape original work",
        },
      },
      {
        key: "stability" as WorkValue,
        title: "Steady Security",
        description: {
          "10-13": "Clear rules, steady routine, and reliable pay",
          "14-17": "Predictable career path, clear expectations, and reliable income",
          "18+": "Dependable compensation, clear structure, and low volatility",
        },
      },
      {
        key: "impact" as WorkValue,
        title: "Helping & Purpose",
        description: {
          "10-13": "Knowing my work helps people, animals, or the planet",
          "14-17": "Visible positive impact on people's health, rights, or environment",
          "18+": "Measurable social, health, civic, or environmental impact",
        },
      },
    ],
  },
  {
    id: "val_env",
    chapter: "values",
    inQuickMode: true,
    kind: "choice",
    selectionMode: "single",
    prompt: {
      "10-13": "Where would you be happiest spending most of your workday?",
      "14-17": "Which everyday work setting feels most natural to you?",
      "18+": "Which primary work environment gives you the best focus?",
    },
    options: [
      {
        id: "env_field",
        label: "Moving around: site visits, workshops, clinics, or outdoors",
        riasecWeights: { R: 2, S: 1 },
      },
      {
        id: "env_studio",
        label: "A creative studio or quiet maker space with tools and screens",
        riasecWeights: { A: 2, I: 1 },
      },
      {
        id: "env_hub",
        label: "A collaborative office or remote digital workspace with clear sprints",
        riasecWeights: { I: 1, C: 1, E: 1 },
      },
      {
        id: "env_community",
        label: "Classrooms, community spaces, or client meetings face-to-face",
        riasecWeights: { S: 2, E: 1 },
      },
    ],
  },
  {
    id: "val_grit",
    chapter: "values",
    inQuickMode: false,
    kind: "spectrum",
    trait: "conscientiousness",
    prompt: {
      "10-13": "When a puzzle or skill feels hard on day one, you keep practising over several weeks instead of quitting.",
      "14-17": "When a subject or project stalls midway, you stick with deliberate practice until it clicks.",
      "18+": "Long-term goals hold your commitment across months even when early progress feels slow.",
    },
    leftAnchor: {
      "10-13": "I switch if it stays hard",
      "14-17": "Slow progress discourages me",
      "18+": "Prefer quick feedback loops",
    },
    rightAnchor: {
      "10-13": "I keep practising until it clicks",
      "14-17": "I stick with hard goals",
      "18+": "Patient with multi-month goals",
    },
    labels: STANDARD_SPECTRUM_LABELS,
  },
];
