"use client";

import { useMemo, useState } from "react";
import type { EbookBundle, EbookRequest } from "@/lib/generators";
import { generateEbook } from "@/lib/generators";

const gradeLevels = ["1", "2", "3", "4", "5"];
const languageOptions = ["English", "Hindi", "Bilingual (English-Hindi)", "Marathi", "Tamil"];

const initialState: EbookRequest = {
  title: "",
  grade: "3",
  theme: "",
  chapters: 4,
  language: "Bilingual (English-Hindi)",
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50) || "classroom-ebook";

export const EbookCreator = () => {
  const [form, setForm] = useState<EbookRequest>(initialState);
  const [ebook, setEbook] = useState<EbookBundle | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const isValid = form.title.trim().length > 3 && form.theme.trim().length > 3;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEbook(generateEbook(form));
  };

  const downloadableTitle = useMemo(
    () => (ebook ? `${slugify(ebook.title)}.pdf` : "ebook.pdf"),
    [ebook],
  );

  const handlePdfDownload = async () => {
    if (!ebook) return;
    setIsProcessing(true);

    try {
      const jsPDFModule = await import("jspdf");
      const doc = new jsPDFModule.jsPDF({
        unit: "mm",
        format: "a4",
      });

      let cursorY = 20;
      const lineHeight = 6;
      const pageWidth = doc.internal.pageSize.getWidth() - 20;

      const writeHeading = (text: string, size = 16) => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(size);
        const lines = doc.splitTextToSize(text, pageWidth);
        lines.forEach((line: string) => {
          if (cursorY > 270) {
            doc.addPage();
            cursorY = 20;
          }
          doc.text(line, 10, cursorY);
          cursorY += lineHeight;
        });
        cursorY += 2;
      };

      const writeBody = (text: string, size = 12) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(size);
        const lines = doc.splitTextToSize(text, pageWidth);
        lines.forEach((line: string) => {
          if (cursorY > 275) {
            doc.addPage();
            cursorY = 20;
          }
          doc.text(line, 10, cursorY);
          cursorY += lineHeight;
        });
        cursorY += 2;
      };

      writeHeading(ebook.title, 20);
      writeBody(ebook.subtitle);
      writeBody(ebook.blurb);
      writeBody(ebook.readingLevel);

      ebook.chapters.forEach((chapter) => {
        cursorY += 4;
        writeHeading(chapter.title, 16);
        writeBody(chapter.overview);
        chapter.paragraphs.forEach((paragraph) => writeBody(paragraph));
        writeBody(`Active Learning: ${chapter.activity}`);
        writeBody(`Word Bank: ${chapter.vocabulary.join(", ")}`);
      });

      cursorY += 4;
      writeHeading("Glossary", 16);
      ebook.glossary.forEach((entry) => {
        writeBody(`${entry.word}: ${entry.meaning}`);
      });

      cursorY += 4;
      writeHeading("Extension Ideas", 16);
      ebook.extensionIdeas.forEach((idea, index) => {
        writeBody(`${index + 1}. ${idea}`);
      });

      doc.save(downloadableTitle);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <section className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-lg ring-1 ring-emerald-100">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-emerald-500">
          Kids Ebook Forge
        </span>
        <h2 className="text-2xl font-semibold text-emerald-900">
          Spin a multi-chapter classroom ebook
        </h2>
        <p className="text-sm text-emerald-700">
          Generate NEP-aligned story chapters with vocabulary, active learning hooks, and bilingual
          inclusions. Download the pack as a ready-to-share PDF for your class library.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        <label className="flex flex-col gap-2 text-sm text-emerald-800 md:col-span-2">
          Ebook title
          <input
            required
            placeholder="e.g., The Monsoon Friendship Journey"
            className="rounded-xl border border-emerald-200 bg-white px-3 py-2 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            value={form.title}
            onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-emerald-800">
          Grade band
          <select
            className="rounded-xl border border-emerald-200 bg-white px-3 py-2 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            value={form.grade}
            onChange={(event) => setForm((prev) => ({ ...prev, grade: event.target.value }))}
          >
            {gradeLevels.map((grade) => (
              <option key={grade}>{grade}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-emerald-800">
          Language mode
          <select
            className="rounded-xl border border-emerald-200 bg-white px-3 py-2 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            value={form.language}
            onChange={(event) => setForm((prev) => ({ ...prev, language: event.target.value }))}
          >
            {languageOptions.map((language) => (
              <option key={language}>{language}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-emerald-800 md:col-span-2">
          Core theme
          <input
            required
            placeholder="e.g., Caring for neighbourhood trees"
            className="rounded-xl border border-emerald-200 bg-white px-3 py-2 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            value={form.theme}
            onChange={(event) => setForm((prev) => ({ ...prev, theme: event.target.value }))}
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-emerald-800">
          Number of chapters
          <input
            type="range"
            min={2}
            max={6}
            value={form.chapters}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, chapters: Number(event.target.value) }))
            }
            className="accent-emerald-500"
          />
          <span className="text-xs text-emerald-600">Chapters: {form.chapters}</span>
        </label>

        <button
          type="submit"
          disabled={!isValid}
          className="md:col-span-2 mt-4 inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-emerald-200"
        >
          Build classroom ebook
        </button>
      </form>

      {ebook && (
        <div className="mt-8 space-y-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-semibold text-emerald-900">{ebook.title}</h3>
            <p className="text-sm text-emerald-700">{ebook.subtitle}</p>
            <p className="text-sm text-emerald-700">{ebook.readingLevel}</p>
            <p className="text-sm text-emerald-700">{ebook.blurb}</p>
          </div>

          <div className="space-y-4">
            {ebook.chapters.map((chapter) => (
              <div
                key={chapter.title}
                className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-emerald-100"
              >
                <h4 className="text-base font-semibold text-emerald-900">{chapter.title}</h4>
                <p className="mt-2 text-sm text-emerald-700">{chapter.overview}</p>
                <ul className="mt-3 space-y-2 text-sm text-emerald-700">
                  {chapter.paragraphs.map((paragraph, index) => (
                    <li key={index} className="rounded-lg bg-emerald-50 px-3 py-2">
                      {paragraph}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm font-medium text-emerald-800">
                  Activity idea:{" "}
                  <span className="font-normal text-emerald-700">{chapter.activity}</span>
                </p>
                <p className="text-sm font-medium text-emerald-800">
                  Word bank:{" "}
                  <span className="font-normal text-emerald-700">
                    {chapter.vocabulary.join(", ")}
                  </span>
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-emerald-100">
            <h4 className="text-sm font-semibold text-emerald-900">Glossary</h4>
            <ul className="mt-2 space-y-1 text-sm text-emerald-700">
              {ebook.glossary.map((entry) => (
                <li key={entry.word}>
                  <span className="font-medium text-emerald-800">{entry.word}:</span>{" "}
                  {entry.meaning}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-emerald-100">
            <h4 className="text-sm font-semibold text-emerald-900">Extension ideas</h4>
            <ul className="mt-2 space-y-1 text-sm text-emerald-700">
              {ebook.extensionIdeas.map((idea, index) => (
                <li key={index}>• {idea}</li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={handlePdfDownload}
            disabled={isProcessing}
            className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-500 disabled:cursor-wait disabled:bg-emerald-200"
          >
            {isProcessing ? "Preparing PDF..." : `Download PDF (${downloadableTitle})`}
          </button>
        </div>
      )}
    </section>
  );
};
