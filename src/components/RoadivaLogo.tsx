import React from 'react';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  inverted?: boolean;
}

export const RoadivaLogo: React.FC<LogoProps> = ({
  className = '',
  showTagline = false,
  inverted = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <path
          d="M20 2L5 7.8V19.2C5 28.9 11.4 35.8 20 38.5C28.6 35.8 35 28.9 35 19.2V7.8L20 2Z"
          fill={inverted ? '#FFFFFF' : '#0F3D91'}
        />
        <path
          d="M20 5.4L8.2 10V19C8.2 26.8 13.2 32.5 20 34.8C26.8 32.5 31.8 26.8 31.8 19V10L20 5.4Z"
          fill={inverted ? '#0F3D91' : '#1E56C5'}
        />
        {/* Road shape inside shield */}
        <path
          d="M16.2 11H23.8L28 31.2H12L16.2 11Z"
          fill={inverted ? '#EBF2FF' : '#FFFFFF'}
        />
        <path
          d="M19.2 12.6H20.8V16.6H19.2V12.6ZM19.2 19.4H20.8V23.8H19.2V19.4ZM19.2 26.6H20.8V30.4H19.2V26.6Z"
          fill="#0F3D91"
        />
      </svg>
      <div className="leading-tight">
        <span
          className={`block font-extrabold tracking-tight text-xl ${
            inverted ? 'text-white' : 'text-[#0F3D91]'
          }`}
        >
          Roadiva
        </span>
        {showTagline && (
          <span
            className={`block text-[10px] font-semibold uppercase tracking-widest ${
              inverted ? 'text-blue-200' : 'text-blue-600'
            }`}
          >
            Legal Awareness
          </span>
        )}
      </div>
    </div>
  );
};

