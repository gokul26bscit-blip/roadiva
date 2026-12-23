import React from 'react';

interface Props {
  signId: string;
  size?: number;
  className?: string;
}

const RED = '#D32F2F';
const BLUE = '#0F4DA8';
const DARK = '#111827';

export const TrafficSignSvg: React.FC<Props> = ({ signId, size = 100, className = '' }) => {
  const renderSign = () => {
    switch (signId) {
      case 'stop':
        return (
          <>
            <polygon
              points="30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30"
              fill={RED}
              stroke="#FFFFFF"
              strokeWidth="4"
            />
            <polygon
              points="31,9 69,9 91,31 91,69 69,91 31,91 9,69 9,31"
              fill="none"
              stroke={RED}
              strokeWidth="2"
            />
            <text x="50" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800" fontFamily="sans-serif">
              STOP
            </text>
          </>
        );

      case 'give-way':
        return (
          <>
            <polygon points="8,14 92,14 50,88" fill="#FFFFFF" stroke={RED} strokeWidth="9" strokeLinejoin="round" />
            <text x="50" y="40" textAnchor="middle" fill={DARK} fontSize="10" fontWeight="800" fontFamily="sans-serif">
              GIVE
            </text>
            <text x="50" y="52" textAnchor="middle" fill={DARK} fontSize="10" fontWeight="800" fontFamily="sans-serif">
              WAY
            </text>
          </>
        );

      case 'no-entry':
        return (
          <>
            <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke={RED} strokeWidth="9" />
            <line x1="20" y1="50" x2="80" y2="50" stroke={RED} strokeWidth="14" strokeLinecap="butt" />
          </>
        );

      case 'no-u-turn':
        return (
          <>
            <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke={RED} strokeWidth="9" />
            <path d="M62 72 V42 C62 32 56 26 48 26 C40 26 34 32 34 42 V58" fill="none" stroke={DARK} strokeWidth="7" strokeLinecap="round" />
            <polygon points="24,52 44,52 34,68" fill={DARK} />
            <line x1="21" y1="21" x2="79" y2="79" stroke={RED} strokeWidth="8" />
          </>
        );

      case 'speed-limit-50':
        return (
          <>
            <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke={RED} strokeWidth="9" />
            <text x="50" y="61" textAnchor="middle" fill={DARK} fontSize="34" fontWeight="800" fontFamily="sans-serif">
              50
            </text>
          </>
        );

      case 'horn-prohibited':
        return (
          <>
            <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke={RED} strokeWidth="9" />
            <path d="M26 52 H44 L66 36 V64 L44 48" fill={DARK} />
            <rect x="24" y="47" width="8" height="10" rx="2" fill={DARK} />
            <circle cx="48" cy="60" r="5" fill="none" stroke={DARK} strokeWidth="3" />
            <line x1="21" y1="21" x2="79" y2="79" stroke={RED} strokeWidth="8" />
          </>
        );

      case 'no-parking':
        return (
          <>
            <circle cx="50" cy="50" r="42" fill={BLUE} stroke={RED} strokeWidth="9" />
            <text x="50" y="65" textAnchor="middle" fill="#FFFFFF" fontSize="44" fontWeight="800" fontFamily="sans-serif">
              P
            </text>
            <line x1="21" y1="21" x2="79" y2="79" stroke={RED} strokeWidth="8" />
          </>
        );

      case 'no-stopping':
        return (
          <>
            <circle cx="50" cy="50" r="42" fill={BLUE} stroke={RED} strokeWidth="9" />
            <line x1="21" y1="21" x2="79" y2="79" stroke={RED} strokeWidth="9" />
            <line x1="79" y1="21" x2="21" y2="79" stroke={RED} strokeWidth="9" />
          </>
        );

      case 'one-way':
        return (
          <>
            <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke={RED} strokeWidth="9" />
            <line x1="36" y1="70" x2="36" y2="30" stroke={DARK} strokeWidth="6" />
            <polygon points="36,20 27,36 45,36" fill={DARK} />
            <line x1="64" y1="30" x2="64" y2="70" stroke={DARK} strokeWidth="6" />
            <polygon points="64,80 55,64 73,64" fill={DARK} />
            <line x1="50" y1="20" x2="78" y2="78" stroke={RED} strokeWidth="6" />
          </>
        );

      case 'compulsory-left':
        return (
          <>
            <circle cx="50" cy="50" r="43" fill={BLUE} />
            <path d="M58 76 V48 C58 40 53 36 45 36 H34" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
            <polygon points="18,36 40,22 40,50" fill="#FFFFFF" />
          </>
        );

      // WARNING SIGNS
      case 'school-ahead':
        return (
          <>
            <polygon points="50,10 92,84 8,84" fill="#FFFFFF" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
            <circle cx="42" cy="48" r="5" fill={DARK} />
            <path d="M42 54 V66 L36 76 M42 66 L48 76 M35 58 L50 58" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
            <circle cx="58" cy="53" r="4" fill={DARK} />
            <path d="M58 58 V68 L53 76 M58 68 L63 76 M52 62 L64 62" stroke={DARK} strokeWidth="3.5" strokeLinecap="round" />
          </>
        );

      case 'pedestrian-crossing':
        return (
          <>
            <polygon points="50,10 92,84 8,84" fill="#FFFFFF" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
            <circle cx="47" cy="41" r="4.5" fill={DARK} />
            <path d="M47 46 L44 59 L37 70 M44 59 L55 70 M38 52 L56 54" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
            <line x1="25" y1="76" x2="75" y2="76" stroke={DARK} strokeWidth="4" strokeDasharray="6 4" />
          </>
        );

      case 'sharp-left-curve':
        return (
          <>
            <polygon points="50,10 92,84 8,84" fill="#FFFFFF" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
            <path d="M62 76 V56 C62 49 57 46 50 46 H40" fill="none" stroke={DARK} strokeWidth="7" strokeLinecap="round" />
            <polygon points="28,46 43,36 43,56" fill={DARK} />
          </>
        );

      case 'speed-breaker':
        return (
          <>
            <polygon points="50,10 92,84 8,84" fill="#FFFFFF" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
            <path d="M22 74 H34 Q50 46 66 74 H78" fill={DARK} />
          </>
        );

      case 'narrow-road':
        return (
          <>
            <polygon points="50,10 92,84 8,84" fill="#FFFFFF" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
            <path d="M35 76 L35 60 L43 44 L43 34 M65 76 L65 60 L57 44 L57 34" fill="none" stroke={DARK} strokeWidth="5.5" strokeLinecap="round" />
          </>
        );

      case 'railway-crossing':
        return (
          <>
            <polygon points="50,10 92,84 8,84" fill="#FFFFFF" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
            <line x1="24" y1="58" x2="76" y2="58" stroke={DARK} strokeWidth="4" />
            <line x1="24" y1="70" x2="76" y2="70" stroke={DARK} strokeWidth="4" />
            <line x1="32" y1="50" x2="32" y2="74" stroke={DARK} strokeWidth="4" />
            <line x1="44" y1="50" x2="44" y2="74" stroke={DARK} strokeWidth="4" />
            <line x1="56" y1="50" x2="56" y2="74" stroke={DARK} strokeWidth="4" />
            <line x1="68" y1="50" x2="68" y2="74" stroke={DARK} strokeWidth="4" />
          </>
        );

      case 'men-at-work':
        return (
          <>
            <polygon points="50,10 92,84 8,84" fill="#FFFFFF" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
            <circle cx="43" cy="44" r="4.5" fill={DARK} />
            <path d="M43 49 L41 64 L36 74 M41 64 L48 74 M42 54 L57 62" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
            <path d="M54 74 Q64 58 72 74 Z" fill={DARK} />
          </>
        );

      case 'slippery-road':
        return (
          <>
            <polygon points="50,10 92,84 8,84" fill="#FFFFFF" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
            <rect x="36" y="42" width="28" height="14" rx="4" fill={DARK} transform="rotate(-12 50 49)" />
            <circle cx="40" cy="56" r="4" fill={DARK} />
            <circle cx="60" cy="51" r="4" fill={DARK} />
            <path d="M33 62 Q42 66 36 72 Q30 76 42 78 M56 59 Q66 64 58 70 Q52 74 64 78" fill="none" stroke={DARK} strokeWidth="3.5" strokeLinecap="round" />
          </>
        );

      // INFORMATORY SIGNS
      case 'hospital':
        return (
          <>
            <rect x="8" y="8" width="84" height="84" rx="8" fill={BLUE} />
            <rect x="18" y="18" width="64" height="64" rx="4" fill="#FFFFFF" />
            <rect x="44" y="25" width="12" height="28" fill={RED} />
            <rect x="36" y="33" width="28" height="12" fill={RED} />
            <rect x="26" y="61" width="48" height="8" rx="2" fill={DARK} />
            <rect x="26" y="55" width="6" height="18" fill={DARK} />
            <rect x="68" y="59" width="6" height="14" fill={DARK} />
            <circle cx="38" cy="56" r="4" fill={DARK} />
          </>
        );

      case 'petrol-pump':
        return (
          <>
            <rect x="8" y="8" width="84" height="84" rx="8" fill={BLUE} />
            <rect x="18" y="18" width="64" height="64" rx="4" fill="#FFFFFF" />
            <rect x="32" y="28" width="28" height="44" rx="3" fill={DARK} />
            <rect x="37" y="34" width="18" height="12" fill="#FFFFFF" />
            <path d="M60 36 H68 V60 C68 64 64 66 60 66" fill="none" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
            <rect x="28" y="69" width="36" height="5" fill={DARK} />
          </>
        );

      case 'parking-allowed':
        return (
          <>
            <rect x="8" y="8" width="84" height="84" rx="8" fill={BLUE} />
            <text x="50" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="58" fontWeight="800" fontFamily="sans-serif">
              P
            </text>
          </>
        );

      case 'first-aid':
        return (
          <>
            <rect x="8" y="8" width="84" height="84" rx="8" fill={BLUE} />
            <rect x="18" y="18" width="64" height="64" rx="4" fill="#FFFFFF" />
            <rect x="42" y="26" width="16" height="48" fill={RED} />
            <rect x="26" y="42" width="48" height="16" fill={RED} />
          </>
        );

      case 'eating-place':
        return (
          <>
            <rect x="8" y="8" width="84" height="84" rx="8" fill={BLUE} />
            <rect x="18" y="18" width="64" height="64" rx="4" fill="#FFFFFF" />
            <path d="M35 28 V48 M41 28 V48 M47 28 V48 M41 48 V73" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
            <path d="M62 28 C56 28 56 48 62 48 V73 M62 28 C68 28 68 48 62 48" stroke={DARK} strokeWidth="4" fill={DARK} strokeLinecap="round" />
          </>
        );

      case 'pedestrian-subway':
        return (
          <>
            <rect x="8" y="8" width="84" height="84" rx="8" fill={BLUE} />
            <rect x="18" y="18" width="64" height="64" rx="4" fill="#FFFFFF" />
            <path d="M26 30 H44 V42 H56 V54 H68 V66 H74" fill="none" stroke={DARK} strokeWidth="5" />
            <circle cx="48" cy="27" r="4" fill={DARK} />
            <path d="M48 32 V42 L43 49 M48 42 L53 49" stroke={DARK} strokeWidth="3.5" strokeLinecap="round" />
          </>
        );

      case 'rest-area':
        return (
          <>
            <rect x="8" y="8" width="84" height="84" rx="8" fill={BLUE} />
            <rect x="18" y="18" width="64" height="64" rx="4" fill="#FFFFFF" />
            <rect x="26" y="42" width="6" height="30" fill={DARK} />
            <rect x="68" y="50" width="6" height="22" fill={DARK} />
            <rect x="26" y="54" width="48" height="9" fill={DARK} />
            <circle cx="38" cy="47" r="5" fill={DARK} />
          </>
        );

      case 'telephone':
        return (
          <>
            <rect x="8" y="8" width="84" height="84" rx="8" fill={BLUE} />
            <rect x="18" y="18" width="64" height="64" rx="4" fill="#FFFFFF" />
            <path d="M35 30 C28 38 30 56 44 66 C56 74 68 72 72 64 L62 55 L54 60 C48 56 44 52 40 46 L46 38 Z" fill={DARK} />
          </>
        );

      default:
        return (
          <>
            <rect x="8" y="8" width="84" height="84" rx="12" fill="#EBF2FF" stroke={BLUE} strokeWidth="4" />
            <text x="50" y="56" textAnchor="middle" fill={BLUE} fontSize="14" fontWeight="700">
              SIGN
            </text>
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Traffic sign ${signId}`}
    >
      {renderSign()}
    </svg>
  );
};

