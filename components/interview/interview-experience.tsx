"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowsClockwiseIcon,
  GlobeHemisphereWestIcon,
  MicrophoneIcon,
  MicrophoneSlashIcon,
  PaperPlaneTiltIcon,
  SkipForwardIcon,
  SpeakerHighIcon,
} from "@phosphor-icons/react";

import { AiVisualizer } from "@/components/interview/ai-visualizer";
import {
  buildInterviewWebSocketUrl,
  fetchInterviewResult,
  finishInterview,
  startInterview,
  type InterviewSocketEvent,
  type PublicInterviewResult,
  type PublicInterviewState,
} from "@/lib/api";

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly 0: {
    readonly transcript: string;
  };
}

interface SpeechRecognitionEventLike extends Event {
  readonly results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognitionLike;
}

type InterviewLanguage = "en" | "es";

type InterviewExperienceProps = {
  backHref: string;
  interviewId?: string;
  token?: string;
  initialLanguage?: InterviewLanguage;
};

type TranscriptEntry = {
  speaker: "ai" | "candidate";
  text: string;
  questionNumber?: number;
};

function recommendationLabel(value: string) {
  if (value === "strong_yes") return "Strong yes";
  if (value === "consider") return "Consider";
  return "Needs review";
}

export function InterviewExperience({
  backHref,
  interviewId,
  token,
  initialLanguage = "en",
}: InterviewExperienceProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<InterviewLanguage>(initialLanguage);
  const [state, setState] = useState<PublicInterviewState | null>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isRemoteSpeaking, setIsRemoteSpeaking] = useState(false);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [result, setResult] = useState<PublicInterviewResult | null>(null);
  const [lastEvaluation, setLastEvaluation] = useState<Record<string, unknown> | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const recognitionModeRef = useRef<"dictation" | "recording" | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const socketRef = useRef<WebSocket | null>(null);
  const socketKeyRef = useRef<string | null>(null);
  const ttsChunksRef = useRef<BlobPart[]>([]);
  const currentTtsFormatRef = useRef("audio/mpeg");
  const socketReadyPromiseRef = useRef<Promise<WebSocket | null> | null>(null);
  const pendingCandidateTranscriptRef = useRef<string | null>(null);
  const draftBeforeRecognitionRef = useRef("");
  const recordingActiveRef = useRef(false);
  const finalizedRef = useRef(false);
  const selectedLanguageRef = useRef<InterviewLanguage>(initialLanguage);
  const socketEventHandlerRef = useRef<((event: InterviewSocketEvent) => Promise<void> | void) | undefined>(undefined);
  const currentQuestionTextRef = useRef<string>("");

  const currentQuestionNumber = useMemo(() => {
    if (!state) return 1;
    return state.answered_questions + 1;
  }, [state]);

  const browserSpeak = useCallback((questionText: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(questionText);
    utterance.lang = selectedLanguage === "es" ? "es-ES" : "en-US";
    utterance.rate = 0.97;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }, [selectedLanguage]);

  const upsertState = useCallback((event: InterviewSocketEvent) => {
    setState((current) => {
      if (!current) return current;
      return {
        ...current,
        status: event.status ?? current.status,
        interview_language: event.interview_language ?? current.interview_language,
        current_question:
          event.current_question === undefined ? current.current_question : event.current_question,
        answered_questions:
          event.answered_questions ?? current.answered_questions,
        total_questions: event.total_questions ?? current.total_questions,
        is_complete: event.is_complete ?? current.is_complete,
      };
    });
  }, []);

  const appendAiMessage = useCallback((text: string, questionNumber?: number) => {
    if (!text.trim()) return;
    setTranscript((current) => {
      const last = current[current.length - 1];
      if (last?.speaker === "ai" && last.text === text) {
        return current;
      }
      return [...current, { speaker: "ai", text, questionNumber }];
    });
  }, []);

  const appendCandidateMessage = useCallback((text: string, questionNumber?: number) => {
    if (!text.trim()) return;
    setTranscript((current) => [...current, { speaker: "candidate", text, questionNumber }]);
  }, []);

  const finalizeInterview = useCallback(async () => {
    if (!interviewId || !token || finalizedRef.current) return;
    finalizedRef.current = true;
    try {
      const finalResult = await finishInterview(interviewId, token);
      setResult(finalResult);
      setState((current) =>
        current
          ? {
              ...current,
              status: finalResult.interview.status,
              is_complete: true,
              current_question: null,
            }
          : current,
      );
    } catch (finishError) {
      setError(
        finishError instanceof Error
          ? finishError.message
          : "We could not finalize the interview.",
      );
    }
  }, [interviewId, token]);

  const handleSocketEvent = useCallback(
    async (event: InterviewSocketEvent) => {
      if (event.interview_language) {
        setSelectedLanguage(event.interview_language);
      }

      switch (event.type) {
        case "question":
        case "session_state":
          upsertState(event);
          if (event.message) {
            appendAiMessage(event.message, (event.answered_questions ?? 0) + 1);
          }
          break;
        case "clarification":
          upsertState(event);
          if (event.message) {
            appendAiMessage(event.message, currentQuestionNumber);
          }
          break;
        case "transcript_final":
          pendingCandidateTranscriptRef.current = event.transcript ?? null;
          setDraft(event.transcript ?? "");
          break;
        case "answer_saved":
          upsertState(event);
          if (pendingCandidateTranscriptRef.current) {
            appendCandidateMessage(
              pendingCandidateTranscriptRef.current,
              event.answered_questions ?? undefined,
            );
            pendingCandidateTranscriptRef.current = null;
            setDraft("");
          }
          break;
        case "evaluation_ready":
          setLastEvaluation((event.evaluation as Record<string, unknown> | null) ?? null);
          break;
        case "session_completed":
          upsertState({ ...event, is_complete: true, current_question: null });
          if (event.message && event.message !== "Interview completed.") {
            appendAiMessage(event.message, currentQuestionNumber + 1);
          }
          await finalizeInterview();
          break;
        case "tts_started":
          ttsChunksRef.current = [];
          currentTtsFormatRef.current = event.audio_format || "audio/mpeg";
          setIsRemoteSpeaking(true);
          break;
        case "tts_finished": {
          if (ttsChunksRef.current.length === 0) {
            setIsRemoteSpeaking(false);
            if (currentQuestionTextRef.current) {
              browserSpeak(currentQuestionTextRef.current);
            }
            break;
          }

          const audioBlob = new Blob(ttsChunksRef.current, {
            type: currentTtsFormatRef.current,
          });
          const audioUrl = URL.createObjectURL(audioBlob);
          const audio = new Audio(audioUrl);
          audio.onended = () => {
            URL.revokeObjectURL(audioUrl);
            setIsRemoteSpeaking(false);
          };
          audio.onerror = () => {
            URL.revokeObjectURL(audioUrl);
            setIsRemoteSpeaking(false);
            if (currentQuestionTextRef.current) {
              browserSpeak(currentQuestionTextRef.current);
            }
          };
          await audio.play().catch(() => {
            URL.revokeObjectURL(audioUrl);
            setIsRemoteSpeaking(false);
            if (currentQuestionTextRef.current) {
              browserSpeak(currentQuestionTextRef.current);
            }
          });
          break;
        }
        case "error":
          setSubmitting(false);
          setIsRecording(false);
          if (event.message?.startsWith("TTS unavailable")) {
            setIsRemoteSpeaking(false);
            if (currentQuestionTextRef.current) {
              browserSpeak(currentQuestionTextRef.current);
            }
            break;
          }
          setError(event.message ?? "The interview socket returned an error.");
          break;
        default:
          break;
      }
    },
    [appendAiMessage, appendCandidateMessage, browserSpeak, currentQuestionNumber, finalizeInterview, upsertState],
  );

  useEffect(() => {
    socketEventHandlerRef.current = handleSocketEvent;
  }, [handleSocketEvent]);

  const closeSocket = useCallback(() => {
    socketReadyPromiseRef.current = null;
    socketKeyRef.current = null;

    const socket = socketRef.current;
    socketRef.current = null;

    if (!socket) {
      return;
    }

    socket.onopen = null;
    socket.onmessage = null;
    socket.onerror = null;
    socket.onclose = null;

    if (
      socket.readyState === WebSocket.OPEN ||
      socket.readyState === WebSocket.CONNECTING
    ) {
      socket.close();
    }
  }, []);

  const connectSocket = useCallback(() => {
    if (!interviewId || !token) return null;

    const nextSocketKey = `${interviewId}:${token}`;
    if (socketKeyRef.current && socketKeyRef.current !== nextSocketKey) {
      closeSocket();
    }

    const existingSocket = socketRef.current;
    if (
      existingSocket &&
      socketKeyRef.current === nextSocketKey &&
      (existingSocket.readyState === WebSocket.OPEN ||
        existingSocket.readyState === WebSocket.CONNECTING)
    ) {
      return existingSocket;
    }

    const socket = new WebSocket(buildInterviewWebSocketUrl(interviewId, token));
    socket.binaryType = "arraybuffer";
    socketKeyRef.current = nextSocketKey;

    socketReadyPromiseRef.current = new Promise<WebSocket | null>((resolve) => {
      socket.addEventListener("open", () => resolve(socket), { once: true });
      socket.addEventListener("error", () => resolve(null), { once: true });
      socket.addEventListener("close", () => resolve(null), { once: true });
    });

    socket.onopen = () => {
      setError(null);
      socket.send(
        JSON.stringify({
          type: "session.sync",
          language: selectedLanguageRef.current,
          speak: false,
        }),
      );
    };

    socket.onmessage = async (event) => {
      if (typeof event.data === "string") {
        await socketEventHandlerRef.current?.(JSON.parse(event.data) as InterviewSocketEvent);
        return;
      }
      ttsChunksRef.current.push(event.data);
    };

    socket.onerror = () => {
      setError("The live audio connection failed. You can refresh and try again.");
    };

    socket.onclose = () => {
      if (socketRef.current === socket) {
        socketRef.current = null;
        socketKeyRef.current = null;
      }
      socketReadyPromiseRef.current = null;
    };

    socketRef.current = socket;
    return socket;
  }, [closeSocket, interviewId, token]);

  const sendSocketMessage = useCallback(async (payload: Record<string, unknown>) => {
    let socket = socketRef.current;

    if (!socket || socket.readyState === WebSocket.CLOSING || socket.readyState === WebSocket.CLOSED) {
      socket = connectSocket();
    }

    if (!socket) {
      throw new Error("The live interview socket is not connected yet.");
    }

    if (socket.readyState === WebSocket.CONNECTING) {
      const readySocket = socketReadyPromiseRef.current
        ? await socketReadyPromiseRef.current
        : await new Promise<WebSocket | null>((resolve) => {
            socket?.addEventListener("open", () => resolve(socket as WebSocket), { once: true });
            socket?.addEventListener("error", () => resolve(null), { once: true });
            socket?.addEventListener("close", () => resolve(null), { once: true });
          });
      if (!readySocket) {
        throw new Error("The live interview socket could not connect.");
      }
      socket = readySocket;
    }

    if (socket.readyState !== WebSocket.OPEN) {
      throw new Error("The live interview socket is not connected yet.");
    }

    socket.send(JSON.stringify(payload));
  }, [connectSocket]);

  const loadState = useCallback(async () => {
    if (!interviewId || !token) {
      setError("This interview link is incomplete. Please restart the application flow.");
      setBusy(false);
      return;
    }

    try {
      const startedState = await startInterview(interviewId, token, initialLanguage);
      setState(startedState);
      setSelectedLanguage(startedState.interview_language ?? initialLanguage);
      selectedLanguageRef.current = startedState.interview_language ?? initialLanguage;
      if (startedState.status === "completed") {
        const completedResult = await fetchInterviewResult(interviewId, token);
        setResult(completedResult);
        setTranscript(
          completedResult.transcript.transcripts.flatMap((entry) => [
            {
              speaker: "ai" as const,
              text: entry.question_text,
              questionNumber: entry.question_number,
            },
            {
              speaker: "candidate" as const,
              text: entry.transcript,
              questionNumber: entry.question_number,
            },
          ]),
        );
      } else if (startedState.current_question) {
        setTranscript([
          {
            speaker: "ai",
            text: startedState.current_question.text,
            questionNumber: startedState.answered_questions + 1,
          },
        ]);
      }
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "We could not load this interview session.",
      );
    } finally {
      setBusy(false);
    }
  }, [initialLanguage, interviewId, token]);

  useEffect(() => {
    loadState();
  }, [loadState]);

  useEffect(() => {
    if (!interviewId || !token || result) return;
    connectSocket();
  }, [connectSocket, interviewId, result, token]);

  useEffect(() => {
    if (!result) {
      return;
    }

    closeSocket();
  }, [closeSocket, result]);

  useEffect(() => {
    selectedLanguageRef.current = selectedLanguage;
  }, [selectedLanguage]);

  useEffect(() => {
    currentQuestionTextRef.current = state?.current_question?.text ?? "";
  }, [state?.current_question?.text]);

  const stopSpeechRecognition = useCallback((mode?: "dictation" | "recording") => {
    const recognition = recognitionRef.current;
    if (!recognition) return;
    if (mode && recognitionModeRef.current !== mode) return;
    recognitionModeRef.current = null;
    recognition.stop();
    setIsListening(false);
  }, []);

  const startSpeechRecognition = useCallback((mode: "dictation" | "recording") => {
    const recognition = recognitionRef.current;
    if (!recognition) return false;

    try {
      recognition.lang = selectedLanguageRef.current === "es" ? "es-ES" : "en-US";
      recognitionModeRef.current = mode;
      recognition.start();
      if (mode === "dictation") {
        setIsListening(true);
      }
      return true;
    } catch {
      if (mode === "dictation") {
        setIsListening(false);
      }
      return false;
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) return;

    const recognition = new Recognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = selectedLanguage === "es" ? "es-ES" : "en-US";

    recognition.onresult = (event) => {
      let fullTranscript = "";
      for (let index = 0; index < event.results.length; index += 1) {
        fullTranscript += `${event.results[index][0].transcript} `;
      }

      const spokenText = fullTranscript.trim();
      if (recognitionModeRef.current === "dictation") {
        const baseDraft = draftBeforeRecognitionRef.current.trim();
        setDraft(baseDraft && spokenText ? `${baseDraft} ${spokenText}` : baseDraft || spokenText);
        return;
      }

      pendingCandidateTranscriptRef.current = spokenText || null;
      setDraft(spokenText);
    };

    recognition.onerror = () => {
      if (recognitionModeRef.current === "dictation") {
        setError("Voice transcription ran into a problem. You can still answer by typing.");
        setIsListening(false);
        recognitionModeRef.current = null;
      }
    };

    recognition.onend = () => {
      if (recognitionModeRef.current === "recording" && recordingActiveRef.current) {
        try {
          recognition.start();
          return;
        } catch {
          // Fall through and end gracefully if the browser refuses to restart recognition.
        }
      }

      if (recognitionModeRef.current === "dictation") {
        setIsListening(false);
      }
      recognitionModeRef.current = null;
    };

    recognitionRef.current = recognition;

    return () => {
      recordingActiveRef.current = false;
      recognition.stop();
      recognitionModeRef.current = null;
      recognitionRef.current = null;
    };
  }, [selectedLanguage]);

  useEffect(() => {
    return () => {
      mediaRecorderRef.current?.stop();
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
      closeSocket();
    };
  }, [closeSocket]);

  const toggleListening = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) {
      setError("Speech recognition is not available in this browser. Please answer by typing.");
      return;
    }

    if (isListening) {
      stopSpeechRecognition("dictation");
      return;
    }

    draftBeforeRecognitionRef.current = draft.trim();
    setError(null);
    if (!startSpeechRecognition("dictation")) {
      setError("Speech recognition is not available in this browser. Please answer by typing.");
    }
  }, [draft, isListening, startSpeechRecognition, stopSpeechRecognition]);

  const requestQuestionAudio = useCallback(async () => {
    if (!state?.current_question) return;
    try {
      await sendSocketMessage({
        type: "question.request",
        language: selectedLanguage,
        speak: true,
      });
    } catch (socketError) {
      setError(socketError instanceof Error ? socketError.message : "Could not request question audio.");
      browserSpeak(state.current_question.text);
    }
  }, [browserSpeak, selectedLanguage, sendSocketMessage, state?.current_question]);

  const handleClarify = useCallback(async () => {
    if (!state?.current_question) return;
    setSubmitting(true);
    setError(null);
    try {
      await sendSocketMessage({ type: "clarify", speak: true });
    } catch (socketError) {
      setError(socketError instanceof Error ? socketError.message : "Could not clarify the current question.");
    } finally {
      setSubmitting(false);
    }
  }, [sendSocketMessage, state?.current_question]);

  const handleSkip = useCallback(async () => {
    if (!state?.current_question) return;
    setSubmitting(true);
    setError(null);
    try {
      pendingCandidateTranscriptRef.current = selectedLanguage === "es" ? "[Pregunta omitida]" : "[Skipped]";
      await sendSocketMessage({ type: "skip", speak: true });
    } catch (socketError) {
      setError(socketError instanceof Error ? socketError.message : "Could not skip the current question.");
    } finally {
      setSubmitting(false);
    }
  }, [selectedLanguage, sendSocketMessage, state?.current_question]);

  const handleTypedAnswer = useCallback(async () => {
    if (!state?.current_question || !draft.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      pendingCandidateTranscriptRef.current = draft.trim();
      await sendSocketMessage({
        type: "answer.start",
        question_id: state.current_question.id,
        language: selectedLanguage,
      });
      await sendSocketMessage({
        type: "answer.end",
        transcript: draft.trim(),
        speak: true,
      });
    } catch (socketError) {
      pendingCandidateTranscriptRef.current = null;
      setError(socketError instanceof Error ? socketError.message : "Could not submit your answer.");
    } finally {
      setSubmitting(false);
    }
  }, [draft, selectedLanguage, sendSocketMessage, state?.current_question]);

  const toggleRecording = useCallback(async () => {
    if (!state?.current_question) return;

    if (isRecording) {
      recordingActiveRef.current = false;
      stopSpeechRecognition("recording");
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    try {
      setError(null);
      setDraft("");
      draftBeforeRecognitionRef.current = "";
      pendingCandidateTranscriptRef.current = null;
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      const recorder = new MediaRecorder(stream, { mimeType: "audio/webm" });
      const chunks: BlobPart[] = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      recorder.onstop = async () => {
        try {
          setSubmitting(true);
          const socket = socketRef.current;
          if (!socket || socket.readyState !== WebSocket.OPEN) {
            throw new Error("The live interview socket is not connected.");
          }

          socket.send(
            JSON.stringify({
              type: "answer.start",
              question_id: state.current_question?.id,
              content_type: recorder.mimeType || "audio/webm",
              language: selectedLanguage,
            }),
          );

          const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
          const buffer = await blob.arrayBuffer();
          socket.send(buffer);
          socket.send(
            JSON.stringify({
              type: "answer.end",
              audio_duration_sec: undefined,
              speak: true,
            }),
          );
        } catch (recordingError) {
          setError(
            recordingError instanceof Error
              ? recordingError.message
              : "We could not process the recorded answer.",
          );
        } finally {
          recordingActiveRef.current = false;
          stopSpeechRecognition("recording");
          setIsRecording(false);
          mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
          mediaStreamRef.current = null;
          mediaRecorderRef.current = null;
          setSubmitting(false);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      recordingActiveRef.current = true;
      startSpeechRecognition("recording");
      setIsRecording(true);
    } catch {
      recordingActiveRef.current = false;
      setError("Microphone access was denied. Please type your answer instead.");
      setIsRecording(false);
    }
  }, [isRecording, selectedLanguage, startSpeechRecognition, state?.current_question, stopSpeechRecognition]);

  const handleLanguageChange = useCallback((value: InterviewLanguage) => {
    setSelectedLanguage(value);
    setState((current) => (current ? { ...current, interview_language: value } : current));
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(
        JSON.stringify({
          type: "session.sync",
          language: value,
          speak: false,
        }),
      );
    }
  }, []);

  if (busy) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
        <div className="max-w-md text-center space-y-6">
          <AiVisualizer active />
          <div className="space-y-2">
            <h1 className="font-display text-3xl text-tertiary">Preparing interview room</h1>
            <p className="text-sm text-on-surface-variant font-sans">
              We are syncing your interview session, questions, and live voice channel.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !state && !result) {
    return (
      <div className="min-h-screen bg-background text-foreground px-6 py-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <Link href={backHref} className="inline-flex items-center gap-2 text-sm text-on-surface-variant hover:text-on-surface transition-colors">
            <ArrowLeftIcon size={18} /> Back to role
          </Link>
          <div className="rounded-[2rem] border border-red-400/20 bg-red-400/10 p-8 text-red-100 shadow-xl">
            <h1 className="font-display text-3xl mb-3">Interview unavailable</h1>
            <p className="text-sm leading-7">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground px-4 pb-10 md:px-8 md:pb-14">
      <div className="max-w-7xl mx-auto pt-8 md:pt-10 grid gap-8 xl:grid-cols-[320px,minmax(0,1fr),360px]">
        <aside className="rounded-[2rem] border border-outline-variant/15 bg-surface/70 backdrop-blur-2xl p-6 md:p-8 shadow-xl space-y-6">
          <Link href={backHref} className="inline-flex items-center gap-2 text-sm text-on-surface-variant hover:text-on-surface transition-colors">
            <ArrowLeftIcon size={18} /> Back to role
          </Link>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.35em] text-on-surface-variant">Live Session</p>
            <h1 className="font-display text-3xl text-tertiary">{state?.job_title ?? "Interview"}</h1>
            <p className="text-sm text-on-surface-variant">
              {state?.candidate_name ? `Candidate: ${state.candidate_name}` : "Candidate session"}
            </p>
          </div>

          <div className="rounded-2xl bg-surface-container/70 border border-outline-variant/10 p-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-on-surface-variant">Status</span>
              <span className="font-semibold text-on-surface">{state?.status ?? "pending"}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-on-surface-variant">Progress</span>
              <span className="font-semibold text-on-surface">
                {state?.answered_questions ?? 0}/{state?.total_questions ?? 0}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-on-surface-variant">Clarifications</span>
              <span className="font-semibold text-on-surface">{state?.clarification_count ?? 0}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-on-surface-variant">Skips</span>
              <span className="font-semibold text-on-surface">{state?.skip_count ?? 0}</span>
            </div>
          </div>

          <label className="space-y-2 block">
            <span className="text-xs uppercase tracking-[0.28em] text-on-surface-variant inline-flex items-center gap-2">
              <GlobeHemisphereWestIcon size={14} /> Interview language
            </span>
            <select
              className="w-full rounded-xl border border-outline-variant/15 bg-surface-container-lowest px-4 py-3 text-sm outline-none"
              value={selectedLanguage}
              onChange={(event) => handleLanguageChange(event.target.value as InterviewLanguage)}
            >
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </label>

          {lastEvaluation ? (
            <div className="rounded-2xl border border-outline-variant/10 bg-surface-container-lowest p-5 space-y-3">
              <p className="text-xs uppercase tracking-[0.35em] text-on-surface-variant">Latest evaluation</p>
              <p className="text-sm text-on-surface leading-7">
                {String(lastEvaluation.summary ?? "The backend evaluated your latest answer.")}
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-on-surface-variant">Score</span>
                <span className="font-semibold text-on-surface">{String(lastEvaluation.score ?? "-")}</span>
              </div>
            </div>
          ) : null}
        </aside>

        <main className="rounded-[2rem] border border-outline-variant/15 bg-surface/70 backdrop-blur-2xl shadow-xl overflow-hidden">
          <div className="border-b border-outline-variant/10 px-6 py-6 md:px-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-on-surface-variant">Interviewer</p>
              <h2 className="font-display text-3xl text-tertiary">AI Interviewer</h2>
            </div>
            <AiVisualizer active={isRemoteSpeaking || isRecording || submitting} />
          </div>

          <div className="px-6 py-6 md:px-8 space-y-6">
            <div className="rounded-[1.5rem] border border-outline-variant/10 bg-surface-container-lowest p-5 md:p-6 min-h-[180px]">
              <p className="text-xs uppercase tracking-[0.35em] text-on-surface-variant mb-3">Current question</p>
              <p className="text-lg leading-8 text-on-surface font-medium">
                {state?.current_question?.text ?? (result ? "Interview completed." : "Waiting for the next question...")}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={requestQuestionAudio}
                disabled={!state?.current_question || isRemoteSpeaking}
                className="rounded-xl border border-outline-variant/15 bg-surface-container px-4 py-3 text-sm font-semibold text-on-surface disabled:opacity-60 inline-flex items-center gap-2"
              >
                <SpeakerHighIcon size={18} /> {isRemoteSpeaking ? "Playing..." : "Play question"}
              </button>
              <button
                type="button"
                onClick={handleClarify}
                disabled={!state?.current_question || submitting}
                className="rounded-xl border border-outline-variant/15 bg-surface-container px-4 py-3 text-sm font-semibold text-on-surface disabled:opacity-60 inline-flex items-center gap-2"
              >
                <ArrowsClockwiseIcon size={18} /> Clarify
              </button>
              <button
                type="button"
                onClick={handleSkip}
                disabled={!state?.current_question || submitting}
                className="rounded-xl border border-outline-variant/15 bg-surface-container px-4 py-3 text-sm font-semibold text-on-surface disabled:opacity-60 inline-flex items-center gap-2"
              >
                <SkipForwardIcon size={18} /> Skip
              </button>
            </div>

            <div className="rounded-[1.5rem] border border-outline-variant/10 bg-surface-container-lowest p-5 md:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[0.35em] text-on-surface-variant">Your answer</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={toggleListening}
                    className="rounded-xl border border-outline-variant/15 bg-surface-container px-4 py-2 text-sm font-semibold text-on-surface inline-flex items-center gap-2"
                  >
                    {isListening ? <MicrophoneSlashIcon size={18} /> : <MicrophoneIcon size={18} />}
                    {isListening ? "Stop dictation" : "Browser dictation"}
                  </button>
                  <button
                    type="button"
                    onClick={toggleRecording}
                    disabled={!state?.current_question || submitting}
                    className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-on-primary inline-flex items-center gap-2 disabled:opacity-60"
                  >
                    {isRecording ? <MicrophoneSlashIcon size={18} /> : <MicrophoneIcon size={18} />}
                    {isRecording ? "Stop recording" : "Record answer"}
                  </button>
                </div>
              </div>

              <textarea
                className="w-full min-h-40 rounded-2xl border border-outline-variant/10 bg-background/40 px-4 py-4 text-sm leading-7 text-on-surface outline-none resize-y"
                placeholder={selectedLanguage === "es" ? "Escribe tu respuesta aquí..." : "Write your answer here..."}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />

              {error ? (
                <div className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              ) : null}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleTypedAnswer}
                  disabled={!state?.current_question || !draft.trim() || submitting}
                  className="rounded-xl bg-tertiary px-5 py-3 text-sm font-semibold text-black inline-flex items-center gap-2 disabled:opacity-60"
                >
                  <PaperPlaneTiltIcon size={18} /> Submit answer
                </button>
              </div>
            </div>
          </div>
        </main>

        <aside className="rounded-[2rem] border border-outline-variant/15 bg-surface/70 backdrop-blur-2xl p-6 md:p-8 shadow-xl space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-on-surface-variant">Transcript</p>
            <h3 className="font-display text-2xl text-tertiary mt-2">
              {result ? "Final summary" : "Live conversation"}
            </h3>
          </div>

          <div className="space-y-4 max-h-[72vh] overflow-y-auto pr-1">
            {transcript.map((entry, index) => (
              <div
                key={`${entry.speaker}-${index}`}
                className={`rounded-2xl px-4 py-4 text-sm leading-7 ${
                  entry.speaker === "ai"
                    ? "bg-surface-container border border-outline-variant/10 text-on-surface"
                    : "bg-primary/10 border border-primary/10 text-on-surface"
                }`}
              >
                <div className="mb-1 text-[11px] uppercase tracking-[0.28em] text-on-surface-variant">
                  {entry.speaker === "ai" ? `AI Q${entry.questionNumber ?? index + 1}` : `Candidate A${entry.questionNumber ?? index + 1}`}
                </div>
                <p>{entry.text}</p>
              </div>
            ))}
          </div>

          {result ? (
            <div className="rounded-2xl border border-outline-variant/10 bg-surface-container-lowest p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Overall score</span>
                <span className="text-xl font-bold text-tertiary">{result.evaluation.score}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-on-surface-variant">Recommendation</span>
                <span className="text-sm font-semibold text-on-surface">
                  {recommendationLabel(result.evaluation.recommendation)}
                </span>
              </div>
              <p className="text-sm leading-7 text-on-surface">{result.evaluation.summary}</p>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
