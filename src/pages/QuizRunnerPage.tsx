import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Scale } from 'lucide-react';
import { TRAFFIC_RULES_QUIZ, TRAFFIC_SIGNS_QUIZ, TIERED_QUIZZES } from '../data/quizData';
import { TrafficSignSvg } from '../components/TrafficSignSvg';
import { useApp } from '../context/AppContext';
import { QuizAttempt, QuizQuestion } from '../types';

const QUIZ_META: Record<string, { title: QuizAttempt['quizType']; questions: QuizQuestion[] }> = {
  rules: { title: 'Traffic Rules Quiz', questions: TRAFFIC_RULES_QUIZ },
  signs: { title: 'Traffic Signs Quiz', questions: TRAFFIC_SIGNS_QUIZ },
  beginner: { title: 'Beginner Knowledge Test', questions: TIERED_QUIZZES.Beginner },
  intermediate: { title: 'Intermediate Knowledge Test', questions: TIERED_QUIZZES.Intermediate },
  advanced: { title: 'Advanced Knowledge Test', questions: TIERED_QUIZZES.Advanced },
};

export const QuizRunnerPage: React.FC = () => {
  const { quizId = 'rules' } = useParams();
  const navigate = useNavigate();
  const { recordQuizAttempt } = useApp();

  const meta = useMemo(() => QUIZ_META[quizId] || QUIZ_META.rules, [quizId]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<QuizAttempt['answers']>([]);

  const question = meta.questions[index];
  const progressPct = Math.round(((index + (submitted ? 1 : 0)) / meta.questions.length) * 100);

  const handleSubmitOption = () => {
    if (selected === null || submitted) return;
    setSubmitted(true);
    setAnswers((prev) => [
      ...prev,
      {
        questionId: question.id,
        selectedIndex: selected,
        correctIndex: question.correctIndex,
        question: question.question,
        options: question.options,
        explanation: question.explanation,
        legalRef: question.legalRef,
        signId: question.signId,
      },
    ]);
  };

  const handleNext = () => {
    if (index + 1 < meta.questions.length) {
      setIndex(index + 1);
      setSelected(null);
      setSubmitted(false);
      return;
    }

    const correctAnswers = answers.filter((a) => a.selectedIndex === a.correctIndex).length;
    const totalQuestions = meta.questions.length;
    const attempt: QuizAttempt = {
      id: `quiz-${Date.now()}`,
      quizType: meta.title,
      date: new Date().toISOString(),
      totalQuestions,
      correctAnswers,
      percentage: Math.round((correctAnswers / totalQuestions) * 100),
      answers,
    };
    recordQuizAttempt(attempt);
    navigate(`/quiz/result?retake=${quizId}`);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link
        to="/quiz"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F3D91] hover:underline mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Quiz Hub
      </Link>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-md">
        {/* Top Meta & Progress */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
              {meta.title} • {question.difficulty}
            </span>
            <p className="text-xs text-slate-500 mt-0.5">
              Question <strong>{index + 1}</strong> of <strong>{meta.questions.length}</strong>
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#EBF2FF] text-[#0F3D91] text-xs font-extrabold">
            {question.topic}
          </span>
        </div>

        <div className="h-2.5 bg-blue-50 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Optional Sign Illustration for Signs Quiz */}
        {question.signId && (
          <div className="flex justify-center py-5 mb-5 rounded-2xl bg-[#F4F7FC] border border-blue-100">
            <TrafficSignSvg signId={question.signId} size={130} />
          </div>
        )}

        {/* Question */}
        <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug mb-5">
          {question.question}
        </h1>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const isCorrect = idx === question.correctIndex;

            let classes = 'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/40 text-slate-800';
            if (submitted) {
              if (isCorrect) classes = 'border-emerald-500 bg-emerald-50 text-emerald-950';
              else if (isSelected && !isCorrect) classes = 'border-rose-500 bg-rose-50 text-rose-950';
              else classes = 'border-slate-100 bg-slate-50 text-slate-400';
            } else if (isSelected) {
              classes = 'border-[#0F3D91] bg-[#EBF2FF] text-[#0F3D91] ring-2 ring-blue-100';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={submitted}
                onClick={() => setSelected(idx)}
                className={`w-full text-left p-4 rounded-2xl border-2 text-sm font-semibold transition flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${classes}`}
              >
                <span className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full border border-current/25 flex items-center justify-center text-xs font-extrabold shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </span>
                {submitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                {submitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation after Submission */}
        {submitted && (
          <div
            className={`mt-5 p-4 rounded-2xl border text-xs leading-relaxed ${
              selected === question.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <p className="font-extrabold text-sm mb-1">
              {selected === question.correctIndex ? 'Correct Answer!' : 'Incorrect — Here is the right rule:'}
            </p>
            <p>{question.explanation}</p>
            <p className="mt-2 inline-flex items-center gap-1 font-bold text-[#0F3D91]">
              <Scale className="w-3.5 h-3.5" />
              {question.legalRef}
            </p>
          </div>
        )}

        {/* Controls */}
        <div className="mt-6 flex justify-end gap-3">
          {!submitted ? (
            <button
              onClick={handleSubmitOption}
              disabled={selected === null}
              className="px-6 py-3 rounded-xl bg-[#0F3D91] hover:bg-[#1648A8] text-white font-bold text-sm transition disabled:opacity-40 cursor-pointer"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition cursor-pointer"
            >
              {index + 1 < meta.questions.length ? 'Next Question' : 'View Final Result'}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

