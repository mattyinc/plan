export type ToolCategory =
  | "script"
  | "avatar"
  | "voice"
  | "editing"
  | "design"
  | "video";

export type PlanOption = {
  id: string;
  name: string;
  monthlyUsd: number;
  annualMonthlyUsd?: number;
  seatMonthlyUsd?: number;
  displayPrice: string;
  billing: string;
  included: string[];
  recommended?: boolean;
  variable?: boolean;
};

export type Tool = {
  id: string;
  name: string;
  category: ToolCategory;
  role: string;
  bestUse: string;
  skipWhen: string;
  riskNote: string;
  recommendation: string;
  sourceUrl: string;
  verifiedOn: string;
  caveat: string;
  plans: PlanOption[];
};

export type WorkflowStep = {
  id: string;
  title: string;
  owner: string;
  tool: string;
  output: string;
  checklist: string[];
};

export type LessonPreset = {
  id: string;
  label: string;
  topic: string;
  spanishTargets: string;
  audience: string;
  culturalAngle: string;
};

export type LessonInputs = {
  topic: string;
  audience: string;
  durationMinutes: number;
  tone: string;
  spanishTargets: string;
  culturalAngle: string;
  callToAction: string;
};

export type CalculatorState = {
  videosPerMonth: number;
  minutesPerVideo: number;
  teamSeats: number;
  useHeyGen: boolean;
  useDescript: boolean;
  useElevenLabs: boolean;
  useCapCut: boolean;
  useCanva: boolean;
  useChatGPT: boolean;
  useGoogleVeo: boolean;
  capCutOverride: number;
  veoSecondsPerVideo: number;
  veoRatePerSecond: number;
};

export type CostLineItem = {
  id: string;
  label: string;
  amount: number;
  note: string;
};

export type CostEstimate = {
  total: number;
  lineItems: CostLineItem[];
  productionMinutes: number;
};
