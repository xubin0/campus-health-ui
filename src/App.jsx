import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  FileText,
  HeartPulse,
  Hospital,
  Lock,
  MessageCircle,
  Pill,
  Stethoscope,
  UserRound,
} from "lucide-react";

/* Simple local components, so you do NOT need shadcn/ui */
function Card({ className = "", children }) {
  return <div className={`bg-white border ${className}`}>{children}</div>;
}

function CardContent({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

function Button({ className = "", children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium text-white transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

const symptoms = [
  "Fever",
  "Cough / sore throat",
  "Headache",
  "Stomach pain",
  "Skin rash",
  "Dizziness",
  "Anxiety / stress",
  "Minor injury",
];

const departments = {
  selfcare: {
    name: "Stay home and rest (Self-care)",
    reason:
      "Your current inputs suggest home rest and self-care is reasonable. Seek help if symptoms worsen.",
    location: {
      name: "Home / Dormitory",
      address: "No in-person visit required at this stage.",
    },
    isClinic: false,
    slots: [],
  },
  respiratory: {
    name: "General / Respiratory Clinic",
    reason:
      "Your symptoms may relate to fever, cough, sore throat, or breathing discomfort.",
    location: {
      name: "Tsinghua University Hospital",
      address: "Tsinghua University, Haidian District, Beijing (on-campus)",
    },
    isClinic: true,
    slots: ["10:30", "11:10", "14:40"],
  },
  general: {
    name: "General Consultation",
    reason: "Your symptoms appear suitable for initial campus clinic assessment.",
    location: {
      name: "Tsinghua University Hospital",
      address: "Tsinghua University, Haidian District, Beijing (on-campus)",
    },
    isClinic: true,
    slots: ["09:50", "13:20", "15:30"],
  },
  mental: {
    name: "Mental Health Support",
    reason: "Your input suggests stress or anxiety support may be helpful.",
    location: {
      name: "Tsinghua University Hospital",
      address: "Tsinghua University, Haidian District, Beijing (on-campus)",
    },
    isClinic: true,
    slots: ["11:30", "16:00"],
  },
  hospital: {
    name: "External Hospital Referral Suggested",
    reason:
      "Some symptoms may require hospital-level assessment or urgent care.",
    location: {
      name: "Peking University Third Hospital",
      address:
        "Main Campus Address: No. 49, Huayuan North Road, Haidian District, Beijing",
    },
    isClinic: false,
    slots: ["Go to hospital / emergency service"],
  },
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function StepPill({ number, label, active, done, large = false }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          "flex items-center justify-center rounded-full font-semibold",
          large ? "h-10 w-10 text-base" : "h-8 w-8 text-sm",
          done
            ? "bg-emerald-100 text-emerald-700"
            : active
            ? "bg-blue-600 text-white"
            : "bg-slate-100 text-slate-500"
        )}
      >
        {done ? <CheckCircle2 className="h-4 w-4" /> : number}
      </div>
      <span
        className={cn(
          large ? "text-base font-semibold" : "hidden text-sm font-medium md:inline",
          active ? "text-slate-900" : "text-slate-500"
        )}
      >
        {label}
      </span>
    </div>
  );
}

function Header({ showPostVisitButton, onPostVisit }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 p-8 text-white shadow-lg">
      <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-white/10" />
      <div className="absolute bottom-0 right-20 h-24 w-24 rounded-full bg-white/10" />

      <div className="relative z-10 grid gap-6 md:grid-cols-[1.4fr_.8fr] md:items-center">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">
            <HeartPulse className="h-4 w-4" />
            Campus Health Assistant Prototype
          </div>

          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
            AI-assisted campus clinic triage and appointment guidance
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-blue-50 md:text-base">
            A service prototype that helps students decide whether to self-care,
            visit the campus clinic, or seek hospital care, while improving
            pre-consultation information flow for clinic staff.
          </p>
        </div>

        {showPostVisitButton ? (
          <Card className="border-0 bg-white/15 text-white shadow-none backdrop-blur rounded-3xl">
            <CardContent className="p-5">
              <div className="mb-3 flex items-center gap-2 font-semibold">
                <Pill className="h-5 w-5" />
                Post-visit support
              </div>
              <p className="text-sm leading-6 text-blue-50">
                View sample post-visit support history (10 visits) from Aug 2025
                to Apr 2026.
              </p>
              <Button
                type="button"
                onClick={onPostVisit}
                className="mt-4 w-full rounded-2xl bg-white/20 py-3 text-sm hover:bg-white/25"
              >
                Open post-visit supports
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}

function PostVisitPage({ onBack }) {
  const visits = [
    {
      id: "2025-08-18",
      date: "2025 Aug 18",
      location: "Tsinghua University Hospital (on-campus)",
      issue: "Fever + sore throat",
      diagnosis: "Acute upper respiratory infection (suspected)",
      supports: [
        "Medicine reminder: antipyretic as directed (if prescribed)",
        "Hydration reminders and rest plan",
        "Return/seek care if fever persists > 3 days or breathing worsens",
      ],
    },
    {
      id: "2025-09-06",
      date: "2025 Sep 06",
      location: "Tsinghua University Hospital (on-campus)",
      issue: "Stress + poor sleep",
      diagnosis: "Acute stress reaction / sleep disruption", 
      supports: [
        "Sleep routine checklist and short breathing practice",
        "Follow-up: mental health support slot suggestion",
        "Safety check-in note (sample): contact support if feeling unsafe",
      ],
    },
    {
      id: "2025-10-02",
      date: "2025 Oct 02",
      location: "Tsinghua University Hospital (on-campus)",
      issue: "Stomach pain after meals",
      diagnosis: "Gastritis / indigestion (suspected)",
      supports: [
        "Diet reminders: light meals, avoid spicy/greasy temporarily",
        "Medicine reminder: acid reducer as directed (if prescribed)",
        "Follow-up: return if pain localizes or worsens",
      ],
    },
    {
      id: "2025-10-27",
      date: "2025 Oct 27",
      location: "Tsinghua University Hospital (on-campus)",
      issue: "Skin rash on arms",
      diagnosis: "Contact dermatitis (suspected)",
      supports: [
        "Skin care reminders: avoid new products; keep area clean",
        "Medicine reminder: topical cream as directed (if prescribed)",
        "Return if rash spreads quickly or fever appears",
      ],
    },
    {
      id: "2025-11-14",
      date: "2025 Nov 14",
      location: "Tsinghua University Hospital (on-campus)",
      issue: "Cough + sore throat",
      diagnosis: "Viral pharyngitis (suspected)",
      supports: [
        "Hydration + warm fluid reminders",
        "Medicine reminder: lozenges/cough syrup as directed (if prescribed)",
        "Follow-up if shortness of breath develops",
      ],
    },
    {
      id: "2025-12-03",
      date: "2025 Dec 03",
      location: "Tsinghua University Hospital (on-campus)",
      issue: "Headache after long screen time",
      diagnosis: "Tension-type headache (suspected)",
      supports: [
        "Break reminders: 20–20–20 rule for screens",
        "Hydration + rest reminders",
        "Return if sudden severe headache or neuro symptoms",
      ],
    },
    {
      id: "2026-01-11",
      date: "2026 Jan 11",
      location: "Tsinghua University Hospital (on-campus)",
      issue: "Minor ankle twist",
      diagnosis: "Mild ankle sprain (suspected)",
      supports: [
        "Rehab checklist: rest + gradual return to activity",
        "Cold compress reminders for first 24 hours (sample)",
        "Follow-up if swelling/pain worsens or walking becomes difficult",
      ],
    },
    {
      id: "2026-02-08",
      date: "2026 Feb 08",
      location: "Tsinghua University Hospital (on-campus)",
      issue: "Dizziness when standing",
      diagnosis: "Postural dizziness / dehydration (suspected)",
      supports: [
        "Hydration reminders and stand-up-slowly prompt",
        "Return if fainting occurs or chest pain/palpitations appear",
        "Optional follow-up: basic vitals re-check",
      ],
    },
    {
      id: "2026-03-19",
      date: "2026 Mar 19",
      location: "Tsinghua University Hospital (on-campus)",
      issue: "Fever + fatigue",
      diagnosis: "Influenza-like illness (suspected)",
      supports: [
        "Rest/hydration reminders and symptom monitoring",
        "Medicine reminder: antipyretic as directed (if prescribed)",
        "Follow-up if fever persists or breathing worsens",
      ],
    },
    {
      id: "2026-04-07",
      date: "2026 Apr 07",
      location: "Peking University Third Hospital (external)",
      issue: "Severe abdominal pain episode",
      diagnosis: "Hospital assessment completed (sample record)",
      supports: [
        "Post-discharge checklist: watch for recurrence/red flags",
        "Follow-up booking prompt (department per discharge note)",
        "Document storage reminder: keep test results available",
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Post-visit supports (sample)
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Click a visit to expand its post-visit support items.
              </p>
            </div>
            <Pill className="h-6 w-6 text-blue-600" />
          </div>

          <div className="space-y-3">
            {visits.map((v) => (
              <details
                key={v.id}
                className="group rounded-3xl border border-slate-200 bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900">
                      {v.date} or {v.issue}
                    </div>
                    <div className="mt-1 text-sm text-slate-600">
                      {v.diagnosis}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      {v.location}
                    </div>
                  </div>
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-open:rotate-90" />
                </summary>

                <div className="mt-4 space-y-2">
                  {v.supports.map((s) => (
                    <div
                      key={s}
                      className="rounded-2xl bg-slate-50 p-3 text-sm leading-6 text-slate-700"
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>

          <Button
            type="button"
            onClick={onBack}
            className="mt-6 w-full rounded-2xl bg-blue-600 py-4 text-sm hover:bg-blue-700"
          >
            <ChevronRight className="mr-2 h-4 w-4 rotate-180" /> Back
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function SymptomSelector({ selected, setSelected }) {
  const toggle = (item) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              1. Symptom pre-check
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Select symptoms before visiting the clinic.
            </p>
          </div>
          <ClipboardList className="h-6 w-6 text-blue-600" />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {symptoms.map((item) => (
            <button
              key={item}
              onClick={() => toggle(item)}
              className={cn(
                "rounded-2xl border p-4 text-left text-sm font-medium transition",
                selected.includes(item)
                  ? "border-blue-500 bg-blue-50 text-blue-800 shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function DetailsForm({ selected, details, computedSeverity, severityQuestions, setDetails }) {
  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              2. Basic information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              This reduces repeated symptom explanation later.
            </p>
          </div>
          <UserRound className="h-6 w-6 text-blue-600" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 text-sm font-medium text-slate-700 md:col-span-2">
            Duration
            <div className="grid grid-cols-2 gap-2 rounded-3xl border border-slate-200 bg-white p-3 md:grid-cols-4">
              {[
                "Less than 1 day",
                "1–3 days",
                "More than 3 days",
                "More than 1 week",
              ].map((option) => {
                const isActive = details.duration === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setDetails({ ...details, duration: option })}
                    className={cn(
                      "w-full rounded-2xl border px-3 py-4 text-center text-xs font-medium leading-tight transition md:text-sm",
                      isActive
                        ? "border-blue-500 bg-blue-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-blue-50"
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 text-sm font-medium text-slate-700 md:col-span-2">
            Severity (based on selected symptoms)
            <div className="grid gap-3 rounded-3xl border border-slate-200 bg-white p-4">
              {selected.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                  Select symptoms first to see the severity questions.
                </div>
              ) : (
                severityQuestions.map((q) => (
                  <SeverityQuestion
                    key={q.id}
                    label={q.label}
                    value={details.severityAnswers[q.id]}
                    onChange={(value) =>
                      setDetails({
                        ...details,
                        severityAnswers: {
                          ...details.severityAnswers,
                          [q.id]: value,
                        },
                      })
                    }
                  />
                ))
              )}

              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="text-xs font-semibold text-slate-500">
                  Calculated severity
                </div>
                <div className="mt-1 text-base font-semibold text-slate-900">
                  {computedSeverity || "—"}
                </div>
              </div>
            </div>
          </div>

          <label className="space-y-2 text-sm font-medium text-slate-700 md:col-span-2">
            Additional notes
            <textarea
              value={details.notes}
              onChange={(e) =>
                setDetails({ ...details, notes: e.target.value })
              }
              placeholder="Example: I have a fever and sore throat since yesterday."
              className="min-h-28 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-500"
            />
          </label>
        </div>
      </CardContent>
    </Card>
  );
}

function SeverityQuestion({ label, value, onChange }) {
  return (
    <div className="grid gap-2">
      <div className="text-sm font-medium text-slate-700">{label}</div>
      <div className="flex flex-wrap gap-2">
        {["No", "Yes"].map((option) => {
          const isActive = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={cn(
                "rounded-2xl border px-4 py-2 text-sm font-medium transition",
                isActive
                  ? "border-blue-500 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-blue-50"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function getSeverityQuestionsForSymptoms(selected) {
  const base = [
    {
      id: "base_redflag",
      label:
        "Any emergency signs (trouble breathing, chest pain, fainting, uncontrolled bleeding)?",
      criticalIfYes: true,
      weight: 3,
    },
    {
      id: "base_worsening",
      label: "Are your symptoms rapidly getting worse or not improving after self-care?",
      weight: 2,
    },
    {
      id: "base_dailyimpact",
      label: "Is it significantly affecting daily activities (sleep, attending class, eating)?",
      weight: 1,
    },
  ];

  const bySymptom = {
    Fever: [
      {
        id: "fever_persistent",
        label: "Has the fever lasted more than 3 days?",
        weight: 2,
      },
      {
        id: "fever_dehydration",
        label: "Are you unable to keep fluids down or showing signs of dehydration?",
        weight: 3,
      },
    ],
    "Cough / sore throat": [
      {
        id: "resp_breathing",
        label: "Is there shortness of breath or wheezing?",
        weight: 3,
      },
      {
        id: "resp_swallow",
        label: "Is swallowing severely painful or difficult?",
        weight: 2,
      },
    ],
    Headache: [
      {
        id: "headache_sudden",
        label: "Was the headache sudden and unusually severe?",
        weight: 3,
      },
      {
        id: "headache_neuro",
        label: "Any neurological signs (confusion, weakness, vision changes)?",
        criticalIfYes: true,
        weight: 3,
      },
    ],
    "Stomach pain": [
      {
        id: "stomach_localized",
        label: "Is the pain severe and localized (e.g., right lower abdomen)?",
        weight: 3,
      },
      {
        id: "stomach_blood",
        label: "Any blood in vomit or stool?",
        criticalIfYes: true,
        weight: 3,
      },
    ],
    "Skin rash": [
      {
        id: "rash_spreading",
        label: "Is the rash spreading quickly or accompanied by fever?",
        weight: 2,
      },
      {
        id: "rash_swelling",
        label: "Any facial/lip swelling or difficulty breathing with rash?",
        criticalIfYes: true,
        weight: 3,
      },
    ],
    Dizziness: [
      {
        id: "dizzy_faint",
        label: "Have you fainted or nearly fainted?",
        weight: 3,
      },
      {
        id: "dizzy_chest",
        label: "Any chest pain or palpitations with dizziness?",
        criticalIfYes: true,
        weight: 3,
      },
    ],
    "Anxiety / stress": [
      {
        id: "mental_sleep",
        label: "Has stress/anxiety significantly disrupted sleep for several nights?",
        weight: 1,
      },
      {
        id: "mental_safety",
        label: "Are you feeling unsafe or at risk of harming yourself?",
        criticalIfYes: true,
        weight: 3,
      },
    ],
    "Minor injury": [
      {
        id: "injury_bleeding",
        label: "Is bleeding hard to stop or is there a deep wound?",
        criticalIfYes: true,
        weight: 3,
      },
      {
        id: "injury_mobility",
        label: "Is there severe pain, deformity, or inability to use the limb?",
        weight: 2,
      },
    ],
  };

  const symptomQuestions = selected.flatMap((s) => bySymptom[s] || []);

  // If multiple symptoms, add one extra cross-symptom check.
  const multi =
    selected.length >= 2
      ? [
          {
            id: "multi_system",
            label: "Do multiple symptoms together feel significantly worse than usual for you?",
            weight: 2,
          },
        ]
      : [];

  const merged = [...base, ...multi, ...symptomQuestions];
  const seen = new Set();
  return merged.filter((q) => (seen.has(q.id) ? false : (seen.add(q.id), true)));
}

function computeSeverityLevel(severityAnswers, severityQuestions) {
  const answers = severityAnswers || {};
  const questions = severityQuestions || [];

  if (questions.length === 0) return "";
  const allAnswered = questions.every(
    (q) => answers[q.id] === "Yes" || answers[q.id] === "No"
  );
  if (!allAnswered) return "";

  for (const q of questions) {
    if (q.criticalIfYes && answers[q.id] === "Yes") return "Critical";
  }

  const score = questions.reduce((sum, q) => {
    if (answers[q.id] === "Yes") return sum + (q.weight || 0);
    return sum;
  }, 0);

  if (score >= 6) return "High";
  if (score >= 2) return "Medium";
  return "Low";
}

function getSelfCareAdvice(selected) {
  const adviceBySymptom = {
    Fever: [
      "Rest and drink fluids regularly.",
      "Monitor temperature; seek help if fever persists or worsens.",
    ],
    "Cough / sore throat": [
      "Warm fluids and throat lozenges can help soothe irritation.",
      "Avoid smoking/vaping and stay hydrated.",
    ],
    Headache: [
      "Hydrate and rest in a quiet, dim environment.",
      "Avoid prolonged screen time if it worsens symptoms.",
    ],
    "Stomach pain": [
      "Eat light meals; avoid spicy/greasy foods temporarily.",
      "Hydrate; if pain becomes severe or localized, consider clinic/hospital evaluation.",
    ],
    "Skin rash": [
      "Avoid new skincare products that could irritate the skin.",
      "Keep the area clean and avoid scratching.",
    ],
    Dizziness: [
      "Sit or lie down if dizzy; stand up slowly.",
      "Hydrate and avoid strenuous activity until improved.",
    ],
    "Anxiety / stress": [
      "Try paced breathing and take short breaks from stress triggers.",
      "If anxiety is persistent or overwhelming, consider campus mental health support.",
    ],
    "Minor injury": [
      "Clean the wound and apply a sterile dressing if needed.",
      "Use cold compress for swelling during the first 24 hours.",
    ],
  };

  const general = [
    "If symptoms worsen, do not wait—seek medical help.",
    "This is guidance only and not a diagnosis.",
  ];

  const symptomAdvice = selected.flatMap((s) => adviceBySymptom[s] || []);
  const seen = new Set();
  const unique = [...symptomAdvice, ...general].filter((t) =>
    seen.has(t) ? false : (seen.add(t), true)
  );

  return unique;
}

function analyze(selected, details) {
  const severity = details.severity;
  const hasMental = selected.includes("Anxiety / stress");
  const hasResp =
    selected.includes("Fever") || selected.includes("Cough / sore throat");
  const longDuration =
    details.duration === "More than 3 days" ||
    details.duration === "More than 1 week";

  // Dept recommendation is symptom-driven, but external hospital is reserved for Critical.
  let dept = departments.general;
  if (severity === "Low") {
    dept = departments.selfcare;
  } else if (severity === "Critical") {
    dept = departments.hospital;
  } else if (hasMental && selected.length <= 2) {
    dept = departments.mental;
  } else if (hasResp || longDuration) {
    dept = departments.respiratory;
  }

  // Urgency level aligns directly with calculated severity.
  const severityToUrgency = {
    Low: {
      level: "Low urgency",
      tone: "emerald",
      icon: Activity,
      action: "Rest at home and self-care; visit clinic if symptoms continue",
      wait: "Self-care first; monitor for changes",
      confidence: 72,
    },
    Medium: {
      level: "Moderate urgency",
      tone: "amber",
      icon: Stethoscope,
      action: "Consider clinic assessment, or self-care if stable",
      wait: "If visiting clinic: estimated waiting time 15–40 minutes",
      confidence: 76,
    },
    High: {
      level: "High urgency",
      tone: "red",
      icon: AlertTriangle,
      action: "Seek clinician assessment as soon as possible",
      wait: "Prioritised attention recommended",
      confidence: 82,
    },
    Critical: {
      level: "Critical urgency",
      tone: "red",
      icon: AlertTriangle,
      action: "Seek emergency / external hospital care immediately",
      wait: "Immediate attention recommended",
      confidence: 86,
    },
  };

  const fallback = severityToUrgency.Medium;
  const urgency = severityToUrgency[severity] || fallback;

  return {
    ...urgency,
    dept,
  };
}

function ResultPanel({ result }) {
  const Icon = result.icon;

  const toneMap = {
    red: "border-red-200 bg-red-50 text-red-800",
    amber: "border-amber-200 bg-amber-50 text-amber-800",
    violet: "border-violet-200 bg-violet-50 text-violet-800",
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-800",
  };

  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              3. AI-assisted triage result
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Guidance is generated from your pre-check information.
            </p>
          </div>
          <HeartPulse className="h-6 w-6 text-blue-600" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={result.level}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className={cn("rounded-3xl border p-5", toneMap[result.tone])}>
              <div className="flex items-center gap-3">
                <Icon className="h-7 w-7" />
                <div>
                  <div className="text-sm font-medium opacity-80">
                    Suggested urgency
                  </div>
                  <div className="text-xl font-bold">{result.level}</div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6">{result.action}</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-5">
                <div className="mb-2 flex items-center gap-2 font-semibold text-slate-900">
                  <Hospital className="h-5 w-5 text-blue-600" />
                  Recommended service
                </div>
                <p className="text-sm font-medium text-slate-800">
                  {result.dept.name}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {result.dept.reason}
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-5">
                <div className="mb-2 flex items-center gap-2 font-semibold text-slate-900">
                  <Clock className="h-5 w-5 text-blue-600" />
                  Queue transparency
                </div>
                <p className="text-sm font-medium text-slate-800">
                  {result.wait}
                </p>
                <div className="mt-3 h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-blue-600"
                    style={{ width: `${result.confidence}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Guidance confidence: {result.confidence}%
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}

function NextStepPanel({ selected, details, recommendedDept, onConfirm }) {
  const [choice, setChoice] = useState("");
  const [slot, setSlot] = useState("");

  const clinicDept = useMemo(() => {
    // Reuse recommended department only if it is an in-person clinic service.
    if (recommendedDept?.isClinic) return recommendedDept;
    return departments.general;
  }, [recommendedDept]);

  const hospitalDept = departments.hospital;

  const activeDept =
    choice === "clinic" ? clinicDept : choice === "hospital" ? hospitalDept : null;

  React.useEffect(() => {
    setSlot("");
  }, [choice, activeDept?.name]);

  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              4. Next Step
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose what to do next based on your inputs.
            </p>
          </div>
          <CalendarClock className="h-6 w-6 text-blue-600" />
        </div>

        <div className="rounded-3xl bg-slate-50 p-5">
          <div className="text-sm text-slate-500">Choose a path</div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <button
              type="button"
              onClick={() => setChoice("home")}
              className={cn(
                "rounded-3xl border bg-white p-5 text-left transition",
                choice === "home"
                  ? "border-blue-500 shadow-sm"
                  : "border-slate-200 hover:border-blue-300"
              )}
            >
              <div className="font-semibold text-slate-900">Rest at home</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                View self-care advice based on selected symptoms.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setChoice("clinic")}
              className={cn(
                "rounded-3xl border bg-white p-5 text-left transition",
                choice === "clinic"
                  ? "border-blue-500 shadow-sm"
                  : "border-slate-200 hover:border-blue-300"
              )}
            >
              <div className="font-semibold text-slate-900">Go to clinic</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Book a slot for: {clinicDept.name}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setChoice("hospital")}
              className={cn(
                "rounded-3xl border bg-white p-5 text-left transition",
                choice === "hospital"
                  ? "border-blue-500 shadow-sm"
                  : "border-slate-200 hover:border-blue-300"
              )}
            >
              <div className="font-semibold text-slate-900">Hospital referral</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                For urgent concerns or hospital-level assessment.
              </p>
            </button>
          </div>

          {choice === "home" ? (
            <Button
              className="mt-5 w-full rounded-2xl bg-blue-600 py-6 text-base hover:bg-blue-700"
              onClick={() => onConfirm?.({ type: "advice" })}
              type="button"
            >
              View advice <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          ) : choice === "clinic" || choice === "hospital" ? (
            <>
              <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-5">
                <div className="text-sm font-semibold text-slate-900">
                  Selected route
                </div>
                <div className="mt-1 text-sm text-slate-700">
                  {activeDept?.name}
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-3">
                  {(activeDept?.slots || []).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSlot(s)}
                      className={cn(
                        "rounded-2xl border px-3 py-2 text-sm font-medium transition",
                        slot === s
                          ? "border-blue-500 bg-blue-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-blue-50"
                      )}
                      type="button"
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <Button
                  className={cn(
                    "mt-4 w-full rounded-2xl py-3 text-sm",
                    slot
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-slate-300 text-white cursor-not-allowed"
                  )}
                  onClick={() =>
                    slot &&
                    onConfirm?.({
                      type: "route",
                      slot,
                      route: activeDept,
                    })
                  }
                  type="button"
                  disabled={!slot}
                >
                  Confirm selection <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

function ConfirmationPage({
  selected,
  details,
  confirmedSlot,
  confirmationType,
  confirmedRoute,
}) {
  const result = useMemo(() => analyze(selected, details), [selected, details]);
  const advice = useMemo(() => getSelfCareAdvice(selected), [selected]);
  const route = confirmedRoute || result.dept;
  return (
    <div className="grid gap-6">
      <Card className="rounded-3xl border-slate-200 shadow-sm">
        <CardContent className="p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                {confirmationType === "advice"
                  ? "Self-care plan (sample next page)"
                  : "Route confirmed"}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                This is a sample information page shown after confirmation.
              </p>
            </div>
            <CheckCircle2 className="h-6 w-6 text-emerald-600" />
          </div>

          {confirmationType === "advice" ? (
            <>
              <div className="rounded-3xl border border-slate-200 bg-white p-5">
                <div className="mb-2 flex items-center gap-2 font-semibold text-slate-900">
                  <HeartPulse className="h-5 w-5 text-blue-600" />
                  Stay home and rest
                </div>
                <p className="text-sm leading-6 text-slate-600">
                  Advice is tailored to the symptoms you selected.
                </p>
                <div className="mt-4 space-y-2">
                  {advice.map((t) => (
                    <div
                      key={t}
                      className="rounded-2xl bg-slate-50 p-3 text-sm leading-6 text-slate-700"
                    >
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-5">
                <div className="mb-2 flex items-center gap-2 font-semibold text-slate-900">
                  <ClipboardList className="h-5 w-5 text-blue-600" />
                  Your inputs
                </div>
                <div className="space-y-2 text-sm text-slate-700">
                  <div>
                    <span className="font-semibold text-slate-900">Symptoms:</span>{" "}
                    {selected.length ? selected.join(", ") : "Not selected"}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Duration:</span>{" "}
                    {details.duration}
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Severity:</span>{" "}
                    {details.severity}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-white p-5">
                  <div className="mb-2 flex items-center gap-2 font-semibold text-slate-900">
                    <Hospital className="h-5 w-5 text-blue-600" />
                    Selected route
                  </div>
                  <p className="text-sm font-medium text-slate-800">
                    {route.name}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Time / slot: {confirmedSlot || "Not selected"}
                  </p>
                  <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
                    <div className="text-xs font-semibold text-slate-500">
                      Where to go
                    </div>
                    <div className="mt-1 font-semibold text-slate-900">
                      {route.location?.name || "Location not set"}
                    </div>
                    <div className="mt-1 text-slate-600">
                      {route.location?.address || ""}
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5">
                  <div className="mb-2 flex items-center gap-2 font-semibold text-slate-900">
                    <ClipboardList className="h-5 w-5 text-blue-600" />
                    Submitted info
                  </div>
                  <div className="space-y-2 text-sm text-slate-700">
                    <div>
                      <span className="font-semibold text-slate-900">Symptoms:</span>{" "}
                      {selected.length ? selected.join(", ") : "Not selected"}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Duration:</span>{" "}
                      {details.duration}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Severity:</span>{" "}
                      {details.severity}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-5">
                <div className="mb-2 flex items-center gap-2 font-semibold text-slate-900">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Notes
                </div>
                <p className="rounded-2xl bg-slate-50 p-3 text-sm leading-6 text-slate-600">
                  {details.notes || "No additional notes provided."}
                </p>
              </div>

              {confirmationType === "route" ? (
                <DoctorSummary selected={selected} details={details} />
              ) : null}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function DoctorSummary({ selected, details }) {
  const result = useMemo(() => analyze(selected, details), [selected, details]);

  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Doctor-facing pre-consultation summary
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              This reduces repeated explanation and supports consultation
              efficiency.
            </p>
          </div>
          <FileText className="h-6 w-6 text-blue-600" />
        </div>

        <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-5 text-sm">
          <div className="grid gap-2 md:grid-cols-2">
            <div>
              <span className="font-semibold text-slate-900">Symptoms:</span>{" "}
              <span className="text-slate-600">
                {selected.length ? selected.join(", ") : "Not selected"}
              </span>
            </div>

            <div>
              <span className="font-semibold text-slate-900">Duration:</span>{" "}
              <span className="text-slate-600">{details.duration}</span>
            </div>

            <div>
              <span className="font-semibold text-slate-900">Severity:</span>{" "}
              <span className="text-slate-600">{details.severity}</span>
            </div>

            <div>
              <span className="font-semibold text-slate-900">
                Suggested route:
              </span>{" "}
              <span className="text-slate-600">{result.dept.name}</span>
            </div>
          </div>

          <div>
            <span className="font-semibold text-slate-900">Student notes:</span>
            <p className="mt-1 rounded-2xl bg-slate-50 p-3 text-slate-600">
              {details.notes || "No additional notes provided."}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function BlueprintStrip() {
  const steps = [
    ["Symptom pre-check", "Collect symptoms before visit"],
    ["AI triage", "Suggest urgency and care path"],
    ["Appointment matching", "Recommend department and slot"],
    ["Doctor summary", "Send structured symptoms"],
    ["Follow-up", "Medication and reminder support"],
  ];

  return (
    <Card className="rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Improved service blueprint
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              A simplified journey based on your service design analysis.
            </p>
          </div>
          <Activity className="h-6 w-6 text-blue-600" />
        </div>

        <div className="grid gap-3 md:grid-cols-5">
          {steps.map(([title, desc], idx) => (
            <div
              key={title}
              className="relative rounded-3xl border border-slate-200 bg-white p-4"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-2xl bg-blue-50 font-bold text-blue-700">
                {idx + 1}
              </div>
              <div className="font-semibold text-slate-900">{title}</div>
              <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function App() {
  const [selected, setSelected] = useState([]);

  const [details, setDetails] = useState({
    duration: "",
    notes: "",
    severityAnswers: {},
  });

  const severityQuestions = useMemo(
    () => getSeverityQuestionsForSymptoms(selected),
    [selected]
  );

  React.useEffect(() => {
    // Keep answers only for currently relevant questions, but do not auto-fill defaults.
    setDetails((prev) => {
      const allowed = new Set(severityQuestions.map((q) => q.id));
      const nextAnswers = { ...(prev.severityAnswers || {}) };
      for (const key of Object.keys(nextAnswers)) {
        if (!allowed.has(key)) delete nextAnswers[key];
      }
      if (JSON.stringify(nextAnswers) === JSON.stringify(prev.severityAnswers))
        return prev;
      return { ...prev, severityAnswers: nextAnswers };
    });
  }, [severityQuestions]);

  const computedSeverity = useMemo(
    () => computeSeverityLevel(details.severityAnswers, severityQuestions),
    [details.severityAnswers, severityQuestions]
  );

  const detailsForAnalysis = useMemo(
    () => ({ ...details, severity: computedSeverity }),
    [details, computedSeverity]
  );

  const isReadyToSubmit = useMemo(() => {
    if (selected.length === 0) return false;
    if (!details.duration) return false;
    if (!computedSeverity) return false;
    return true;
  }, [selected.length, details.duration, computedSeverity]);

  const [hasSubmitted, setHasSubmitted] = useState(false);

  React.useEffect(() => {
    // If the user changes inputs after submitting, hide results until re-submit.
    setHasSubmitted(false);
  }, [selected, details.duration, details.severityAnswers]);

  const triageResult = useMemo(() => {
    if (!hasSubmitted) return null;
    return analyze(selected, detailsForAnalysis);
  }, [hasSubmitted, selected, detailsForAnalysis]);

  const [activePage, setActivePage] = useState("intake");
  const [confirmedSlot, setConfirmedSlot] = useState("");
  const [confirmationType, setConfirmationType] = useState("route");
  const [confirmedRoute, setConfirmedRoute] = useState(null);

  const step1Done = selected.length > 0;
  const step2Done = Boolean(details.duration) && Boolean(computedSeverity);
  const step3Done = activePage === "results" || activePage === "confirmation";
  const step4Done = activePage === "confirmation";

  const activeStep =
    activePage === "confirmation"
      ? 4
      : activePage === "results"
      ? 3
      : !step1Done
      ? 1
      : !step2Done
      ? 2
      : 2;

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-900 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <Header
          showPostVisitButton={activePage === "intake"}
          onPostVisit={() => setActivePage("postvisit")}
        />

        {activePage !== "postvisit" ? (
          <Card className="rounded-3xl border-slate-200 shadow-sm">
            {activePage === "intake" ? (
              <CardContent className="flex items-center justify-center gap-10 p-6">
                <StepPill
                  number="1"
                  label="Describe symptoms"
                  active={activeStep === 1}
                  done={step1Done}
                  large
                />
                <StepPill
                  number="2"
                  label="Basic information"
                  active={activeStep === 2}
                  done={step2Done}
                  large
                />
              </CardContent>
            ) : (
              <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
                <StepPill
                  number="1"
                  label="Describe symptoms"
                  active={activeStep === 1}
                  done={step1Done}
                />

                <div className="hidden h-px flex-1 bg-slate-200 md:block" />

                <StepPill
                  number="2"
                  label="Basic information"
                  active={activeStep === 2}
                  done={step2Done}
                />

                <div className="hidden h-px flex-1 bg-slate-200 md:block" />

                <StepPill
                  number="3"
                  label="Receive triage guidance"
                  active={activeStep === 3}
                  done={step3Done}
                />

                <div className="hidden h-px flex-1 bg-slate-200 md:block" />

                <StepPill
                  number="4"
                  label="Confirmation"
                  active={activeStep === 4}
                  done={step4Done}
                />
              </CardContent>
            )}
          </Card>
        ) : null}

        {activePage === "postvisit" ? (
          <PostVisitPage onBack={() => setActivePage("intake")} />
        ) : activePage === "intake" ? (
          <div className="mx-auto max-w-7xl space-y-6">
            <SymptomSelector selected={selected} setSelected={setSelected} />
            <DetailsForm
              details={details}
              selected={selected}
              computedSeverity={computedSeverity}
              severityQuestions={severityQuestions}
              setDetails={setDetails}
            />

            <Card className="rounded-3xl border-slate-200 shadow-sm">
              <CardContent className="p-6">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      Submit
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-400" />
                </div>
                <Button
                  className={cn(
                    "w-full rounded-2xl py-6 text-base",
                    isReadyToSubmit
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-slate-300 text-white cursor-not-allowed"
                  )}
                  type="button"
                  disabled={!isReadyToSubmit}
                  onClick={() => {
                    setHasSubmitted(true);
                    setActivePage("results");
                    setConfirmedSlot("");
                    setConfirmedRoute(null);
                    setConfirmationType("route");
                  }}
                >
                  Submit <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : activePage === "results" ? (
          <>
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
              <ResultPanel result={triageResult} />
              <NextStepPanel
                selected={selected}
                details={detailsForAnalysis}
                recommendedDept={triageResult.dept}
                onConfirm={(payload) => {
                  if (payload?.type === "advice") {
                    setConfirmationType("advice");
                    setConfirmedSlot("");
                    setConfirmedRoute(null);
                    setActivePage("confirmation");
                    return;
                  }
                  setConfirmationType("route");
                  setConfirmedSlot(payload?.slot || "");
                  setConfirmedRoute(payload?.route || null);
                  setActivePage("confirmation");
                }}
              />
            </div>
          </>
        ) : (
          <ConfirmationPage
            selected={selected}
            details={detailsForAnalysis}
            confirmedSlot={confirmedSlot}
            confirmationType={confirmationType}
            confirmedRoute={confirmedRoute}
          />
        )}

        <div className="rounded-3xl border border-blue-100 bg-blue-50 p-5 text-sm leading-6 text-blue-900">
          <div className="mb-2 flex items-center gap-2 font-semibold">
            <Lock className="h-4 w-4" />
            Privacy and safety note
          </div>
          This prototype demonstrates service logic only. It does not provide
          real medical diagnosis. In an actual deployment, student health data
          should require consent, secure storage, access control, and final
          review by qualified medical staff.
        </div>
      </div>
    </div>
  );
}