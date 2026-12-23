import React, { useMemo, useState } from 'react';
import { ExternalLink, Search, AlertTriangle } from 'lucide-react';
import { ModuleHeader } from '../components/ModuleHeader';
import { PENALTIES } from '../data/legalData';
import { OFFICIAL_SOURCES } from '../types';

const CATEGORIES = ['All', 'Documents', 'Safety Gear', 'Driving Offences', 'Serious & Juvenile', 'Overloading'];

export const PenaltiesPage: React.FC = () => {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PENALTIES.filter((p) => {
      if (cat !== 'All' && p.category !== cat) return false;
      if (!q) return true;
      return `${p.offence} ${p.section} ${p.firstOffence} ${p.notes}`.toLowerCase().includes(q);
    });
  }, [cat, query]);

  return (
    <div>
      <ModuleHeader
        moduleId="penalties"
        badge="Motor Vehicles (Amendment) Act, 2019"
        title="Traffic Violations & Penalties in India"
        description="Verified statutory fines and actions for common traffic violations — including overspeeding, signal jumping, driving without a licence, helmet, seat belt, PUC, and juvenile offences."
        route="/penalties"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* State variation disclaimer + e-challan portal */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-xs text-amber-900">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
            <p>
              <strong>State Compounding Notice:</strong> Individual State Governments may notify reduced compounding amounts under Section 200 for certain offences (e.g., helmet/seat belt). Always verify your pending challan ONLY on the official MoRTH portal.
            </p>
          </div>
          <a
            href={OFFICIAL_SOURCES.echallan}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F3D91] text-white text-xs font-bold shrink-0 hover:bg-[#1648A8] transition w-fit"
          >
            e-Challan Parivahan
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-blue-100 shadow-xs">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  cat === c ? 'bg-[#0F3D91] text-white' : 'bg-[#F4F7FC] text-slate-600 hover:bg-[#EBF2FF]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search offence or section..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F4F7FC] border border-blue-100 text-xs outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Responsive Table */}
        <div className="bg-white rounded-3xl border border-blue-100 shadow-xs overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-[#0F3D91] text-white">
                <th className="py-3.5 px-4 font-bold">Offence / Violation</th>
                <th className="py-3.5 px-3 font-bold">MV Act Sec.</th>
                <th className="py-3.5 px-3 font-bold">1st Offence</th>
                <th className="py-3.5 px-3 font-bold">Repeat Offence</th>
                <th className="py-3.5 px-4 font-bold">Additional Actions / Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-blue-50/40 align-top">
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-slate-900">{item.offence}</p>
                    <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 font-mono text-xs font-bold text-[#0F3D91] whitespace-nowrap">
                    {item.section}
                  </td>
                  <td className="py-3.5 px-3 font-bold text-rose-700 whitespace-nowrap">
                    {item.firstOffence}
                  </td>
                  <td className="py-3.5 px-3 font-bold text-rose-900 whitespace-nowrap">
                    {item.repeatOffence}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600">
                    <p className="font-semibold text-slate-800">{item.additionalAction}</p>
                    <p className="mt-0.5">{item.notes}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-500">No penalties matched your filter.</p>
          )}
        </div>
      </div>
    </div>
  );
};

