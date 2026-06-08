import type { LessonPreset, Tool, WorkflowStep } from "../types";

export const verifiedOn = "June 8, 2026";

export const workflowSteps: WorkflowStep[] = [
  {
    id: "brief",
    title: "Lesson Brief",
    owner: "Team lead",
    tool: "Spanish Lesson Studio",
    output: "Topic, audience, vocabulary targets, and duration locked",
    checklist: [
      "Choose one language objective only",
      "Write the Bangla learner pain point",
      "Define the 3-5 Spanish words or phrases",
    ],
  },
  {
    id: "script",
    title: "Script",
    owner: "Writer",
    tool: "ChatGPT",
    output: "Bangla narration with Spanish examples and pronunciation cues",
    checklist: [
      "Ask for table: Spanish, pronunciation, Bangla meaning",
      "Include one warm micro-story",
      "End with a speaking practice prompt",
    ],
  },
  {
    id: "voice",
    title: "Voice",
    owner: "Audio producer",
    tool: "ElevenLabs or HeyGen voice",
    output: "Clean narration track or avatar-ready script audio",
    checklist: [
      "Use only consented voice clones",
      "Export a consistent voice style",
      "Listen for Bangla and Spanish pronunciation errors",
    ],
  },
  {
    id: "avatar",
    title: "Avatar",
    owner: "Presenter",
    tool: "HeyGen",
    output: "Talking-head avatar video",
    checklist: [
      "Use consented avatar likeness",
      "Choose 1080p for most social posts",
      "Keep sentences short for natural lip sync",
    ],
  },
  {
    id: "edit",
    title: "Edit",
    owner: "Editor",
    tool: "CapCut or Descript",
    output: "Tight cut with captions, overlays, and repaired audio",
    checklist: [
      "Remove filler words or awkward pauses",
      "Add captions for every Spanish target",
      "Keep visual changes aligned to lesson beats",
    ],
  },
  {
    id: "template",
    title: "Template",
    owner: "Designer",
    tool: "CapCut + Canva",
    output: "Reusable short-form lesson design",
    checklist: [
      "Lock type scale and caption style",
      "Save one intro and one practice ending",
      "Export square, vertical, and YouTube thumbnail variants",
    ],
  },
  {
    id: "thumbnail",
    title: "Thumbnail",
    owner: "Designer",
    tool: "Canva",
    output: "Readable thumbnail with Spanish hook and Bangla context",
    checklist: [
      "Use 3-5 words max for the main hook",
      "Avoid tiny Bangla text",
      "Keep the topic visible at mobile size",
    ],
  },
  {
    id: "publish",
    title: "Publish",
    owner: "Publisher",
    tool: "YouTube, TikTok, Reels",
    output: "Posted lesson with caption, disclosure, and follow-up prompt",
    checklist: [
      "Add AI-generated media disclosure when public",
      "Credit licensed assets when required",
      "Ask learners to speak one Spanish sentence in comments",
    ],
  },
];

export const lessonPresets: LessonPreset[] = [
  {
    id: "seasons",
    label: "Seasons of the year",
    topic: "Seasons of the year in Spanish",
    spanishTargets: "la primavera, el verano, el otono, el invierno",
    audience: "Bengali-speaking beginners learning practical Spanish",
    culturalAngle:
      "Compare Bengali weather memories with Spanish-speaking countries' seasons.",
  },
  {
    id: "weekdays",
    label: "Days of the week",
    topic: "Days of the week in Spanish",
    spanishTargets:
      "lunes, martes, miercoles, jueves, viernes, sabado, domingo",
    audience: "Bengali-speaking adults who want travel and work vocabulary",
    culturalAngle:
      "Use a weekly routine: study, work, market day, family call, and rest.",
  },
  {
    id: "greetings",
    label: "First greetings",
    topic: "Basic greetings and polite phrases in Spanish",
    spanishTargets: "hola, buenos dias, buenas tardes, gracias, por favor",
    audience: "Bengali-speaking first-time Spanish learners",
    culturalAngle:
      "Show how tone and politeness change between friends, teachers, and shops.",
  },
];

