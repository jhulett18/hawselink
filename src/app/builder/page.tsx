"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Question, Answer, ResultBucket } from "@/types/quiz";
import { generateId } from "@/lib/utils";

function createEmptyAnswer(bucketId: string = ""): Answer {
  return { id: generateId(), text: "", bucket_id: bucketId };
}

function createEmptyQuestion(order: number): Question {
  return {
    id: generateId(),
    text: "",
    order,
    answers: [createEmptyAnswer(), createEmptyAnswer()],
  };
}

function createEmptyBucket(): ResultBucket {
  return {
    id: generateId(),
    name: "",
    result_title: "",
    result_description: "",
    cta_override: "",
  };
}

export default function BuilderPage() {
  const [title, setTitle] = useState("");
  const [brandColor, setBrandColor] = useState("#14B8A6");
  const [ctaText, setCtaText] = useState("Get Started");
  const [ctaUrl, setCtaUrl] = useState("");
  const [questions, setQuestions] = useState<Question[]>([createEmptyQuestion(0)]);
  const [buckets, setBuckets] = useState<ResultBucket[]>([createEmptyBucket()]);
  const [publishing, setPublishing] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const addQuestion = () => {
    setQuestions((prev) => [...prev, createEmptyQuestion(prev.length)]);
  };

  const removeQuestion = (qId: string) => {
    if (questions.length <= 1) return;
    setQuestions((prev) => prev.filter((q) => q.id !== qId).map((q, i) => ({ ...q, order: i })));
  };

  const updateQuestionText = (qId: string, text: string) => {
    setQuestions((prev) => prev.map((q) => (q.id === qId ? { ...q, text } : q)));
  };

  const addAnswer = (qId: string) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === qId ? { ...q, answers: [...q.answers, createEmptyAnswer()] } : q
      )
    );
  };

  const removeAnswer = (qId: string, aId: string) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== qId || q.answers.length <= 2) return q;
        return { ...q, answers: q.answers.filter((a) => a.id !== aId) };
      })
    );
  };

  const updateAnswerText = (qId: string, aId: string, text: string) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === qId
          ? { ...q, answers: q.answers.map((a) => (a.id === aId ? { ...a, text } : a)) }
          : q
      )
    );
  };

  const updateAnswerBucket = (qId: string, aId: string, bucketId: string) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === qId
          ? { ...q, answers: q.answers.map((a) => (a.id === aId ? { ...a, bucket_id: bucketId } : a)) }
          : q
      )
    );
  };

  const addBucket = () => {
    setBuckets((prev) => [...prev, createEmptyBucket()]);
  };

  const removeBucket = (bId: string) => {
    if (buckets.length <= 1) return;
    setBuckets((prev) => prev.filter((b) => b.id !== bId));
  };

  const updateBucket = (bId: string, field: keyof ResultBucket, value: string) => {
    setBuckets((prev) =>
      prev.map((b) => (b.id === bId ? { ...b, [field]: value } : b))
    );
  };

  const handlePublish = async () => {
    setError(null);

    if (!title.trim()) {
      setError("Please enter a quiz title.");
      return;
    }
    if (questions.some((q) => !q.text.trim())) {
      setError("All questions must have text.");
      return;
    }
    if (questions.some((q) => q.answers.some((a) => !a.text.trim()))) {
      setError("All answer options must have text.");
      return;
    }
    if (buckets.some((b) => !b.name.trim() || !b.result_title.trim())) {
      setError("All result buckets need a name and result title.");
      return;
    }

    setPublishing(true);

    try {
      // TODO: Backend engineer — implement POST /api/quiz
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          brand_color: brandColor,
          cta_text: ctaText,
          cta_url: ctaUrl,
          questions,
          result_buckets: buckets,
        }),
      });

      if (!res.ok) throw new Error("Failed to publish quiz");

      const data = await res.json();
      setPublishedUrl(`${window.location.origin}/quiz/${data.id}`);
    } catch {
      setError("Could not publish quiz. Please try again.");
    } finally {
      setPublishing(false);
    }
  };

  const copyLink = () => {
    if (publishedUrl) {
      navigator.clipboard.writeText(publishedUrl);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B46] tracking-tight">
            Quiz Builder
          </h1>
          <p className="mt-2 text-slate-600">
            Create your lead-capture quiz. Add questions, define result buckets,
            and publish.
          </p>
        </div>

        {/* Quiz Settings */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 mb-6">
          <h2 className="text-lg font-bold text-[#0F2B46] mb-6">Quiz Settings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label htmlFor="quiz-title" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Quiz Title <span className="text-[#F97316]">*</span>
              </label>
              <input
                id="quiz-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., What Type of Home Renovation Do You Need?"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent placeholder:text-slate-400"
              />
            </div>
            <div>
              <label htmlFor="brand-color" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Brand Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  id="brand-color"
                  type="color"
                  value={brandColor}
                  onChange={(e) => setBrandColor(e.target.value)}
                  className="w-10 h-10 rounded-lg border border-slate-300 cursor-pointer p-0.5"
                />
                <input
                  type="text"
                  value={brandColor}
                  onChange={(e) => setBrandColor(e.target.value)}
                  className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label htmlFor="cta-text" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Result CTA Text
              </label>
              <input
                id="cta-text"
                type="text"
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                placeholder="e.g., Book a Free Consultation"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent placeholder:text-slate-400"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="cta-url" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Result CTA URL
              </label>
              <input
                id="cta-url"
                type="url"
                value={ctaUrl}
                onChange={(e) => setCtaUrl(e.target.value)}
                placeholder="https://your-website.com/contact"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent placeholder:text-slate-400"
              />
            </div>
          </div>
        </section>

        {/* Result Buckets */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#0F2B46]">Result Buckets</h2>
            <button
              onClick={addBucket}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14B8A6] hover:text-[#0d9488] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add Bucket
            </button>
          </div>
          <p className="text-sm text-slate-500 mb-6">
            Define the possible outcomes. Each answer option will be tagged to one of these buckets.
          </p>

          <div className="space-y-4">
            {buckets.map((bucket, i) => (
              <div key={bucket.id} className="border border-slate-200 rounded-xl p-5 bg-[#F8FAFC]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Bucket {i + 1}
                  </span>
                  {buckets.length > 1 && (
                    <button
                      onClick={() => removeBucket(bucket.id)}
                      className="text-sm text-red-400 hover:text-red-600 transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">
                      Bucket Name <span className="text-[#F97316]">*</span>
                    </label>
                    <input
                      type="text"
                      value={bucket.name}
                      onChange={(e) => updateBucket(bucket.id, "name", e.target.value)}
                      placeholder="e.g., Kitchen Remodel"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">
                      Result Title <span className="text-[#F97316]">*</span>
                    </label>
                    <input
                      type="text"
                      value={bucket.result_title}
                      onChange={(e) => updateBucket(bucket.id, "result_title", e.target.value)}
                      placeholder="e.g., You Need a Kitchen Remodel!"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-slate-600 mb-1">
                      Result Description
                    </label>
                    <textarea
                      value={bucket.result_description}
                      onChange={(e) => updateBucket(bucket.id, "result_description", e.target.value)}
                      placeholder="Describe what this result means for the respondent..."
                      rows={2}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent resize-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-slate-600 mb-1">
                      CTA Override (optional)
                    </label>
                    <input
                      type="url"
                      value={bucket.cta_override || ""}
                      onChange={(e) => updateBucket(bucket.id, "cta_override", e.target.value)}
                      placeholder="https://... (overrides the default CTA URL for this result)"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Questions */}
        <section className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-[#0F2B46]">Questions</h2>
            <button
              onClick={addQuestion}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14B8A6] hover:text-[#0d9488] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add Question
            </button>
          </div>

          <div className="space-y-6">
            {questions.map((question, qi) => (
              <div key={question.id} className="border border-slate-200 rounded-xl p-5 bg-[#F8FAFC]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Question {qi + 1}
                  </span>
                  {questions.length > 1 && (
                    <button
                      onClick={() => removeQuestion(question.id)}
                      className="text-sm text-red-400 hover:text-red-600 transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    Question Text <span className="text-[#F97316]">*</span>
                  </label>
                  <input
                    type="text"
                    value={question.text}
                    onChange={(e) => updateQuestionText(question.id, e.target.value)}
                    placeholder="e.g., What area of your home needs the most work?"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-medium text-slate-600">
                    Answer Options
                  </label>
                  {question.answers.map((answer, ai) => (
                    <div key={answer.id} className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-400 w-5 text-center shrink-0">
                        {String.fromCharCode(65 + ai)}
                      </span>
                      <input
                        type="text"
                        value={answer.text}
                        onChange={(e) => updateAnswerText(question.id, answer.id, e.target.value)}
                        placeholder="Answer text..."
                        className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent min-w-0"
                      />
                      <select
                        value={answer.bucket_id}
                        onChange={(e) => updateAnswerBucket(question.id, answer.id, e.target.value)}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent bg-white w-[130px] shrink-0"
                      >
                        <option value="">Bucket</option>
                        {buckets.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name || "Unnamed"}
                          </option>
                        ))}
                      </select>
                      {question.answers.length > 2 && (
                        <button
                          onClick={() => removeAnswer(question.id, answer.id)}
                          className="p-1.5 text-red-400 hover:text-red-600 transition-colors shrink-0"
                          aria-label="Remove answer"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12" />
                          </svg>
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={() => addAnswer(question.id)}
                    className="text-sm text-slate-500 hover:text-[#14B8A6] transition-colors mt-1"
                  >
                    + Add answer option
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-5 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        {/* Publish */}
        <button
          onClick={handlePublish}
          disabled={publishing}
          className="w-full py-3.5 px-6 bg-[#0F2B46] text-white text-base font-semibold rounded-xl hover:bg-[#1a3d5c] disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          {publishing ? "Publishing..." : "Publish Quiz"}
        </button>

        {/* Published URL */}
        {publishedUrl && (
          <div className="mt-6 bg-[#14B8A6]/5 border border-[#14B8A6]/20 rounded-2xl p-6 sm:p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-[#14B8A6]/10 flex items-center justify-center mx-auto mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#14B8A6" strokeWidth="2">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-[#0F2B46] mb-2">Quiz Published!</h3>
            <p className="text-sm text-slate-600 mb-4">Share this link with your audience:</p>
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-2">
              <code className="flex-1 text-sm text-[#0F2B46] truncate px-2">
                {publishedUrl}
              </code>
              <button
                onClick={copyLink}
                className="shrink-0 px-4 py-2 text-sm font-semibold text-white bg-[#14B8A6] rounded-lg hover:bg-[#0d9488] transition-colors"
              >
                Copy
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
