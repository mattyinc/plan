import {
  BadgeDollarSign,
  BookOpenCheck,
  CalendarDays,
  Check,
  Clipboard,
  Download,
  ExternalLink,
  FileText,
  Languages,
  Mic2,
  MonitorPlay,
  Palette,
  Play,
  Sparkles,
  Video,
  Wand2,
} from "lucide-react";
import { useMemo, useState } from "react";
import heroImage from "./assets/studio-hero.png";
import { lessonPresets, tools, workflowSteps } from "./data/studioData";
import {
  buildCanvaBrief,
  buildCapCutChecklist,
  buildChatGptPrompt,
  buildElevenLabsPrompt,
  buildHeyGenPrompt,
  buildMarkdownPlan,
  buildVeoPrompt,
  calculateCosts,
  defaultCalculatorState,
  defaultLessonInputs,
  formatMoney,
} from "./lib/studio";
import type { CalculatorState, LessonInputs, ToolCategory } from "./types";

type PromptKey =
  | "chatgpt"
  | "heygen"
  | "elevenlabs"
  | "capcut"
  | "canva"
  | "veo";

const promptLabels: Record<PromptKey, string> = {
  chatgpt: "ChatGPT",
  heygen: "HeyGen",
  elevenlabs: "ElevenLabs",
  capcut: "CapCut",
  canva: "Canva",
  veo: "Veo / Flow",
};

const toolIcons: Record<ToolCategory, typeof FileText> = {
  script: FileText,
  avatar: MonitorPlay,
  voice: Mic2,
  editing: Video,
  design: Palette,
  video: Sparkles,
};

const stackItems = [
  {
    title: "Default Stack",
    tools: "ChatGPT + HeyGen + Canva + CapCut",
    note: "Best balance for a small team creating polished avatar lessons.",
  },
  {
    title: "Voice Upgrade",
    tools: "Add ElevenLabs",
    note: "Use when narration quality matters more than the lowest budget.",
  },
  {
    title: "Human Clip Repair",
    tools: "Add Descript",
    note: "Use mainly for recorded human clips, rough audio, and filler cleanup.",
  },
  {
    title: "B-roll Layer",
    tools: "Add Google Veo / Flow",
    note: "Use for short intros, cultural scenes, and memory hooks.",
  },
];

