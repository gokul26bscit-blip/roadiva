import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ModuleHeaderProps {
  moduleId: string;
  badge: string;
  title: string;
  description: string;
  route: string;
}

export const ModuleHeader: React.FC<ModuleHeaderProps> = ({
  moduleId,
  badge,
  title,
  description,
  route,
}) => {
  const { learning, toggleModuleComplete, trackRecent } = useApp();
  const isCompleted = learning.completedModules.includes(moduleId);

  useEffect(() => {
    trackRecent({ id: moduleId, title, type: badge, route });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId]);

  return (
    <div className="bg-gradient-to-br from-[#0F3D91] via-[#1648A8] to-[#2563EB] text-white">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-10">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-100 hover:text-white mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold tracking-wide mb-3">
              {badge}
            </span>
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">{title}</h1>
            <p className="mt-2.5 text-sm md:text-base text-blue-100 leading-relaxed">{description}</p>
          </div>
          <button
            onClick={() => toggleModuleComplete(moduleId)}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition shrink-0 shadow-sm cursor-pointer ${
              isCompleted
                ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                : 'bg-white text-[#0F3D91] hover:bg-blue-50'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Completed
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" />
                Mark as Completed
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

