import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Signpost, Trophy, Zap, Flame, Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const QuizHubPage: React.FC = () => {
  const { learning } = useApp();

  const bestScore =
    learning.quizHistory.length > 0
      ? Math.max(...learning.quizHistory.map((q) => q.percentage))
      : null;

  return (
    <div>
      <div className="bg-gradient-to-br from-[#0F3D91] via-[#1648A8] to-[#2563EB] text-white">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
              <Trophy className="w-3.5 h-3.5 text-amber-300" />
              Interactive Assessment Center
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold">Quizzes & Test Your Knowledge</h1>
            <p className="text-sm md:text-base text-blue-100 mt-2 max-w-2xl">
              Master Indian traffic law with MCQ challenges, visual road sign identification, and tiered Beginner / Intermediate / Advanced exams with full legal explanations.
            </p>
          </div>
          <div className="bg-white/15 border border-white/25 rounded-2xl px-5 py-3 text-center shrink-0">
            <p className="text-[11px] font-semibold text-blue-100">Best Score</p>
            <p className="text-2xl font-extrabold">{bestScore !== null ? `${bestScore}%` : '—'}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Featured Quizzes */}
        <section>
          <h2 className="text-xl font-extrabold text-slate-900 mb-4">Core Practice Quizzes</h2>
          <div className="grid md:grid-cols-2 gap-5">
            <Link
              to="/quiz/rules"
              className="group bg-white rounded-3xl p-6 border-2 border-blue-100 hover:border-blue-400 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex p-3 rounded-2xl bg-blue-50 text-[#0F3D91] mb-4">
                  <BookOpen className="w-6 h-6" />
                </span>
                <span className="ml-3 text-xs font-bold uppercase tracking-wider text-blue-600">10 Questions • MCQ</span>
                <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-[#0F3D91] transition">
                  Traffic Rules Quiz
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Test key concepts including alcohol limits, speed caps, DigiLocker rules, Good Samaritan protection, learner licence validity, and statutory penalties.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#0F3D91]">
                Start Rules Quiz <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </div>
            </Link>

            <Link
              to="/quiz/signs"
              className="group bg-white rounded-3xl p-6 border-2 border-indigo-100 hover:border-indigo-400 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex p-3 rounded-2xl bg-indigo-50 text-indigo-700 mb-4">
                  <Signpost className="w-6 h-6" />
                </span>
                <span className="ml-3 text-xs font-bold uppercase tracking-wider text-indigo-600">10 Questions • Visual</span>
                <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition">
                  Traffic Signs Identification Quiz
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Inspect crisp IRC:67 road sign illustrations and pick their correct legal meaning from four options — with instant answer feedback after submission.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-700">
                Start Signs Quiz <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </div>
            </Link>
          </div>
        </section>

        {/* Tiered Knowledge Tests */}
        <section>
          <h2 className="text-xl font-extrabold text-slate-900 mb-1">Test Your Knowledge (By Difficulty)</h2>
          <p className="text-sm text-slate-500 mb-4">Choose your level and earn tailored learning feedback.</p>
          <div className="grid md:grid-cols-3 gap-5">
            <Link
              to="/quiz/beginner"
              className="bg-white rounded-3xl p-6 border border-emerald-200 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex p-2.5 rounded-xl bg-emerald-50 text-emerald-700 mb-3">
                  <Zap className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">Beginner Level</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  6 questions covering left-hand driving, flashing yellow lights, 112 helpline, helmet exemptions, and sign shapes.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                Begin Test <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              to="/quiz/intermediate"
              className="bg-white rounded-3xl p-6 border border-amber-200 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex p-2.5 rounded-xl bg-amber-50 text-amber-700 mb-3">
                  <Flame className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">Intermediate Level</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  6 questions on highway speed ceilings, 5 m / 50 m parking rules, 30-day LL wait, Form 1A, and insurance fines.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-amber-700">
                Begin Test <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              to="/quiz/advanced"
              className="bg-white rounded-3xl p-6 border border-rose-200 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex p-2.5 rounded-xl bg-rose-50 text-rose-700 mb-3">
                  <Crown className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">Advanced Level</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  6 deep legal questions on the 3-minute parking rule, towing gap, S.O. 1522(E) tolerance, Reg. 14 indicator rules, and PUC penalties.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-rose-700">
                Begin Test <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

