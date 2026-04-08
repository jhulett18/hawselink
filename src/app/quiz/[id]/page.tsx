"use client";

import { useEffect, useState, use } from "react";
import type { Quiz, ResultBucket } from "@/types/quiz";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function QuizPage({ params }: PageProps) {
  const { id } = use(params);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ResultBucket | null>(null);

  useEffect(() => {
    async function fetchQuiz() {
      try {
        // TODO: Backend engineer — implement GET /api/quiz/[id]
        const res = await fetch(`/api/quiz/${id}`);
        if (!res.ok) throw new Error("Quiz not found");
        const data = await res.json();
        setQuiz(data);
      } catch {
        setError("Could not load this quiz. It may not exist or has been removed.");
      } finally {
        setLoading(false);
      }
    }
    fetchQuiz();
  }, [id]);

  const totalQuestions = quiz?.questions.length ?? 0;
  const progress = totalQuestions > 0 ? ((currentStep) / totalQuestions) * 100 : 0;
  const currentQuestion = quiz?.questions[currentStep];

  const selectAnswer = (questionId: string, answerId: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: answerId }));

    setTimeout(() => {
      if (currentStep < totalQuestions - 1) {
        setCurrentStep((prev) => prev + 1);
      } else {
        setShowEmailForm(true);
      }
    }, 300);
  };

  const computeResult = (): string => {
    if (!quiz) return "";
    const bucketCounts: Record<string, number> = {};

    for (const question of quiz.questions) {
      const selectedAnswerId = selectedAnswers[question.id];
      const answer = question.answers.find((a) => a.id === selectedAnswerId);
      if (answer?.bucket_id) {
        bucketCounts[answer.bucket_id] = (bucketCounts[answer.bucket_id] || 0) + 1;
      }
    }

    let maxCount = 0;
    let winningBucketId = quiz.result_buckets[0]?.id ?? "";
    for (const [bucketId, count] of Object.entries(bucketCounts)) {
      if (count > maxCount) {
        maxCount = count;
        winningBucketId = bucketId;
      }
    }
    return winningBucketId;
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quiz) return;

    setSubmitting(true);
    const resultBucketId = computeResult();

    try {
      // TODO: Backend engineer — implement POST /api/quiz/[id]/responses
      await fetch(`/api/quiz/${id}/responses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          respondent_name: name,
          respondent_email: email,
          answers: selectedAnswers,
          result_bucket_id: resultBucketId,
        }),
      });
    } catch {
      // Silently continue — show result regardless
    }

    const matchedBucket = quiz.result_buckets.find((b) => b.id === resultBucketId);
    setResult(matchedBucket ?? quiz.result_buckets[0]);
    setSubmitting(false);
  };

  const brandColor = quiz?.brand_color || "#14B8A6";

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="text-center">
          <div
            className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4"
            style={{ borderColor: `${brandColor}33`, borderTopColor: brandColor }}
          />
          <p className="text-slate-500 text-sm">Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4M12 16h.01" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-[#0F2B46] mb-2">Quiz Not Found</h1>
          <p className="text-slate-600">{error}</p>
        </div>
      </div>
    );
  }

  // Result screen
  if (result) {
    const ctaUrl = result.cta_override || quiz.cta_url;
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: `linear-gradient(135deg, ${brandColor}08, ${brandColor}15)` }}>
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg border border-slate-200/80 p-8 sm:p-10 text-center animate-fade-in-up">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: `${brandColor}15` }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={brandColor} strokeWidth="2.5">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
          <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: brandColor }}>
            Your Result
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B46] mb-4">
            {result.result_title}
          </h1>
          <p className="text-slate-600 leading-relaxed mb-8">
            {result.result_description}
          </p>
          {ctaUrl && (
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3.5 text-base font-semibold text-white rounded-xl transition-all shadow-lg"
              style={{ backgroundColor: brandColor }}
            >
              {quiz.cta_text || "Get Started"}
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          )}
          <p className="mt-8 text-xs text-slate-400">Powered by Hawselink</p>
        </div>
      </div>
    );
  }

  // Email capture
  if (showEmailForm) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: `linear-gradient(135deg, ${brandColor}08, ${brandColor}15)` }}>
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-slate-200/80 p-8 sm:p-10 animate-fade-in-up">
          <div className="text-center mb-8">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: `${brandColor}15` }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={brandColor} strokeWidth="2">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-[#0F2B46]">Almost there!</h2>
            <p className="text-slate-600 mt-2 text-sm">
              Enter your details to see your personalized result.
            </p>
          </div>
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <div>
              <label htmlFor="resp-name" className="block text-sm font-semibold text-slate-700 mb-1">
                Name
              </label>
              <input
                id="resp-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="resp-email" className="block text-sm font-semibold text-slate-700 mb-1">
                Email
              </label>
              <input
                id="resp-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6] focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 text-white font-semibold rounded-xl transition-all disabled:opacity-60 shadow-sm"
              style={{ backgroundColor: brandColor }}
            >
              {submitting ? "Loading..." : "See My Result"}
            </button>
          </form>
          <p className="mt-4 text-xs text-center text-slate-400">
            We respect your privacy. No spam, ever.
          </p>
        </div>
      </div>
    );
  }

  // Question display
  return (
    <div className="min-h-screen flex flex-col" style={{ background: `linear-gradient(135deg, ${brandColor}05, ${brandColor}10)` }}>
      {/* Progress bar */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-sm font-bold text-[#0F2B46] truncate pr-4">
              {quiz.title}
            </h1>
            <span className="text-xs font-medium text-slate-500 shrink-0">
              {currentStep + 1} / {totalQuestions}
            </span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full progress-bar-fill"
              style={{ width: `${progress}%`, backgroundColor: brandColor }}
            />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        {currentQuestion && (
          <div className="max-w-lg w-full animate-fade-in-up" key={currentQuestion.id}>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F2B46] text-center mb-8 leading-snug">
              {currentQuestion.text}
            </h2>
            <div className="space-y-3">
              {currentQuestion.answers.map((answer) => {
                const isSelected = selectedAnswers[currentQuestion.id] === answer.id;
                return (
                  <button
                    key={answer.id}
                    onClick={() => selectAnswer(currentQuestion.id, answer.id)}
                    className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all text-sm sm:text-base font-medium ${
                      isSelected
                        ? "text-white shadow-md scale-[1.02]"
                        : "bg-white text-[#0F2B46] border-slate-200 hover:border-slate-300 hover:shadow-sm"
                    }`}
                    style={
                      isSelected
                        ? { backgroundColor: brandColor, borderColor: brandColor }
                        : undefined
                    }
                  >
                    {answer.text}
                  </button>
                );
              })}
            </div>
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep((prev) => prev - 1)}
                className="mt-6 text-sm text-slate-500 hover:text-[#0F2B46] transition-colors mx-auto block"
              >
                &larr; Previous question
              </button>
            )}
          </div>
        )}
      </div>

      <div className="text-center pb-6">
        <p className="text-xs text-slate-400">Powered by Hawselink</p>
      </div>
    </div>
  );
}
