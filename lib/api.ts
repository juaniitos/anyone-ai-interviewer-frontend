const API_BASE_URL =
  typeof window === "undefined"
    ? process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
    : process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export type PublicJobSummary = {
  id: string;
  title: string;
  department?: string | null;
  description?: string | null;
  seniority?: string | null;
  location: string;
  employment_type: string;
  salary_range: string;
  skills_required: string[];
  posted_time: string;
  ai_insight?: string | null;
};

export type PublicJobDetail = PublicJobSummary & {
  question_count: number;
  mission_highlight: string;
  responsibilities: string[];
  technical_core: string;
  design_literacy: string;
  benefits: Array<{ category: string; value: string }>;
};

export type PublicApplicationPayload = {
  job_role_id: string;
  full_name: string;
  email: string;
  phone?: string;
  cv_summary?: string;
  skills?: string[];
  years_experience?: number;
  interview_language?: "en" | "es";
};

export type PublicApplicationResponse = {
  candidate: {
    id: string;
    full_name: string;
    email: string;
    phone?: string | null;
    cv_summary?: string | null;
    skills?: string[] | null;
    years_experience?: number | null;
    access_token: string;
    token_expires_at: string;
  };
  interview: {
    id: string;
    candidate_id: string;
    job_role_id: string;
    template_id: string;
    status: string;
    started_at?: string | null;
    ended_at?: string | null;
  };
  interview_token: string;
};

export type PublicInterviewState = {
  interview_id: string;
  candidate_name: string;
  job_title: string;
  status: string;
  interview_language: "en" | "es";
  current_question: {
    id: string;
    text: string;
    category: string;
    difficulty: string;
  } | null;
  total_questions: number;
  answered_questions: number;
  clarification_count: number;
  skip_count: number;
  is_complete: boolean;
};

export type InterviewTurnResponse = {
  event_type: string;
  message: string;
  status: string;
  interview_language: "en" | "es";
  current_question: PublicInterviewState["current_question"];
  answered_questions: number;
  total_questions: number;
  candidate_answer_saved: boolean;
  evaluation: {
    score?: number;
    strengths?: string[];
    gaps?: string[];
    summary?: string;
    follow_up?: string;
    should_probe?: boolean;
  } | null;
  is_complete: boolean;
};

export type PublicInterviewResult = {
  interview: {
    id: string;
    candidate_id: string;
    job_role_id: string;
    template_id: string;
    status: string;
    started_at?: string | null;
    ended_at?: string | null;
  };
  evaluation: {
    id: string;
    session_id: string;
    score: number;
    summary: string;
    strengths?: string | null;
    areas_of_improvement?: string | null;
    recommendation: string;
    model_used: string;
    evaluated_at: string;
  };
  transcript: {
    transcripts: Array<{
      question_id: string;
      question_text: string;
      question_number: number;
      transcript: string;
      created_at: string;
    }>;
  };
};

export type TranscriptionResponse = {
  question_id: string;
  transcript: string;
  language: string;
  audio_duration_sec?: number | null;
};

export type InterviewSocketEvent = {
  type:
    | "session_state"
    | "question"
    | "clarification"
    | "recording_ready"
    | "transcript_final"
    | "answer_saved"
    | "evaluation_ready"
    | "session_completed"
    | "tts_started"
    | "tts_finished"
    | "error";
  interview_language: "en" | "es";
  status?: string | null;
  message?: string | null;
  current_question?: PublicInterviewState["current_question"] | null;
  answered_questions?: number | null;
  total_questions?: number | null;
  candidate_answer_saved?: boolean;
  evaluation?: InterviewTurnResponse["evaluation"];
  transcript?: string | null;
  question_id?: string | null;
  audio_format?: string | null;
  is_complete?: boolean;
};

export type AdminInterviewSummary = {
  id: string;
  status: string;
  started_at?: string | null;
  ended_at?: string | null;
  candidate_name: string;
  candidate_email: string;
  role_name: string;
  score?: number | null;
  recommendation?: string | null;
  answers_count: number;
};

export type AdminInterviewDetail = {
  id: string;
  status: string;
  started_at?: string | null;
  ended_at?: string | null;
  candidate: {
    id: string;
    full_name: string;
    email: string;
    phone?: string | null;
    cv_summary?: string | null;
    skills?: string[] | null;
    years_experience?: number | null;
  };
  job_role: {
    id: string;
    name: string;
    description?: string | null;
    seniority?: string | null;
    department?: string | null;
    skills_required?: string[] | null;
    created_at: string;
  };
  template: {
    id: string;
    job_role_id: string;
    name: string;
    question_count: number;
    max_time_per_question_sec?: number | null;
    system_prompt: string;
    evaluation_criteria?: string | null;
  };
  evaluation?: {
    id: string;
    session_id: string;
    score: number;
    summary: string;
    strengths?: string | null;
    areas_of_improvement?: string | null;
    recommendation: string;
    model_used: string;
    reviewed_by?: string | null;
    evaluated_at: string;
  } | null;
  answers: Array<{
    id: string;
    session_id: string;
    question_id: string;
    question_number: number;
    transcript: string;
    audio_url?: string | null;
    audio_duration_sec?: number | null;
    stt_confidence?: number | null;
    created_at: string;
  }>;
};

