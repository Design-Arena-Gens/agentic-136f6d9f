"use client";

import { useMemo, useState } from "react";
import type { LessonPlan, LessonRequest } from "@/lib/generators";
import { generateLessonPlan } from "@/lib/generators";

const grades = ["1", "2", "3", "4", "5"];
const subjects = ["English", "Hindi", "Mathematics", "EVS", "Art & Craft"];
const durations = ["10", "15", "20", "30"];
const languages = ["English", "Hindi", "Marathi", "Tamil", "Telugu"];
const focuses = [
  "Creative writing",
  "Numeracy fluency",
  "Environmental awareness",
  "Art integration",
  "Well-being and SEL",
];

const initialState: LessonRequest = {
  grade: "3",
  subject: "English",
  topic: "",
  focus: focuses[0],
  language: "English",
  duration: durations[1],
};

export const LessonPlanGenerator = () => {
  const [form, setForm] = useState<LessonRequest>(initialState);
  const [plan, setPlan] = useState<LessonPlan | null>(null);

  const hasTopic = form.topic.trim().length > 2;

  const summary = useMemo(() => {
    if (!plan) return "";
    return `${plan.title} blends ${form.subject} with ${plan.sdgConnection.toLowerCase()} and emphasises ${plan.skillSpotlight.toLowerCase()}.`;
  }, [plan, form.subject]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const generated = generateLessonPlan(form);
    setPlan(generated);
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg ring-1 ring-slate-100 backdrop-blur-sm">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-indigo-500">
          Lesson Ideation Studio
        </span>
        <h2 className="text-2xl font-semibold text-slate-900">
          Craft a joyful mini-lesson in seconds
        </h2>
        <p className="text-sm text-slate-600">
          Tailored for multi-language classrooms following NEP 2020. Generate hooks, transitions,
          art integration ideas, and inclusive strategies instantly.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        <label className="flex flex-col gap-2 text-sm text-slate-700">
          Grade
          <select
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            value={form.grade}
            onChange={(event) => setForm((prev) => ({ ...prev, grade: event.target.value }))}
          >
            {grades.map((grade) => (
              <option key={grade}>{grade}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-700">
          Subject focus
          <select
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            value={form.subject}
            onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))}
          >
            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-700 md:col-span-2">
          Topic or big idea
          <input
            required
            placeholder="e.g., Seasons of India"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            value={form.topic}
            onChange={(event) => setForm((prev) => ({ ...prev, topic: event.target.value }))}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-700">
          Competency spotlight
          <select
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            value={form.focus}
            onChange={(event) => setForm((prev) => ({ ...prev, focus: event.target.value }))}
          >
            {focuses.map((focus) => (
              <option key={focus}>{focus}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-700">
          Classroom language
          <select
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            value={form.language}
            onChange={(event) => setForm((prev) => ({ ...prev, language: event.target.value }))}
          >
            {languages.map((language) => (
              <option key={language}>{language}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-700">
          Activity burst duration (minutes)
          <select
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            value={form.duration}
            onChange={(event) => setForm((prev) => ({ ...prev, duration: event.target.value }))}
          >
            {durations.map((duration) => (
              <option key={duration}>{duration}</option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          disabled={!hasTopic}
          className="md:col-span-2 mt-4 inline-flex items-center justify-center rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-indigo-200"
        >
          Generate lesson inspiration
        </button>
      </form>

      {plan && (
        <div className="mt-8 space-y-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6">
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-indigo-900">{plan.title}</h3>
            <p className="text-sm text-indigo-700">{summary}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-slate-800">Hook</h4>
              <p className="mt-2 text-sm text-slate-600">{plan.hook}</p>
              <h4 className="mt-4 text-sm font-semibold text-slate-800">Context</h4>
              <p className="mt-2 text-sm text-slate-600">{plan.context}</p>
            </div>

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-slate-800">Transitions</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                {plan.transitions.map((transition, index) => (
                  <li key={index}>{transition}</li>
                ))}
              </ul>
              <h4 className="mt-4 text-sm font-semibold text-slate-800">Inclusivity</h4>
              <p className="mt-2 text-sm text-slate-600">{plan.inclusivity}</p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-slate-800">SDG Connection</h4>
              <p className="mt-2 text-sm text-slate-600">{plan.sdgConnection}</p>
            </div>
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-slate-800">Art Integration</h4>
              <p className="mt-2 text-sm text-slate-600">{plan.artIntegration}</p>
            </div>
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-slate-800">Skill Spotlight</h4>
              <p className="mt-2 text-sm text-slate-600">{plan.skillSpotlight}</p>
            </div>
          </div>

          <div className="space-y-4">
            {plan.segments.map((segment) => (
              <div
                key={segment.title}
                className="rounded-xl border border-indigo-100 bg-white p-5 shadow-sm"
              >
                <h4 className="text-base font-semibold text-indigo-900">{segment.title}</h4>
                <p className="mt-2 text-sm text-slate-600">{segment.description}</p>
                <div className="mt-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Activity Prompts
                  </span>
                  <ul className="mt-2 space-y-1 text-sm text-slate-600">
                    {segment.activities.map((activity, index) => (
                      <li className="rounded-lg bg-indigo-50/60 px-3 py-2" key={index}>
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Question Stems
                  </span>
                  <ul className="mt-2 space-y-1 text-sm text-slate-600">
                    {segment.questions.map((question, index) => (
                      <li key={index}>• {question}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-slate-800">Check for Understanding</h4>
              <p className="mt-2 text-sm text-slate-600">{plan.formativeAssessment}</p>
            </div>
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <h4 className="text-sm font-semibold text-slate-800">Celebration</h4>
              <p className="mt-2 text-sm text-slate-600">{plan.celebration}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
