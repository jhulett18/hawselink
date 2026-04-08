"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import type { Quiz, QuizResponse } from "@/types/quiz";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function QuizDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [responses, setResponses] = useState<QuizResponse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // TODO: Backend engineer — implement GET /api/quiz/[id] and GET /api/quiz/[id]/responses
        const [quizRes, respRes] = await Promise.all([
          fetch(`/api/quiz/${id}`),
          fetch(`/api/quiz/${id}/responses`),
        ]);

        if (quizRes.ok) {
          setQuiz(await quizRes.json());
        }
        if (respRes.ok) {
          setResponses(await respRes.json());
        }
      } catch {
        // Will show error state
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  const getBucketName = (bucketId: string): string => {
    if (!quiz) return "\u2014";
    const bucket = quiz.result_buckets.find((b) => b.id === bucketId);
    return bucket?.name ?? "Unknown";
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-[#0F2B46] transition-colors mb-6"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Back to Dashboard
        </Link>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-4 border-slate-200 border-t-[#14B8A6] rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-500 text-sm">Loading quiz details...</p>
          </div>
        ) : !quiz ? (
          <div className="text-center py-20">
            <h2 className="text-lg font-bold text-[#0F2B46] mb-2">Quiz not found</h2>
            <p className="text-slate-600 text-sm">This quiz may have been deleted.</p>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 mb-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F2B46] tracking-tight">
                    {quiz.title}
                  </h1>
                  <p className="text-sm text-slate-500 mt-1">
                    Created {new Date(quiz.created_at).toLocaleDateString()} &middot;{" "}
                    {quiz.questions.length} questions &middot;{" "}
                    {quiz.result_buckets.length} result buckets
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: quiz.brand_color }}
                  />
                  <span className="text-xs font-mono text-slate-500">
                    {quiz.brand_color}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-[#F8FAFC] rounded-xl p-4">
                  <p className="text-2xl font-bold text-[#0F2B46]">{responses.length}</p>
                  <p className="text-xs text-slate-500 mt-1">Total Responses</p>
                </div>
                {quiz.result_buckets.map((bucket) => {
                  const count = responses.filter((r) => r.result_bucket_id === bucket.id).length;
                  return (
                    <div key={bucket.id} className="bg-[#F8FAFC] rounded-xl p-4">
                      <p className="text-2xl font-bold text-[#0F2B46]">{count}</p>
                      <p className="text-xs text-slate-500 mt-1 truncate">{bucket.name}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100">
                <h2 className="text-base font-bold text-[#0F2B46]">Respondents</h2>
              </div>

              {responses.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-slate-500 text-sm">
                    No responses yet. Share your quiz to start capturing leads.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                          Name
                        </th>
                        <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                          Email
                        </th>
                        <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                          Result
                        </th>
                        <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {responses.map((resp) => (
                        <tr key={resp.id} className="hover:bg-[#F8FAFC] transition-colors">
                          <td className="px-6 py-4 text-sm font-medium text-[#0F2B46]">
                            {resp.respondent_name}
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">
                            {resp.respondent_email}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex px-2.5 py-1 text-xs font-medium rounded-full bg-[#14B8A6]/10 text-[#0d9488]">
                              {getBucketName(resp.result_bucket_id)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-500">
                            {new Date(resp.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
