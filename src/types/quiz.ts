export interface Quiz {
  id: string;
  title: string;
  brand_color: string;
  cta_text: string;
  cta_url: string;
  questions: Question[];
  result_buckets: ResultBucket[];
  created_at: string;
}

export interface Question {
  id: string;
  text: string;
  order: number;
  answers: Answer[];
}

export interface Answer {
  id: string;
  text: string;
  bucket_id: string;
}

export interface ResultBucket {
  id: string;
  name: string;
  result_title: string;
  result_description: string;
  cta_override?: string;
}

export interface QuizResponse {
  id: string;
  quiz_id: string;
  respondent_name: string;
  respondent_email: string;
  answers: Record<string, string>;
  result_bucket_id: string;
  created_at: string;
}
