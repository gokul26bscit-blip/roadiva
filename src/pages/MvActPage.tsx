import React from 'react';
import { ExternalLink, Scale, BookOpen } from 'lucide-react';
import { ModuleHeader } from '../components/ModuleHeader';
import { LEGAL_PROVISIONS } from '../data/legalData';
import { OFFICIAL_SOURCES } from '../types';

const CHAPTER_OVERVIEW = [
  { chapter: 'Chapter II (Sec. 3–28)', title: 'Licensing of Drivers', desc: 'Age limits, learner licences, permanent DLs, renewals, and disqualifications.' },
  { chapter: 'Chapter IV (Sec. 39–65)', title: 'Registration of Motor Vehicles', desc: 'Mandatory RC, registration marks, fitness certificates, and ownership transfers.' },
  { chapter: 'Chapter VIII (Sec. 112–138)', title: 'Control of Traffic', desc: 'Speed limits, traffic signs, driving regulations (2017), helmets, and Good Samaritan Sec. 134A.' },
  { chapter: 'Chapter XI (Sec. 145–164)', title: 'Insurance of Motor Vehicles', desc: 'Compulsory third-party liability cover protecting accident victims.' },
  { chapter: 'Chapter XIII (Sec. 177–210)', title: 'Offences, Penalties & Procedure', desc: 'Revised 2019 fines, dangerous/drunk driving, juvenile offences, and e-challan compounding.' },
];

export const MvActPage: React.FC = () => {
  return (
    <div>
      <ModuleHeader
        moduleId="mv-act"
        badge="Primary Statute • Amended 2019"
        title="Motor Vehicles Act, 1988 — Simplified"
        description="Plain-English breakdown of India’s core road transport law, its major chapters, the Motor Vehicles (Amendment) Act, 2019, and related statutory rules."
        route="/mv-act"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Intro + Official Link */}
        <div className="bg-white rounded-3xl p-6 border border-blue-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-3xl">
            <h2 className="text-xl font-extrabold text-slate-900">How Indian Road Law Fits Together</h2>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
              The <strong>Motor Vehicles Act, 1988</strong> is the central law enacted by Parliament. Detailed operational rules live in the <strong>Central Motor Vehicles Rules (CMVR), 1989</strong> (e.g., Rule 139 digital documents) and the <strong>Motor Vehicles (Driving) Regulations, 2017</strong> (overtaking, lane discipline, parking). The <strong>2019 Amendment Act</strong> strengthened penalties and introduced Good Samaritan protection (Sec. 134A).
            </p>
          </div>
          <a
            href={OFFICIAL_SOURCES.indiaCodeMVAct}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#0F3D91] text-white text-sm font-bold hover:bg-[#1648A8] transition shrink-0 w-fit"
          >
            Read on India Code
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Key Chapters */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-[#0F3D91]" />
            <h2 className="text-xl font-extrabold text-slate-900">Important Chapters at a Glance</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CHAPTER_OVERVIEW.map((c) => (
              <div key={c.chapter} className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs">
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                  {c.chapter}
                </span>
                <h3 className="font-extrabold text-slate-900 mt-2.5">{c.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Simplified Key Sections */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Scale className="w-5 h-5 text-[#0F3D91]" />
            <h2 className="text-xl font-extrabold text-slate-900">Key Sections Explained in Simple English</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {LEGAL_PROVISIONS.map((p) => (
              <div key={p.id} className="bg-white rounded-2xl p-5 border border-blue-100 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-extrabold text-[#0F3D91] bg-[#EBF2FF] px-2.5 py-1 rounded-lg">
                      {p.section}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">{p.act}</span>
                  </div>
                  <h3 className="font-bold text-slate-900">{p.title}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{p.plainEnglish}</p>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-rose-700 truncate">{p.penalty || 'Statutory safeguard'}</span>
                  <a
                    href={p.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#0F3D91] hover:underline shrink-0"
                  >
                    {p.sourceName}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

