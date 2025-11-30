import { EbookCreator } from "@/components/EbookCreator";
import { LessonPlanGenerator } from "@/components/LessonPlanGenerator";
import { VisualStoryGenerator } from "@/components/VisualStoryGenerator";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-indigo-50">
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-24 pt-16 md:px-8">
        <header className="rounded-3xl border border-indigo-100 bg-white/60 p-10 shadow-xl ring-1 ring-indigo-100 backdrop-blur">
          <div className="grid gap-8 lg:grid-cols-[2fr,1.1fr]">
            <div className="space-y-5">
              <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-600">
                Agentic companion for primary teachers
              </span>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
                Vaarta Studio — Craft creative lessons, visual stories, and bilingual ebooks for
                Indian classrooms
              </h1>
              <p className="text-lg text-slate-700 md:text-xl">
                Designed for grades 1–5 and aligned with NEP 2020. Generate joyful, culturally-rooted
                content in seconds: from inclusive lesson sparks to visual storytelling boards and
                printable kids ebooks.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "Multi-language ready",
                  "Art integration ideas",
                  "NEP-aligned competencies",
                  "Downloadable classroom assets",
                ].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-rose-500 p-8 text-white shadow-lg">
              <div>
                <p className="text-sm uppercase tracking-wide text-indigo-100">
                  Teacher moments we power
                </p>
                <ul className="mt-3 space-y-3 text-sm">
                  <li>• Morning circle stories grounded in local cultures</li>
                  <li>• Station-based learning with inclusive grouping cues</li>
                  <li>• Library corners that celebrate bilingual literacy</li>
                  <li>• Assembly scripts with visuals and reflective questions</li>
                </ul>
              </div>
              <div className="rounded-xl bg-white/10 p-4 text-sm text-indigo-50 ring-1 ring-white/20">
                “Vaarta Studio keeps my grade 3 lessons fresh, rooted in our community stories, and
                ready for art integration every day.” — Primary Teacher, Pune
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-lg ring-1 ring-slate-100 backdrop-blur-sm lg:grid-cols-3">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-slate-900">What can Vaarta Studio do?</h2>
            <p className="text-sm text-slate-600">
              Assemble three AI agents tuned for Indian primary classrooms. Pick what you need today
              — quick lesson sparks, visual storytelling boards, or downloadable ebooks for your
              learner library.
            </p>
          </div>
          <div className="space-y-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5">
            <h3 className="text-sm font-semibold text-indigo-900">Lesson Ideation Studio</h3>
            <p className="text-sm text-indigo-700">
              Create 20-minute lesson bursts with hooks, transitions, SDG links, and formative
              checks.
            </p>
          </div>
          <div className="space-y-3 rounded-2xl border border-rose-100 bg-rose-50/70 p-5">
            <h3 className="text-sm font-semibold text-rose-900">Visual Story Lab</h3>
            <p className="text-sm text-rose-700">
              Storyboard picture-driven narratives with visual cues and learner-led movements.
            </p>
          </div>
          <div className="space-y-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 lg:col-start-2 lg:col-end-4">
            <h3 className="text-sm font-semibold text-emerald-900">Kids Ebook Forge</h3>
            <p className="text-sm text-emerald-700">
              Spin multi-chapter bilingual ebooks with glossary, activities, and PDF download-ready
              content.
            </p>
          </div>
        </section>

        <div className="space-y-12">
          <LessonPlanGenerator />
          <VisualStoryGenerator />
          <EbookCreator />
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-lg ring-1 ring-slate-100">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-slate-900">Built for Indian classrooms</h2>
              <p className="text-sm text-slate-600">
                Vaarta Studio is grounded in NEP 2020, NIPUN Bharat goals, and DIKSHA-aligned
                pedagogies. Each generator ensures inclusive pathways, community context, and joyful
                learning moments.
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>• Multi-language scaffolding with local vocabulary cues.</li>
                <li>• Art integration referencing Indian folk forms.</li>
                <li>• SDG-aligned provocations and community connections.</li>
                <li>• Printable assets to enrich your school library corners.</li>
              </ul>
            </div>
            <div className="space-y-4 rounded-2xl bg-slate-900 p-6 text-slate-100">
              <h3 className="text-lg font-semibold">Quick implementation ideas</h3>
              <ul className="space-y-2 text-sm">
                <li>• Use the lesson sparks for morning enrichment or remedial pods.</li>
                <li>• Convert visual storyboards into wall displays co-created with learners.</li>
                <li>• Share ebooks with parents through WhatsApp PDF broadcasts.</li>
                <li>• Pair story prompts with peer mentor reading buddies.</li>
              </ul>
              <p className="text-xs text-slate-300">
                Tip: Save favourite outputs to your DIKSHA lesson library and remix for different
                grades.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