export type AuthTokens = {
  access_token: string;
  refresh_token: string;
  token_type: string;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export async function fetchPublicJobs(): Promise<PublicJobSummary[]> {
  return request<PublicJobSummary[]>("/public/jobs");
}

export async function fetchPublicJob(jobId: string): Promise<PublicJobDetail> {
  return request<PublicJobDetail>(`/public/jobs/${jobId}`);
}

export async function submitApplication(
  payload: PublicApplicationPayload,
): Promise<PublicApplicationResponse> {
  return request<PublicApplicationResponse>("/public/applications", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function startInterview(
  interviewId: string,
  token: string,
  language = "en",
): Promise<PublicInterviewState> {
  return request<PublicInterviewState>(
    `/public/interviews/${interviewId}/start?token=${encodeURIComponent(token)}&language=${encodeURIComponent(language)}`,
    { method: "POST" },
  );
}

export async function fetchInterviewState(
  interviewId: string,
  token: string,
): Promise<PublicInterviewState> {
  return request<PublicInterviewState>(
    `/public/interviews/${interviewId}?token=${encodeURIComponent(token)}`,
  );
}

export async function submitInterviewTurn(
  interviewId: string,
  token: string,
  payload: {
    question_id: string;
    intent: "answer" | "clarify" | "skip";
    utterance?: string;
    question_number?: number;
    interview_language?: "en" | "es";
    audio_url?: string;
    audio_duration_sec?: number;
    stt_confidence?: number;
  },
): Promise<InterviewTurnResponse> {
  return request<InterviewTurnResponse>(
    `/public/interviews/${interviewId}/turn?token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );
}

export async function finishInterview(
  interviewId: string,
  token: string,
): Promise<PublicInterviewResult> {
  return request<PublicInterviewResult>(
    `/public/interviews/${interviewId}/finish?token=${encodeURIComponent(token)}`,
    { method: "POST" },
  );
}

export async function fetchInterviewResult(
  interviewId: string,
  token: string,
): Promise<PublicInterviewResult> {
  return request<PublicInterviewResult>(
    `/public/interviews/${interviewId}/result?token=${encodeURIComponent(token)}`,
  );
}

export async function transcribeInterviewAudio(
  interviewId: string,
  token: string,
  questionId: string,
  audioBlob: Blob,
  language = "en",
): Promise<TranscriptionResponse> {
  const formData = new FormData();
  formData.append("question_id", questionId);
  formData.append("language", language);
  formData.append("audio", audioBlob, "answer.webm");

  const response = await fetch(
    `${API_BASE_URL}/public/voice/transcribe?interview_id=${encodeURIComponent(interviewId)}&token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json() as Promise<TranscriptionResponse>;
}

export async function synthesizeInterviewQuestion(
  interviewId: string,
  token: string,
  text: string,
): Promise<Blob> {
  const formData = new FormData();
  formData.append("text", text);

  const response = await fetch(
    `${API_BASE_URL}/public/voice/synthesize?interview_id=${encodeURIComponent(interviewId)}&token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.blob();
}

export function buildInterviewWebSocketUrl(
  interviewId: string,
  token: string,
): string {
  const base = new URL(API_BASE_URL);
  const protocol = base.protocol === "https:" ? "wss:" : "ws:";
  return `${protocol}//${base.host}/ws/interviews/${encodeURIComponent(interviewId)}?token=${encodeURIComponent(token)}`;
}

export async function loginAdmin(
  email: string,
  password: string,
): Promise<AuthTokens> {
  return request<AuthTokens>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchAdminInterviews(
  accessToken: string,
  filters?: {
    status?: string;
    role?: string;
    search?: string;
    scoreMin?: number;
    scoreMax?: number;
  },
): Promise<AdminInterviewSummary[]> {
  const params = new URLSearchParams();
  if (filters?.status) params.set("status", filters.status);
  if (filters?.role) params.set("role", filters.role);
  if (filters?.search) params.set("search", filters.search);
  if (typeof filters?.scoreMin === "number") params.set("score_min", String(filters.scoreMin));
  if (typeof filters?.scoreMax === "number") params.set("score_max", String(filters.scoreMax));

  const response = await fetch(`${API_BASE_URL}/admin/interviews${params.size ? `?${params.toString()}` : ""}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json() as Promise<AdminInterviewSummary[]>;
}

export async function fetchAdminInterviewDetail(
  interviewId: string,
  accessToken: string,
): Promise<AdminInterviewDetail> {
  const response = await fetch(
    `${API_BASE_URL}/admin/interviews/${encodeURIComponent(interviewId)}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json() as Promise<AdminInterviewDetail>;
}

export async function exportAdminInterviews(
  accessToken: string,
  filters?: {
    status?: string;
    role?: string;
    search?: string;
    scoreMin?: number;
    scoreMax?: number;
  },
): Promise<Blob> {
  const params = new URLSearchParams();
  if (filters?.status) params.set("status", filters.status);
  if (filters?.role) params.set("role", filters.role);
  if (filters?.search) params.set("search", filters.search);
  if (typeof filters?.scoreMin === "number") params.set("score_min", String(filters.scoreMin));
  if (typeof filters?.scoreMax === "number") params.set("score_max", String(filters.scoreMax));

  const response = await fetch(
    `${API_BASE_URL}/admin/interviews/export.csv${params.size ? `?${params.toString()}` : ""}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.blob();
}

export async function exportAdminInterviewsPdf(
  accessToken: string,
  filters?: {
    status?: string;
    role?: string;
    search?: string;
    scoreMin?: number;
    scoreMax?: number;
  },
): Promise<Blob> {
  const params = new URLSearchParams();
  if (filters?.status) params.set("status", filters.status);
  if (filters?.role) params.set("role", filters.role);
  if (filters?.search) params.set("search", filters.search);
  if (typeof filters?.scoreMin === "number") params.set("score_min", String(filters.scoreMin));
  if (typeof filters?.scoreMax === "number") params.set("score_max", String(filters.scoreMax));

  const response = await fetch(
    `${API_BASE_URL}/admin/interviews/export.pdf${params.size ? `?${params.toString()}` : ""}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.blob();
}
