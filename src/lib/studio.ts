import type {
  CalculatorState,
  CostEstimate,
  CostLineItem,
  LessonInputs,
} from "../types";

const moneyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export const defaultCalculatorState: CalculatorState = {
  videosPerMonth: 12,
  minutesPerVideo: 4,
  teamSeats: 2,
  useHeyGen: true,
  useDescript: false,
  useElevenLabs: false,
  useCapCut: true,
  useCanva: true,
  useChatGPT: true,
  useGoogleVeo: false,
  capCutOverride: 12,
  veoSecondsPerVideo: 8,
  veoRatePerSecond: 0.1,
};

export const defaultLessonInputs: LessonInputs = {
  topic: "Seasons of the year in Spanish",
  audience: "Bengali-speaking beginners learning practical Spanish",
  durationMinutes: 4,
  tone: "warm, encouraging, and clear",
  spanishTargets: "la primavera, el verano, el otono, el invierno",
  culturalAngle:
    "Compare Bengali weather memories with Spanish-speaking countries' seasons.",
  callToAction:
    "Ask learners to comment one sentence about their favorite season in Spanish.",
};

export function formatMoney(value: number): string {
  return moneyFormatter.format(value);
}

export function normalizeAnnualPrice(annualUsd: number): number {
  return roundCurrency(annualUsd / 12);
}

export function calculateVeoCost(
  videosPerMonth: number,
  secondsPerVideo: number,
  ratePerSecond: number,
): number {
  return roundCurrency(videosPerMonth * secondsPerVideo * ratePerSecond);
}

export function calculateCosts(state: CalculatorState): CostEstimate {
  const lineItems: CostLineItem[] = [];
  const productionMinutes = state.videosPerMonth * state.minutesPerVideo;

  if (state.useChatGPT) {
    lineItems.push({
      id: "chatgpt",
      label: "ChatGPT Plus",
      amount: 20,
      note: "Script, examples, prompts, captions, and quiz variations.",
    });
  }

  if (state.useHeyGen) {
    lineItems.push({
      id: "heygen",
      label: "HeyGen Creator",
      amount: 29,
      note: "Avatar presenter videos; upgrade if premium credits become tight.",
    });
  }

  if (state.useElevenLabs) {
    lineItems.push({
      id: "elevenlabs",
      label: "ElevenLabs Creator",
      amount: 22,
      note: "Optional upgraded narration or consented voice clone.",
    });
  }

  if (state.useDescript) {
    lineItems.push({
      id: "descript",
      label: "Descript Creator",
      amount: 35 * Math.max(1, state.teamSeats),
      note: "Text-based edit, studio sound, filler-word cleanup.",
    });
  }

  if (state.useCapCut) {
    lineItems.push({
      id: "capcut",
      label: "CapCut Pro override",
      amount: state.capCutOverride,
      note: "Manual override because official pricing varies by account, region, and device.",
    });
  }

  if (state.useCanva) {
    lineItems.push({
      id: "canva",
      label: "Canva Pro annual equivalent",
      amount: normalizeAnnualPrice(144),
      note: "Thumbnail, worksheets, visual templates, and brand kit.",
    });
  }

  if (state.useGoogleVeo) {
    lineItems.push({
      id: "google-veo",
      label: "Veo generated B-roll",
      amount: calculateVeoCost(
        state.videosPerMonth,
        state.veoSecondsPerVideo,
        state.veoRatePerSecond,
      ),
      note: `${state.veoSecondsPerVideo}s/video at ${formatMoney(
        state.veoRatePerSecond,
      )}/second.`,
    });
  }

  const total = roundCurrency(
    lineItems.reduce((sum, item) => sum + item.amount, 0),
  );

  return {
    total,
    lineItems,
    productionMinutes,
  };
}

