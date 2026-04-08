import type { Quiz, QuizResponse } from "@/types/quiz";

const quizzes = new Map<string, Quiz>();
const responses = new Map<string, QuizResponse[]>();

export function getAllQuizzes(): Quiz[] {
  return Array.from(quizzes.values()).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export function getQuiz(id: string): Quiz | undefined {
  return quizzes.get(id);
}

export function createQuiz(data: Omit<Quiz, "id" | "created_at">): Quiz {
  const id = Math.random().toString(36).substring(2, 10);
  const quiz: Quiz = { ...data, id, created_at: new Date().toISOString() };
  quizzes.set(id, quiz);
  responses.set(id, []);
  return quiz;
}

export function getResponses(quizId: string): QuizResponse[] {
  return responses.get(quizId) ?? [];
}

export function addResponse(
  quizId: string,
  data: Omit<QuizResponse, "id" | "quiz_id" | "created_at">
): QuizResponse {
  const resp: QuizResponse = {
    ...data,
    id: Math.random().toString(36).substring(2, 10),
    quiz_id: quizId,
    created_at: new Date().toISOString(),
  };
  const existing = responses.get(quizId) ?? [];
  existing.push(resp);
  responses.set(quizId, existing);
  return resp;
}