function App() {
  const [lesson, setLesson] = useState<LessonInputs>(defaultLessonInputs);
  const [calculator, setCalculator] = useState<CalculatorState>(
    defaultCalculatorState,
  );
  const [activePrompt, setActivePrompt] = useState<PromptKey>("chatgpt");
  const [copyStatus, setCopyStatus] = useState("Ready");

  const estimate = useMemo(() => calculateCosts(calculator), [calculator]);

  const prompts = useMemo(
    () => ({
      chatgpt: buildChatGptPrompt(lesson),
      heygen: buildHeyGenPrompt(lesson),
      elevenlabs: buildElevenLabsPrompt(lesson),
      capcut: buildCapCutChecklist(lesson),
      canva: buildCanvaBrief(lesson),
      veo: buildVeoPrompt(lesson),
    }),
    [lesson],
  );

  const markdownPlan = useMemo(
    () => buildMarkdownPlan(lesson, estimate),
    [lesson, estimate],
  );

  function updateLesson<K extends keyof LessonInputs>(
    key: K,
    value: LessonInputs[K],
  ) {
    setLesson((current) => ({ ...current, [key]: value }));
  }

  function updateCalculator<K extends keyof CalculatorState>(
    key: K,
    value: CalculatorState[K],
  ) {
    setCalculator((current) => ({ ...current, [key]: value }));
  }

  function applyPreset(presetId: string) {
    const preset = lessonPresets.find((item) => item.id === presetId);
    if (!preset) {
      return;
    }

    setLesson((current) => ({
      ...current,
      topic: preset.topic,
      spanishTargets: preset.spanishTargets,
      audience: preset.audience,
      culturalAngle: preset.culturalAngle,
    }));
  }

  async function copyText(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied`);
    } catch {
      setCopyStatus("Copy failed");
    }
  }

  function downloadPlan() {
    const blob = new Blob([markdownPlan], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "spanish-lesson-production-plan.md";
    link.click();
    URL.revokeObjectURL(url);
    setCopyStatus("Markdown downloaded");
  }

  return (
    <main>
      <section className="hero">
        <div className="hero__media" aria-hidden="true">
          <img src={heroImage} alt="" />
        </div>
        <div className="hero__content">
          <div className="brand-row">
            <span className="brand-mark">
              <Languages size={18} />
            </span>
            <span>Spanish Lesson Studio</span>
          </div>
          <h1>Plan Bangla-to-Spanish AI lessons with a calm production system.</h1>
          <p>
            Build scripts, avatar briefs, voice directions, edit checklists,
            thumbnails, and cost estimates before opening the production tools.
          </p>
          <div className="hero__actions" aria-label="Primary actions">
            <button
              className="button button--primary"
              onClick={() => void copyText(prompts.chatgpt, "ChatGPT prompt")}
              type="button"
            >
              <Clipboard size={17} />
              Copy Script Prompt
            </button>
            <button className="button button--quiet" onClick={downloadPlan} type="button">
              <Download size={17} />
              Export Plan
            </button>
          </div>
        </div>
        <div className="hero__stats" aria-label="Current estimate">
          <Metric label="Monthly stack" value={formatMoney(estimate.total)} />
          <Metric label="Lesson minutes" value={`${estimate.productionMinutes}`} />
          <Metric label="Videos/month" value={`${calculator.videosPerMonth}`} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="section__heading">
          <span className="eyebrow">
            <BookOpenCheck size={15} />
            Production Board
          </span>
          <h2>First pass stack</h2>
        </div>
        <div className="stack-grid">
          {stackItems.map((item) => (
            <article className="stack-card" key={item.title}>
              <h3>{item.title}</h3>
              <strong>{item.tools}</strong>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dashboard">
        <div className="panel panel--builder">
          <div className="panel__heading">
            <div>
              <span className="eyebrow">
                <Wand2 size={15} />
                Prompt Builder
              </span>
              <h2>Lesson brief</h2>
            </div>
            <span className="status-pill">{copyStatus}</span>
          </div>

          <div className="preset-row" aria-label="Lesson presets">
            {lessonPresets.map((preset) => (
              <button
                className="preset-button"
                key={preset.id}
                onClick={() => applyPreset(preset.id)}
                type="button"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="form-grid">
            <label>
              Topic
              <input
                value={lesson.topic}
                onChange={(event) => updateLesson("topic", event.target.value)}
              />
            </label>
            <label>
              Audience
              <input
                value={lesson.audience}
                onChange={(event) => updateLesson("audience", event.target.value)}
              />
            </label>
            <label>
              Duration
              <input
                min="1"
                max="20"
                type="number"
                value={lesson.durationMinutes}
                onChange={(event) =>
                  updateLesson("durationMinutes", Number(event.target.value))
                }
              />
            </label>
            <label>
              Tone
              <input
                value={lesson.tone}
                onChange={(event) => updateLesson("tone", event.target.value)}
              />
            </label>
            <label className="wide">
              Spanish targets
              <textarea
                value={lesson.spanishTargets}
                onChange={(event) =>
                  updateLesson("spanishTargets", event.target.value)
                }
              />
            </label>
            <label className="wide">
              Cultural angle
              <textarea
                value={lesson.culturalAngle}
                onChange={(event) =>
                  updateLesson("culturalAngle", event.target.value)
                }
              />
            </label>
            <label className="wide">
              Call to action
              <textarea
                value={lesson.callToAction}
                onChange={(event) =>
                  updateLesson("callToAction", event.target.value)
                }
              />
            </label>
          </div>

          <div className="practice-strip">
            <span>Example learner line</span>
            <strong>
              আমার প্রিয় ঋতু es el verano, porque me gusta el sol.
            </strong>
          </div>
        </div>

        <div className="panel panel--estimate">
          <div className="panel__heading">
            <div>
              <span className="eyebrow">
                <BadgeDollarSign size={15} />
                Cost Model
              </span>
              <h2>{formatMoney(estimate.total)}/mo</h2>
            </div>
          </div>

          <div className="slider-stack">
            <RangeControl
              label="Videos per month"
              max={40}
              min={1}
              value={calculator.videosPerMonth}
              onChange={(value) => updateCalculator("videosPerMonth", value)}
            />
            <RangeControl
              label="Minutes per video"
              max={15}
              min={1}
              value={calculator.minutesPerVideo}
              onChange={(value) => updateCalculator("minutesPerVideo", value)}
            />
            <RangeControl
              label="Team seats"
              max={8}
              min={1}
              value={calculator.teamSeats}
              onChange={(value) => updateCalculator("teamSeats", value)}
            />
          </div>

          <div className="toggle-grid">
            <Toggle
              checked={calculator.useChatGPT}
              label="ChatGPT"
              onChange={(value) => updateCalculator("useChatGPT", value)}
            />
            <Toggle
              checked={calculator.useHeyGen}
              label="HeyGen"
              onChange={(value) => updateCalculator("useHeyGen", value)}
            />
            <Toggle
              checked={calculator.useElevenLabs}
              label="ElevenLabs"
              onChange={(value) => updateCalculator("useElevenLabs", value)}
            />
            <Toggle
              checked={calculator.useDescript}
              label="Descript"
              onChange={(value) => updateCalculator("useDescript", value)}
            />
            <Toggle
              checked={calculator.useCapCut}
              label="CapCut"
              onChange={(value) => updateCalculator("useCapCut", value)}
            />
            <Toggle
              checked={calculator.useCanva}
              label="Canva"
              onChange={(value) => updateCalculator("useCanva", value)}
            />
            <Toggle
              checked={calculator.useGoogleVeo}
              label="Veo"
              onChange={(value) => updateCalculator("useGoogleVeo", value)}
            />
          </div>

          <div className="mini-form">
            <label>
              CapCut override
              <input
                min="0"
                type="number"
                value={calculator.capCutOverride}
                onChange={(event) =>
                  updateCalculator("capCutOverride", Number(event.target.value))
                }
              />
            </label>
            <label>
              Veo seconds/video
              <input
                min="0"
                type="number"
                value={calculator.veoSecondsPerVideo}
                onChange={(event) =>
                  updateCalculator("veoSecondsPerVideo", Number(event.target.value))
                }
              />
            </label>
            <label>
              Veo $/second
              <select
                value={calculator.veoRatePerSecond}
                onChange={(event) =>
                  updateCalculator("veoRatePerSecond", Number(event.target.value))
                }
              >
                <option value={0.05}>Lite 720p - $0.05</option>
                <option value={0.08}>Lite 1080p - $0.08</option>
                <option value={0.1}>Fast 720p - $0.10</option>
                <option value={0.12}>Fast 1080p - $0.12</option>
                <option value={0.4}>Standard - $0.40</option>
                <option value={0.6}>Standard 4K - $0.60</option>
              </select>
            </label>
          </div>

          <div className="line-items">
            {estimate.lineItems.map((item) => (
              <div className="line-item" key={item.id}>
                <span>
                  <strong>{item.label}</strong>
                  <small>{item.note}</small>
                </span>
                <b>{formatMoney(item.amount)}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__heading">
          <span className="eyebrow">
            <CalendarDays size={15} />
            Workflow
          </span>
          <h2>Eight-step production path</h2>
        </div>
        <div className="timeline">
          {workflowSteps.map((step, index) => (
            <article className="timeline-card" key={step.id}>
              <span className="timeline-card__index">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.output}</p>
              <div className="timeline-card__meta">
                <span>{step.tool}</span>
                <span>{step.owner}</span>
              </div>
              <ul>
                {step.checklist.map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section prompt-section">
        <div className="section__heading">
          <span className="eyebrow">
            <Clipboard size={15} />
            Copy-ready Outputs
          </span>
          <h2>Production prompts</h2>
        </div>
        <div className="prompt-layout">
          <div className="prompt-tabs" aria-label="Prompt outputs">
            {(Object.keys(promptLabels) as PromptKey[]).map((key) => (
              <button
                className={activePrompt === key ? "active" : ""}
                key={key}
                onClick={() => setActivePrompt(key)}
                type="button"
              >
                {promptLabels[key]}
              </button>
            ))}
          </div>
          <div className="prompt-output">
            <div className="prompt-output__bar">
              <strong>{promptLabels[activePrompt]}</strong>
              <button
                className="icon-button"
                onClick={() =>
                  void copyText(prompts[activePrompt], promptLabels[activePrompt])
                }
                title={`Copy ${promptLabels[activePrompt]}`}
                type="button"
              >
                <Clipboard size={17} />
              </button>
            </div>
            <pre>{prompts[activePrompt]}</pre>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__heading">
          <span className="eyebrow">
            <Play size={15} />
            Tool Matrix
          </span>
          <h2>Choose the right service for the step</h2>
        </div>
        <div className="tool-grid">
          {tools.map((tool) => {
            const Icon = toolIcons[tool.category];
            const recommendedPlan = tool.plans.find((plan) => plan.recommended);
            return (
              <article className="tool-card" key={tool.id}>
                <div className="tool-card__header">
                  <span className="tool-icon">
                    <Icon size={19} />
                  </span>
                  <div>
                    <h3>{tool.name}</h3>
                    <p>{tool.role}</p>
                  </div>
                </div>
                <dl>
                  <div>
                    <dt>Best use</dt>
                    <dd>{tool.bestUse}</dd>
                  </div>
                  <div>
                    <dt>Skip when</dt>
                    <dd>{tool.skipWhen}</dd>
                  </div>
                  <div>
                    <dt>Risk note</dt>
                    <dd>{tool.riskNote}</dd>
                  </div>
                </dl>
                <div className="plan-strip">
                  <span>{recommendedPlan?.name ?? tool.plans[0].name}</span>
                  <strong>{recommendedPlan?.displayPrice ?? tool.plans[0].displayPrice}</strong>
                </div>
                <p className="caveat">{tool.caveat}</p>
                <a href={tool.sourceUrl} rel="noreferrer" target="_blank">
                  Pricing source
                  <ExternalLink size={14} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section safety-band">
        <div>
          <span className="eyebrow">
            <Check size={15} />
            Publishing Notes
          </span>
          <h2>Consent, captions, and review stay mandatory.</h2>
        </div>
        <p>
          Use consented avatar and voice likenesses, disclose AI-generated media
          when public, review Spanish accuracy before posting, use licensed
          assets, and caption every lesson for accessibility.
        </p>
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function RangeControl({
  label,
  max,
  min,
  onChange,
  value,
}: {
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  value: number;
}) {
  return (
    <label className="range-control">
      <span>
        {label}
        <strong>{value}</strong>
      </span>
      <input
        max={max}
        min={min}
        type="range"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

function Toggle({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="toggle">
      <input
        checked={checked}
        type="checkbox"
        onChange={(event) => onChange(event.target.checked)}
      />
      <span aria-hidden="true" />
      {label}
    </label>
  );
}

export default App;