export function buildChatGptPrompt(inputs: LessonInputs): string {
  return [
    "You are an expert Spanish teacher and Bangla-speaking education scriptwriter.",
    "",
    `Create a ${inputs.durationMinutes}-minute talking-head lesson script for: ${inputs.topic}.`,
    `Audience: ${inputs.audience}.`,
    `Tone: ${inputs.tone}.`,
    `Spanish targets: ${inputs.spanishTargets}.`,
    `Cultural angle: ${inputs.culturalAngle}.`,
    "",
    "Write the lesson mostly in Bangla, with Spanish words in Spanish and simple pronunciation guidance in Bengali script or plain transliteration.",
    "Structure the output as:",
    "1. Hook in Bangla",
    "2. Learning promise",
    "3. Vocabulary table with Spanish, pronunciation, Bangla meaning, and one simple example",
    "4. Short micro-story that uses every target phrase",
    "5. Repeat-after-me practice section",
    "6. Common mistake warning",
    "7. Social caption and title options",
    `8. Call to action: ${inputs.callToAction}`,
    "",
    "Keep sentences short enough for natural avatar lip sync. Avoid overexplaining grammar. Flag anything that should be reviewed by a native Spanish speaker.",
  ].join("\n");
}

export function buildHeyGenPrompt(inputs: LessonInputs): string {
  return [
    "HeyGen production brief",
    `Lesson: ${inputs.topic}`,
    "Avatar style: friendly teacher, steady eye contact, calm gestures, clean studio background.",
    "Delivery: conversational Bangla with clear pauses before and after each Spanish word.",
    "Captions: burn in Spanish words, pronunciation hints, and Bangla meaning when each target appears.",
    "Quality check: verify consent for avatar likeness and voice before generation.",
  ].join("\n");
}

export function buildElevenLabsPrompt(inputs: LessonInputs): string {
  return [
    "ElevenLabs voice direction",
    `Narration topic: ${inputs.topic}`,
    `Voice tone: ${inputs.tone}, teacher-like, patient, and precise.`,
    "Pronunciation: slow down on Spanish words and leave a small pause after each target phrase.",
    "Consent: use only original or explicitly authorized voices.",
  ].join("\n");
}

export function buildCapCutChecklist(inputs: LessonInputs): string {
  return [
    "CapCut edit checklist",
    `Video: ${inputs.topic}`,
    "1. Remove dead air longer than 0.6 seconds unless it is part of repeat practice.",
    "2. Add large captions for every Spanish target.",
    "3. Use a consistent color swatch for Spanish words, Bangla meaning, and pronunciation.",
    "4. Add one quick B-roll or visual cue per concept.",
    "5. Export vertical 1080x1920 plus a square crop if needed.",
  ].join("\n");
}

export function buildCanvaBrief(inputs: LessonInputs): string {
  return [
    "Canva thumbnail and worksheet brief",
    `Topic: ${inputs.topic}`,
    "Thumbnail hook: one Spanish phrase plus a short Bangla promise.",
    "Worksheet: include vocabulary table, two matching questions, and one speaking prompt.",
    "Design rule: keep text readable on mobile and avoid crowded layouts.",
  ].join("\n");
}

export function buildVeoPrompt(inputs: LessonInputs): string {
  return [
    "Google Veo / Flow B-roll prompt",
    `Create an 8-second educational cutaway for ${inputs.topic}.`,
    `Scene idea: ${inputs.culturalAngle}`,
    "Style: realistic, bright classroom-friendly visual, no text in the image, no logos, no stereotypes.",
    "Use as supporting B-roll only; the main lesson remains a talking-head avatar.",
  ].join("\n");
}

export function buildMarkdownPlan(
  inputs: LessonInputs,
  estimate: CostEstimate,
): string {
  return [
    `# Spanish Lesson Production Plan: ${inputs.topic}`,
    "",
    `Audience: ${inputs.audience}`,
    `Duration: ${inputs.durationMinutes} minutes`,
    `Spanish targets: ${inputs.spanishTargets}`,
    "",
    "## Production Stack",
    "- ChatGPT: script and lesson structure",
    "- HeyGen: talking-head avatar video",
    "- Canva: thumbnail and worksheet visuals",
    "- CapCut: final short-form edit and captions",
    "- ElevenLabs: optional upgraded voice",
    "- Google Veo/Flow: optional short B-roll",
    "",
    "## Monthly Estimate",
    `Total: ${formatMoney(estimate.total)}`,
    ...estimate.lineItems.map(
      (item) => `- ${item.label}: ${formatMoney(item.amount)} - ${item.note}`,
    ),
    "",
    "## ChatGPT Prompt",
    buildChatGptPrompt(inputs),
  ].join("\n");
}

function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}