export const tools: Tool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "script",
    role: "Script, lesson plan, examples, quiz questions, captions",
    bestUse:
      "Turn a lesson brief into Bangla narration with Spanish examples, practice drills, and social captions.",
    skipWhen:
      "You need final pronunciation validation from a native speaker or a formal curriculum review.",
    riskNote:
      "Language explanations can sound confident while being slightly off; review Spanish grammar and pronunciation before recording.",
    recommendation:
      "Use Plus for serious solo creation; Business only if team privacy, admin controls, and shared workspace matter.",
    sourceUrl: "https://chatgpt.com/pricing/",
    verifiedOn,
    caveat:
      "Pricing and model access can change; verify at checkout before purchase.",
    plans: [
      {
        id: "free",
        name: "Free",
        monthlyUsd: 0,
        displayPrice: "$0",
        billing: "monthly",
        included: ["Limited messages", "Basic prompt drafting"],
      },
      {
        id: "plus",
        name: "Plus",
        monthlyUsd: 20,
        displayPrice: "$20/mo",
        billing: "monthly",
        included: ["Higher usage", "Better models for writing and analysis"],
        recommended: true,
      },
      {
        id: "pro",
        name: "Pro",
        monthlyUsd: 200,
        displayPrice: "$200/mo",
        billing: "monthly",
        included: ["Highest personal usage", "Advanced research workflows"],
      },
      {
        id: "business",
        name: "Business",
        monthlyUsd: 30,
        annualMonthlyUsd: 25,
        displayPrice: "$25-$30/user/mo",
        billing: "per user",
        included: ["Workspace controls", "Team collaboration", "Privacy features"],
      },
    ],
  },
  {
    id: "heygen",
    name: "HeyGen",
    category: "avatar",
    role: "Talking-head avatar, multilingual video, video translation",
    bestUse:
      "Create the presenter video once the Bangla script and Spanish examples are approved.",
    skipWhen:
      "You need heavy documentary editing or natural classroom spontaneity from a real human shoot.",
    riskNote:
      "Use only consented avatar likenesses and disclose AI-generated media when publishing.",
    recommendation:
      "Creator is the practical starting point for solo avatar lessons; Pro is mainly for heavier premium usage or 4K.",
    sourceUrl: "https://www.heygen.com/pricing",
    verifiedOn,
    caveat:
      "Credit usage depends on avatar engine: Avatar III uses 3 credits/min; Avatar IV/V use 20 credits/min.",
    plans: [
      {
        id: "free",
        name: "Free",
        monthlyUsd: 0,
        displayPrice: "$0",
        billing: "monthly",
        included: ["Up to 3 videos/month", "Trial premium access"],
      },
      {
        id: "creator",
        name: "Creator",
        monthlyUsd: 29,
        annualMonthlyUsd: 24,
        displayPrice: "$29/mo or $24/mo annual",
        billing: "monthly or annual",
        included: ["Unlimited videos", "1080p export", "Voice cloning"],
        recommended: true,
      },
      {
        id: "pro",
        name: "Pro",
        monthlyUsd: 49,
        displayPrice: "From $49/mo",
        billing: "monthly",
        included: ["More credits", "Premium feature tiers"],
      },
      {
        id: "business",
        name: "Business",
        monthlyUsd: 149,
        seatMonthlyUsd: 20,
        displayPrice: "$149/mo + $20/seat/mo",
        billing: "team",
        included: ["Collaboration", "Central billing", "Longer videos"],
      },
    ],
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    category: "voice",
    role: "High-quality narration, voice cloning, sound design",
    bestUse:
      "Upgrade voice quality when HeyGen voice is not expressive enough or you want a reusable audio identity.",
    skipWhen:
      "The avatar platform voice already sounds natural and the budget is tight.",
    riskNote:
      "Clone voices only with explicit permission; keep original recordings and consent records.",
    recommendation:
      "Creator is the most useful voice-cloning tier for early production; Starter is enough for light testing.",
    sourceUrl: "https://elevenlabs.io/pricing",
    verifiedOn,
    caveat:
      "Credits convert into generated audio time and vary by model; unused/extra-credit rules can change.",
    plans: [
      {
        id: "free",
        name: "Free",
        monthlyUsd: 0,
        displayPrice: "$0",
        billing: "monthly",
        included: ["10k credits/month", "Text to speech", "Speech to text"],
      },
      {
        id: "starter",
        name: "Starter",
        monthlyUsd: 6,
        displayPrice: "$6/mo",
        billing: "monthly",
        included: ["Commercial license", "30k credits/month"],
      },
      {
        id: "creator",
        name: "Creator",
        monthlyUsd: 22,
        displayPrice: "$22/mo",
        billing: "monthly",
        included: ["Professional voice cloning", "121k credits/month"],
        recommended: true,
      },
      {
        id: "pro",
        name: "Pro",
        monthlyUsd: 99,
        displayPrice: "$99/mo",
        billing: "monthly",
        included: ["600k credits/month", "Higher quality audio"],
      },
      {
        id: "scale",
        name: "Scale",
        monthlyUsd: 299,
        displayPrice: "$299/mo",
        billing: "monthly",
        included: ["1.8M credits/month", "3 seats"],
      },
      {
        id: "business",
        name: "Business",
        monthlyUsd: 990,
        displayPrice: "$990/mo",
        billing: "monthly",
        included: ["6M credits/month", "10 seats"],
      },
    ],
  },
  {
    id: "descript",
    name: "Descript",
    category: "editing",
    role: "Text-based video/audio editing, filler-word removal, studio sound",
    bestUse:
      "Clean recorded clips, fix awkward phrases, remove filler words, and repair audio before final export.",
    skipWhen:
      "The video is fully generated in HeyGen and only needs simple captions and social polish.",
    riskNote:
      "AI audio repair can flatten emotion; listen through the final cut before publishing.",
    recommendation:
      "Use it selectively for human clips or rough recordings instead of forcing it into every avatar workflow.",
    sourceUrl: "https://www.descript.com/pricing",
    verifiedOn,
    caveat:
      "Media hours and AI credits are per editor and may need top-ups for heavy production.",
    plans: [
      {
        id: "free",
        name: "Free",
        monthlyUsd: 0,
        displayPrice: "$0",
        billing: "monthly",
        included: ["1 media hour/month", "Starter editing"],
      },
      {
        id: "hobbyist",
        name: "Hobbyist",
        monthlyUsd: 24,
        annualMonthlyUsd: 16,
        displayPrice: "$24/mo or $16/mo annual",
        billing: "per person",
        included: ["10 media hours/month", "400 AI credits/month"],
      },
      {
        id: "creator",
        name: "Creator",
        monthlyUsd: 35,
        annualMonthlyUsd: 24,
        displayPrice: "$35/mo or $24/mo annual",
        billing: "per person",
        included: ["30 media hours/month", "4K export", "800 AI credits/month"],
        recommended: true,
      },
      {
        id: "business",
        name: "Business",
        monthlyUsd: 65,
        annualMonthlyUsd: 50,
        displayPrice: "$65/mo or $50/mo annual",
        billing: "per person",
        included: ["40 media hours/month", "Brand Studio", "Priority support"],
      },
    ],
  },
  {
    id: "capcut",
    name: "CapCut",
    category: "editing",
    role: "Short-form edit, captions, templates, effects, social ratios",
    bestUse:
      "Finish vertical lessons with captions, quick overlays, reusable templates, and mobile-friendly edits.",
    skipWhen:
      "You need enterprise review controls or long-form professional post-production.",
    riskNote:
      "Pricing varies by region, device, and promotions; confirm in your account before budgeting.",
    recommendation:
      "Keep it in the default stack for final social polish, with a manual cost override in the calculator.",
    sourceUrl: "https://www.capcut.com/help/how-much-does-capcut-pro-cost",
    verifiedOn,
    caveat:
      "Official help confirms monthly and yearly plans, premium features, and 100GB cloud storage, but not one universal price.",
    plans: [
      {
        id: "free",
        name: "Free",
        monthlyUsd: 0,
        displayPrice: "$0",
        billing: "monthly",
        included: ["Core editing", "Basic captions", "Social exports"],
      },
      {
        id: "pro",
        name: "Pro",
        monthlyUsd: 0,
        displayPrice: "Variable",
        billing: "monthly or yearly",
        included: ["Premium tools", "Templates", "Effects", "100GB cloud storage"],
        recommended: true,
        variable: true,
      },
    ],
  },
  {
    id: "canva",
    name: "Canva",
    category: "design",
    role: "Thumbnail, visual templates, worksheets, social graphics",
    bestUse:
      "Create repeatable thumbnails, vocabulary slides, worksheets, and brand-consistent classroom visuals.",
    skipWhen:
      "You need complex motion graphics or frame-level video editing.",
    riskNote:
      "Check asset licensing and avoid tiny text that becomes unreadable in feeds.",
    recommendation:
      "Use Pro for brand kit and thumbnail workflow; Free is enough for early rough concepts.",
    sourceUrl: "https://www.canva.com/en/pricing/",
    verifiedOn,
    caveat:
      "Seeded from the annual official price and normalized monthly; checkout pricing remains editable.",
    plans: [
      {
        id: "free",
        name: "Free",
        monthlyUsd: 0,
        displayPrice: "$0",
        billing: "monthly",
        included: ["Templates", "Basic editor", "5GB cloud storage"],
      },
      {
        id: "pro",
        name: "Pro",
        monthlyUsd: 12,
        annualMonthlyUsd: 12,
        displayPrice: "$144/year",
        billing: "annual",
        included: ["Premium content", "Brand Kit", "More AI tools"],
        recommended: true,
      },
    ],
  },
  {
    id: "google-veo",
    name: "Google Gemini / Veo",
    category: "video",
    role: "B-roll, mnemonic scenes, short visual intros, generated cutaways",
    bestUse:
      "Generate short cultural visuals, memory hooks, intro shots, or practice-scene B-roll.",
    skipWhen:
      "You need the main talking-head presenter; use HeyGen for that instead.",
    riskNote:
      "Generated visuals can introduce cultural inaccuracies; review before using them to teach.",
    recommendation:
      "Use Flow/Veo sparingly for cinematic support clips, not as the core lesson engine.",
    sourceUrl: "https://gemini.google/us/subscriptions/?hl=en",
    verifiedOn,
    caveat:
      "API pricing is per generated second; subscription credit amounts and availability vary.",
    plans: [
      {
        id: "ai-plus",
        name: "Google AI Plus",
        monthlyUsd: 4.99,
        displayPrice: "$4.99/mo",
        billing: "monthly",
        included: ["200 Flow credits", "Video generation access"],
      },
      {
        id: "ai-pro",
        name: "Google AI Pro",
        monthlyUsd: 19.99,
        displayPrice: "$19.99/mo",
        billing: "monthly",
        included: ["1,000 Flow credits", "Higher usage", "5TB storage"],
        recommended: true,
      },
      {
        id: "ai-ultra",
        name: "Google AI Ultra",
        monthlyUsd: 99.99,
        displayPrice: "From $99.99/mo",
        billing: "monthly",
        included: ["10,000 or 25,000 Flow credits", "Highest AI access"],
      },
    ],
  },
];
