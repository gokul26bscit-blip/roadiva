import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, RotateCcw, Trophy, XCircle, ArrowLeft, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TrafficSignSvg } from '../components/TrafficSignSvg';

export const QuizResultPage: React.FC = () => {
  const { lastQuizAttempt, learning } = useApp();
  const [params] = useSearchParams();
  const retakeId = params.get('retake') || 'rules';

  const attempt = lastQuizAttempt || learning.quizHistory[0];

  if (!attempt) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <Trophy className="w-12 h-12 text-blue-300 mx-auto mb-3" />
        <h1 className="text-2xl font-extrabold text-slate-900">No Quiz Result Yet</h1>
        <p className="text-sm text-slate-500 mt-1">Take a quiz to see your score breakdown and explanations.</p>
        <Link
          to="/quiz"
          className="mt-5 inline-flex px-5 py-2.5 rounded-xl bg-[#0F3D91] text-white font-bold text-sm"
        >
          Go to Quiz Hub
        </Link>
      </div>
    );
  }

  const incorrect = attempt.totalQuestions - attempt.correctAnswers;
  const feedback =
    attempt.percentage >= 85
      ? { label: 'Excellent Legal Awareness!', color: 'text-emerald-600', msg: 'You have a strong grasp of Indian traffic rules and legal provisions.' }
      : attempt.percentage >= 60
      ? { label: 'Good Job — Keep Reviewing!', color: 'text-blue-600', msg: 'Solid understanding. Review the missed explanations below to hit 100%.' }
      : { label: 'Needs More Practice', color: 'text-amber-600', msg: 'Revisit the Roadiva learning modules and retake this quiz to build confidence.' };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-md text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-[#EBF2FF] text-[#0F3D91] text-xs font-bold mb-3">
          {attempt.quizType}
        </span>
        <div className="w-32 h-32 mx-auto rounded-full border-[10px] border-blue-100 flex items-center justify-center relative my-4">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: `conic-gradient(${attempt.percentage >= 75 ? '#10b981' : attempt.percentage >= 50 ? '#2563eb' : '#f59e0b'} ${attempt.percentage}%, #e5efff 0)`,
              WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 10px), #000 0)',
              mask: 'radial-gradient(farthest-side, transparent calc(100% - 10px), #000 0)',
            }}
          />
          <span className="text-3xl font-extrabold text-slate-900">{attempt.percentage}%</span>
        </div>

        <h1 className={`text-2xl font-extrabold ${feedback.color}`}>{feedback.label}</h1>
        <p className="text-sm text-slate-600 mt-1 max-w-lg mx-auto">{feedback.msg}</p>

        <div className="mt-6 grid grid-cols-3 gap-3 max-w-md mx-auto">
          <div className="p-3 rounded-2xl bg-[#F4F7FC]">
            <p className="text-xl font-extrabold text-slate-900">{attempt.totalQuestions}</p>
            <p className="text-[11px] font-semibold text-slate-500">Total Qs</p>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-50">
            <p className="text-xl font-extrabold text-emerald-700">{attempt.correctAnswers}</p>
            <p className="text-[11px] font-semibold text-emerald-700">Correct</p>
          </div>
          <div className="p-3 rounded-2xl bg-rose-50">
            <p className="text-xl font-extrabold text-rose-700">{incorrect}</p>
            <p className="text-[11px] font-semibold text-rose-700">Incorrect</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to={`/quiz/${retakeId}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F3D91] hover:bg-[#1648A8] text-white font-bold text-sm transition"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Quiz
          </Link>
          <Link
            to="/quiz"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EBF2FF] hover:bg-blue-100 text-[#0F3D91] font-bold text-sm transition"
          >
            <ArrowLeft className="w-4 h-4" />
            All Quizzes
          </Link>
        </div>
      </div>

      {/* Full Question-by-Question Review */}
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold text-slate-900">Detailed Answer & Explanation Review</h2>
        {attempt.answers.map((ans, idx) => {
          const ok = ans.selectedIndex === ans.correctIndex;
          return (
            <div
              key={ans.questionId}
              className={`bg-white rounded-2xl p-5 border-2 shadow-xs ${
                ok ? 'border-emerald-200' : 'border-rose-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  {ok ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-xs font-bold text-slate-400">Question {idx + 1}</p>
                    <h3 className="text-sm font-bold text-slate-900 mt-0.5">{ans.question}</h3>
                  </div>
                </div>
                {ans.signId && <TrafficSignSvg signId={ans.signId} size={52} className="shrink-0" />}
              </div>

              <div className="mt-3 pl-7 space-y-1 text-xs">
                <p>
                  <span className="font-bold text-slate-600">Your answer: </span>
                  <span className={ok ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                    {ans.options[ans.selectedIndex]}
                  </span>
                </p>
                {!ok && (
                  <p>
                    <span className="font-bold text-slate-600">Correct answer: </span>
                    <span className="text-emerald-700 font-bold">{ans.options[ans.correctIndex]}</span>
                  </p>
                )}
                <p className="text-slate-600 pt-1 leading-relaxed">{ans.explanation}</p>
                <p className="inline-flex items-center gap-1 text-[#0F3D91] font-bold pt-1">
                  <Scale className="w-3.5 h-3.5" />
                  {ans.legalRef}
                </p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};

