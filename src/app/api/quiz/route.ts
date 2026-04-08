import { NextResponse } from "next/server";
import { getAllQuizzes, createQuiz } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getAllQuizzes());
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const quiz = createQuiz({
    title: body.title,
    brand_color: body.brand_color || "#14B8A6",
    cta_text: body.cta_text || "Get Started",
    cta_url: body.cta_url || "",
    questions: body.questions || [],
    result_buckets: body.result_buckets || [],
  });

  return NextResponse.json(quiz, { status: 201 });
}
