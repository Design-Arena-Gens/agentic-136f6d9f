"use client";

import { useState } from "react";
import type { StoryRequest, VisualStory } from "@/lib/generators";
import { generateVisualStory } from "@/lib/generators";

const gradeOptions = ["1", "2", "3", "4", "5"];
const durations = ["5", "8", "10"];

const initialState: StoryRequest = {
  grade: "2",
  theme: "",
  setting: "School garden",
  language: "English",
  duration: durations[0],
};

export const VisualStoryGenerator = () => {
  const [form, setForm] = useState<StoryRequest>(initialState);
  const [story, setStory] = useState<VisualStory | null>(null);

  const isValid = form.theme.trim().length > 2 && form.setting.trim().length > 2;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStory(generateVisualStory(form));
  };

  return (
    <section className="rounded-3xl border border-rose-200 bg-white p-8 shadow-lg ring-1 ring-rose-100">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-rose-500">
          Visual Story Lab
        </span>
        <h2 className="text-2xl font-semibold text-rose-900">Storyboard a multi-sensory tale</h2>
        <p className="text-sm text-rose-700">
          Generate picture-story frames with narration cues, visual prompts, and movement add-ons.
          Perfect for school assemblies, library corners, and inclusive storytelling hours.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        <label className="flex flex-col gap-2 text-sm text-rose-800">
          Grade
          <select
            className="rounded-xl border border-rose-200 bg-white px-3 py-2 shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
            value={form.grade}
            onChange={(event) => setForm((prev) => ({ ...prev, grade: event.target.value }))}
          >
            {gradeOptions.map((grade) => (
              <option key={grade}>{grade}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-rose-800">
          Presentation duration (minutes)
          <select
            className="rounded-xl border border-rose-200 bg-white px-3 py-2 shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
            value={form.duration}
            onChange={(event) => setForm((prev) => ({ ...prev, duration: event.target.value }))}
          >
            {durations.map((duration) => (
              <option key={duration}>{duration}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-rose-800">
          Theme
          <input
            required
            placeholder="e.g., Friendship across festivals"
            className="rounded-xl border border-rose-200 bg-white px-3 py-2 shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
            value={form.theme}
            onChange={(event) => setForm((prev) => ({ ...prev, theme: event.target.value }))}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-rose-800">
          Setting
          <input
            required
            placeholder="e.g., Mumbai local train"
            className="rounded-xl border border-rose-200 bg-white px-3 py-2 shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
            value={form.setting}
            onChange={(event) => setForm((prev) => ({ ...prev, setting: event.target.value }))}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-rose-800 md:col-span-2">
          Storytelling language
          <input
            required
            placeholder="e.g., Hinglish blend"
            className="rounded-xl border border-rose-200 bg-white px-3 py-2 shadow-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
            value={form.language}
            onChange={(event) => setForm((prev) => ({ ...prev, language: event.target.value }))}
          />
        </label>

        <button
          type="submit"
          disabled={!isValid}
          className="md:col-span-2 mt-4 inline-flex items-center justify-center rounded-full bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:bg-rose-200"
        >
          Generate storyboard
        </button>
      </form>

      {story && (
        <div className="mt-8 space-y-6 rounded-2xl border border-rose-200 bg-rose-50/70 p-6">
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-rose-900">{story.title}</h3>
            <p className="text-sm text-rose-700">Visual style inspiration: {story.style}</p>
            <p className="text-sm font-medium text-rose-600">Moral: {story.moral}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {story.frames.map((frame, index) => (
              <div
                key={index}
                className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-rose-100"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-rose-500">
                  Frame {index + 1}
                </p>
                <h4 className="mt-2 text-base font-semibold text-rose-900">{frame.sceneTitle}</h4>
                <p className="mt-2 text-sm text-rose-700">{frame.narration}</p>
                <div className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
                  <span className="font-semibold text-rose-800">Visual cue:</span>{" "}
                  {frame.visualPrompt}
                </div>
                <p className="mt-3 text-sm text-rose-700">
                  <span className="font-semibold text-rose-800">Learner action:</span>{" "}
                  {frame.studentAction}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-rose-100">
            <h4 className="text-sm font-semibold text-rose-900">Reflection prompts</h4>
            <ul className="mt-3 space-y-2 text-sm text-rose-700">
              {story.reflectiveTasks.map((prompt, index) => (
                <li key={index}>• {prompt}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};
