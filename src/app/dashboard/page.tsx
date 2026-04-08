"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import type { Quiz } from "@/types/quiz";

export default function DashboardPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchQuizzes() {
      try {
        // TODO: Backend engineer — implement GET /api/quiz (list all quizzes)
        const res = await fetch("/api/quiz");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setQuizzes(data);
      } catch {
        // Will show empty state
      } finally {
        setLoading(false);
      }
    }
    fetchQuizzes();
  }, []);

  const copyLink = (quizId: string) => {
    const url = `${window.location.origin}/quiz/${quizId}`;
    navigator.clipboard.writeText(url);
    setCopiedId(quizId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Header />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B46] tracking-tight">
              Dashboard
            </h1>
            <p className="mt-1 text-slate-600 text-sm">
              Manage your quizzes and view responses.
            </p>
          </div>
          <Link
            href="/builder"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#14B8A6] rounded-lg hover:bg-[#0d9488] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" />
            </svg>
            New Quiz
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-4 border-slate-200 border-t-[#14B8A6] rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-500 text-sm">Loading quizzes...</p>
          </div>
        ) : quizzes.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-[#14B8A6]/10 flex items-center justify-center mx-auto mb-4">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#14B8A6" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M12 8v8M8 12h8" />
              </svg>
            </div>
            <h2 className="text-lg font-bold text-[#0F2B46] mb-2">No quizzes yet</h2>
            <p className="text-slate-600 text-sm mb-6">
              Create your first quiz to start capturing leads.
            </p>
            <Link
              href="/builder"
              className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-[#14B8A6] rounded-lg hover:bg-[#0d9488] transition-colors"
            >
              Build Your First Quiz
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                      Quiz Title
                    </th>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                      Responses
                    </th>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                      Created
                    </th>
                    <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quizzes.map((quiz) => (
                    <tr key={quiz.id} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="px-6 py-4">
                        <Link
                          href={`/dashboard/${quiz.id}`}
                          className="text-sm font-semibold text-[#0F2B46] hover:text-[#14B8A6] transition-colors"
                        >
                          {quiz.title}
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-600">&mdash;</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-500">
                          {new Date(quiz.created_at).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => copyLink(quiz.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 rounded-md hover:bg-slate-200 transition-colors"
                          >
                            {copiedId === quiz.id ? (
                              <>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#14B8A6" strokeWidth="2">
                                  <path d="M20 6L9 17l-5-5" />
                                </svg>
                                Copied
                              </>
                            ) : (
                              <>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <rect x="9" y="9" width="13" height="13" rx="2" />
                                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                                </svg>
                                Copy Link
                              </>
                            )}
                          </button>
                          <Link
                            href={`/dashboard/${quiz.id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#14B8A6] bg-[#14B8A6]/10 rounded-md hover:bg-[#14B8A6]/20 transition-colors"
                          >
                            View
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M9 18l6-6-6-6" />
                            </svg>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
