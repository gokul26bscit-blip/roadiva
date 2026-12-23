import React, { useState } from 'react';
import { CheckSquare, Square, ExternalLink, ShieldCheck, AlertTriangle, FileText } from 'lucide-react';
import { ModuleHeader } from '../components/ModuleHeader';
import { VEHICLE_DOCUMENTS } from '../data/legalData';
import { OFFICIAL_SOURCES } from '../types';

export const DocumentsPage: React.FC = () => {
  const [checked, setChecked] = useState<string[]>(['doc-dl', 'doc-rc']);

  const toggle = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div>
      <ModuleHeader
        moduleId="vehicle-documents"
        badge="CMVR Rule 139 • DigiLocker & mParivahan"
        title="Mandatory Vehicle Documents"
        description="Complete guide to Registration Certificate (RC), Driving Licence (DL), Insurance, PUC Certificate, Fitness & Permits — plus legal rules for showing them digitally."
        route="/documents"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Rule 139 Highlight Banner */}
        <div className="bg-white rounded-3xl p-6 border-2 border-blue-200 shadow-xs grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0F3D91] text-xs font-bold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              CMVR Rule 139 (G.S.R. 1081(E))
            </span>
            <h2 className="text-xl font-extrabold text-slate-900">
              Digital Documents via DigiLocker & mParivahan Are 100% Legally Valid
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              MoRTH directs all State Traffic Police and Transport Departments to accept electronic copies of your <strong>DL, RC, Insurance, PUC, Fitness & Permits</strong> pulled live via <strong>DigiLocker</strong> or <strong>mParivahan</strong> at par with physical originals.
            </p>
            <div className="mt-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong>Important:</strong> Screenshots, gallery photos, or loose downloaded PDFs are <strong>NOT</strong> valid under Rule 139. Officers require QR-verifiable records inside the official apps.
              </span>
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-2.5">
            <a
              href={OFFICIAL_SOURCES.digilocker}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#0F3D91] text-white text-sm font-bold hover:bg-[#1648A8] transition"
            >
              <span>Open DigiLocker Portal</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={OFFICIAL_SOURCES.parivahan}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#EBF2FF] text-[#0F3D91] text-sm font-bold hover:bg-blue-100 transition"
            >
              <span>Open Parivahan Sewa</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <p className="text-[11px] text-slate-500 text-center">
              Checklist ready: <strong>{checked.length}/{VEHICLE_DOCUMENTS.length}</strong> documents ticked
            </p>
          </div>
        </div>

        {/* Document Cards + Interactive Checklist */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {VEHICLE_DOCUMENTS.map((doc) => {
            const isChecked = checked.includes(doc.id);
            return (
              <div
                key={doc.id}
                className={`bg-white rounded-3xl p-6 border transition shadow-xs flex flex-col justify-between ${
                  isChecked ? 'border-emerald-300 ring-1 ring-emerald-200' : 'border-blue-100'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EBF2FF] text-[#0F3D91] text-xs font-extrabold">
                      <FileText className="w-3.5 h-3.5" />
                      {doc.short}
                    </span>
                    <button
                      onClick={() => toggle(doc.id)}
                      className="text-slate-500 hover:text-emerald-600 transition cursor-pointer"
                      aria-label={`Mark ${doc.name} ready`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Square className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900">{doc.name}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{doc.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1 text-xs">
                  <p><span className="font-bold text-slate-700">Applies to:</span> <span className="text-slate-600">{doc.mandatory}</span></p>
                  <p><span className="font-bold text-slate-700">Validity:</span> <span className="text-slate-600">{doc.validity}</span></p>
                  <p><span className="font-bold text-slate-700">Verify on:</span> <span className="text-blue-700 font-medium">{doc.whereToVerify}</span></p>
                  <p className="text-[11px] font-semibold text-[#0F3D91] pt-1">{doc.legalRef}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

