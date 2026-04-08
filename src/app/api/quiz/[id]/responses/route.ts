import { NextResponse } from "next/server";
import { getQuiz, getResponses, addResponse } from "@/lib/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return NextResponse.json(getResponses(id));
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const quiz = getQuiz(id);

  if (!quiz) {
    return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
  }

  const body = await request.json();

  if (!body.respondent_email?.trim()) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  const resp = addResponse(id, {
    respondent_name: body.respondent_name || "",
    respondent_email: body.respondent_email,
    answers: body.answers || {},
    result_bucket_id: body.result_bucket_id || "",
  });

  return NextResponse.json(resp, { status: 201 });
}
