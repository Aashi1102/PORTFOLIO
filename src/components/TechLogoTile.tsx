import React, { useState } from 'react';

export type CustomLogoId =
  | 'langchain'
  | 'langgraph'
  | 'mcp'
  | 'crewai'
  | 'chromadb'
  | 'groq'
  | 'router'
  | 'xgboost'
  | 'optuna'
  | 'smote'
  | 'sql'
  | 'statsmodels'
  | 'powerbi'
  | 'uv';

export interface TechLogoSpec {
  name: string;
  shortLabel?: string;
  logoUrl?: string;
  customIcon?: CustomLogoId;
}

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
const SIMPLE = 'https://cdn.simpleicons.org';

const TECH_LOGO_MAP: Record<string, Omit<TechLogoSpec, 'name'>> = {
  python: { logoUrl: `${DEVICON}/python/python-original.svg` },
  sql: { customIcon: 'sql' },
  mysql: { logoUrl: `${DEVICON}/mysql/mysql-original.svg` },
  sqlite: { logoUrl: `${DEVICON}/sqlite/sqlite-original.svg` },
  pandas: { logoUrl: `${SIMPLE}/pandas/C4B5FD` },
  numpy: { logoUrl: `${DEVICON}/numpy/numpy-original.svg` },
  statsmodels: { customIcon: 'statsmodels' },
  'power bi': { customIcon: 'powerbi' },
  'scikit-learn': { logoUrl: `${DEVICON}/scikitlearn/scikitlearn-original.svg` },
  xgboost: { customIcon: 'xgboost' },
  optuna: { customIcon: 'optuna' },
  pytorch: { logoUrl: `${DEVICON}/pytorch/pytorch-original.svg` },
  smotetomek: { shortLabel: 'SMOTE', customIcon: 'smote' },
  smote: { shortLabel: 'SMOTE', customIcon: 'smote' },
  opencv: { logoUrl: `${DEVICON}/opencv/opencv-original.svg` },
  langchain: { customIcon: 'langchain' },
  langgraph: { customIcon: 'langgraph' },
  'mcp sdk': { customIcon: 'mcp' },
  crewai: { customIcon: 'crewai' },
  chromadb: { customIcon: 'chromadb' },
  'groq api': { customIcon: 'groq' },
  'groq llm': { customIcon: 'groq' },
  'semantic router': { shortLabel: 'Sem. Router', customIcon: 'router' },
  fastapi: { logoUrl: `${DEVICON}/fastapi/fastapi-original.svg` },
  flask: { logoUrl: `${SIMPLE}/flask/F8FAFC` },
  'pydantic v2': { shortLabel: 'Pydantic', logoUrl: `${SIMPLE}/pydantic/E92063` },
  pydantic: { logoUrl: `${SIMPLE}/pydantic/E92063` },
  'node.js': { logoUrl: `${DEVICON}/nodejs/nodejs-original.svg` },
  express: { logoUrl: `${SIMPLE}/express/F8FAFC` },
  typescript: { logoUrl: `${DEVICON}/typescript/typescript-original.svg` },
  'react 19': { shortLabel: 'React', logoUrl: `${DEVICON}/react/react-original.svg` },
  react: { logoUrl: `${DEVICON}/react/react-original.svg` },
  docker: { logoUrl: `${DEVICON}/docker/docker-original.svg` },
  render: { logoUrl: `${SIMPLE}/render/46E3B7` },
  streamlit: { logoUrl: `${DEVICON}/streamlit/streamlit-original.svg` },
  mlflow: { logoUrl: `${SIMPLE}/mlflow/38BDF8` },
  uv: { customIcon: 'uv' },
  selenium: { logoUrl: `${DEVICON}/selenium/selenium-original.svg` },
  git: { logoUrl: `${DEVICON}/git/git-original.svg` },
  github: { logoUrl: `${SIMPLE}/github/F8FAFC` },
  'gmail smtp': { shortLabel: 'Gmail', logoUrl: `${SIMPLE}/gmail/EA4335` },
};

export function resolveTechLogo(name: string): TechLogoSpec {
  const entry = TECH_LOGO_MAP[name.trim().toLowerCase()];
  if (!entry) {
    return { name };
  }
  return { name, ...entry };
}

const CustomTechLogo: React.FC<{ icon: CustomLogoId; sizeClass: string }> = ({
  icon,
  sizeClass,
}) => {
  switch (icon) {
    case 'langchain':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-lc" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2DD4BF" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-lc)" fillOpacity="0.14" stroke="url(#logo-lc)" strokeWidth="1.5" />
          <path d="M15.5 24.5L24.5 15.5" stroke="#2DD4BF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12.5 27.5a5 5 0 0 1 0-7.07l3.2-3.2a5 5 0 0 1 7.07 0" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M27.5 12.5a5 5 0 0 1 0 7.07l-3.2 3.2a5 5 0 0 1-7.07 0" stroke="#34D399" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'langgraph':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-lg" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A855F7" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-lg)" fillOpacity="0.14" stroke="url(#logo-lg)" strokeWidth="1.5" />
          <path d="M13.5 18.5L24.5 13M13.5 21.5L24.5 27M27.5 15.5v9" stroke="url(#logo-lg)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="11" cy="20" r="3.5" fill="#A855F7" />
          <circle cx="27.5" cy="12" r="3.5" fill="#38BDF8" />
          <circle cx="27.5" cy="28" r="3.5" fill="#C084FC" />
        </svg>
      );
    case 'mcp':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-mcp" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-mcp)" fillOpacity="0.16" stroke="url(#logo-mcp)" strokeWidth="1.5" />
          <path d="M10 25V13.5a3 3 0 0 1 5.6-1.5L20 19.5l4.4-7.5A3 3 0 0 1 30 13.5V25" stroke="url(#logo-mcp)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="10" cy="26.5" r="2.2" fill="#38BDF8" />
          <circle cx="20" cy="26.5" r="2.2" fill="#C084FC" />
          <circle cx="30" cy="26.5" r="2.2" fill="#22D3EE" />
        </svg>
      );
    case 'crewai':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-crew" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FB7185" />
              <stop offset="1" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-crew)" fillOpacity="0.15" stroke="url(#logo-crew)" strokeWidth="1.5" />
          <path d="M20 14.5L13 26h14l-7-11.5z" stroke="url(#logo-crew)" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="20" cy="12" r="3.4" fill="#FB7185" />
          <circle cx="12.5" cy="26.5" r="3" fill="#C084FC" />
          <circle cx="27.5" cy="26.5" r="3" fill="#38BDF8" />
        </svg>
      );
    case 'chromadb':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="10" fill="#1E1B4B" fillOpacity="0.55" stroke="#818CF8" strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="16.5" cy="20" r="7.5" stroke="#FBBF24" strokeWidth="2.8" />
          <circle cx="23.5" cy="20" r="7.5" stroke="#38BDF8" strokeWidth="2.8" />
          <circle cx="20" cy="20" r="3.2" fill="#F43F5E" />
        </svg>
      );
    case 'groq':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-groq" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FB923C" />
              <stop offset="1" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-groq)" fillOpacity="0.16" stroke="url(#logo-groq)" strokeWidth="1.5" />
          <path d="M22.5 8.5L11.5 21.5h8l-2 10 11-13h-8l2-10z" fill="url(#logo-groq)" />
        </svg>
      );
    case 'router':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-sr" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22D3EE" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-sr)" fillOpacity="0.15" stroke="url(#logo-sr)" strokeWidth="1.5" />
          <path d="M11 20h7l9-8M18 20l9 8M18 20h9" stroke="url(#logo-sr)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="10.5" cy="20" r="2.8" fill="#22D3EE" />
          <circle cx="28.5" cy="12" r="2.5" fill="#A855F7" />
          <circle cx="28.5" cy="20" r="2.5" fill="#38BDF8" />
          <circle cx="28.5" cy="28" r="2.5" fill="#C084FC" />
        </svg>
      );
    case 'xgboost':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-xgb" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-xgb)" fillOpacity="0.18" stroke="url(#logo-xgb)" strokeWidth="1.5" />
          <text
            x="20"
            y="25.5"
            textAnchor="middle"
            fill="#7DD3FC"
            fontFamily="JetBrains Mono, monospace"
            fontSize="15"
            fontWeight="800"
            letterSpacing="-0.5"
          >
            XG
          </text>
        </svg>
      );
    case 'optuna':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-opt" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="1" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-opt)" fillOpacity="0.15" stroke="url(#logo-opt)" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="10.5" stroke="url(#logo-opt)" strokeWidth="2.3" strokeDasharray="5 3" />
          <circle cx="20" cy="20" r="4.5" fill="url(#logo-opt)" />
          <path d="M20 7.5v3M20 29.5v3M7.5 20h3M29.5 20h3" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'smote':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-smote" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22D3EE" />
              <stop offset="1" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-smote)" fillOpacity="0.15" stroke="url(#logo-smote)" strokeWidth="1.5" />
          <path d="M12.5 27.5l15-15" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="3 3" strokeLinecap="round" />
          <circle cx="12.5" cy="27.5" r="3.5" fill="#22D3EE" />
          <circle cx="20" cy="20" r="3.8" fill="#A855F7" stroke="#F8FAFC" strokeWidth="1.2" />
          <circle cx="27.5" cy="12.5" r="3.5" fill="#38BDF8" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-sql" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#818CF8" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-sql)" fillOpacity="0.15" stroke="url(#logo-sql)" strokeWidth="1.5" />
          <ellipse cx="20" cy="12.5" rx="9" ry="3.5" stroke="#38BDF8" strokeWidth="2" />
          <path d="M11 12.5v15c0 1.93 4.03 3.5 9 3.5s9-1.57 9-3.5v-15" stroke="#38BDF8" strokeWidth="2" />
          <text
            x="20"
            y="24.5"
            textAnchor="middle"
            fill="#E0F2FE"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8.5"
            fontWeight="800"
          >
            SQL
          </text>
        </svg>
      );
    case 'statsmodels':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-sm" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C084FC" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-sm)" fillOpacity="0.15" stroke="url(#logo-sm)" strokeWidth="1.5" />
          <path d="M8 29h24" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9.5 27C14 27 15.5 11.5 20 11.5S26 27 30.5 27" stroke="url(#logo-sm)" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="20" cy="11.5" r="2.2" fill="#38BDF8" />
        </svg>
      );
    case 'powerbi':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="34" height="34" rx="10" fill="#F59E0B" fillOpacity="0.14" stroke="#FBBF24" strokeOpacity="0.55" strokeWidth="1.5" />
          <rect x="10.5" y="21" width="5" height="9.5" rx="1.5" fill="#FDE68A" />
          <rect x="17.5" y="15.5" width="5" height="15" rx="1.5" fill="#FBBF24" />
          <rect x="24.5" y="9.5" width="5" height="21" rx="1.5" fill="#F59E0B" />
        </svg>
      );
    case 'uv':
      return (
        <svg viewBox="0 0 40 40" className={sizeClass} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="logo-uv" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E879F9" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="34" height="34" rx="10" fill="url(#logo-uv)" fillOpacity="0.18" stroke="url(#logo-uv)" strokeWidth="1.5" />
          <text
            x="20"
            y="25.5"
            textAnchor="middle"
            fill="#F0ABFC"
            fontFamily="JetBrains Mono, monospace"
            fontSize="16"
            fontWeight="800"
          >
            uv
          </text>
        </svg>
      );
  }
};

interface TechLogoTileProps {
  name: string;
  size?: 'md' | 'sm';
  showCaption?: boolean;
}

export const TechLogoTile: React.FC<TechLogoTileProps> = ({
  name,
  size = 'md',
  showCaption = size === 'md',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const spec = resolveTechLogo(name);

  const initials = spec.name
    .split(/[\s.-]+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const isSmall = size === 'sm';
  const tileSizeClass = isSmall
    ? 'w-9 h-9 rounded-xl'
    : 'w-16 h-16 rounded-2xl';
  const logoSizeClass = isSmall ? 'w-5 h-5' : 'w-10 h-10';
  const fallbackTextClass = isSmall ? 'text-[10px]' : 'text-xs';

  return (
    <div className="group/tile relative inline-flex flex-col items-center">
      {/* Sleek Floating Hover Tooltip Above Logo */}
      <div
        role="tooltip"
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-30 opacity-0 translate-y-1 group-hover/tile:opacity-100 group-hover/tile:translate-y-0 group-focus-within/tile:opacity-100 group-focus-within/tile:translate-y-0 transition-all duration-150 whitespace-nowrap"
      >
        <span className="inline-block px-2.5 py-1 rounded-lg bg-[#090A1A]/95 border border-cyan-400/50 type-tech-label text-[#F8FAFC] shadow-[0_4px_18px_rgba(34,211,238,0.28)]">
          {spec.name}
        </span>
      </div>

      {/* Glowing Dark Logo Tile */}
      <div
        tabIndex={0}
        aria-label={spec.name}
        className={`${tileSizeClass} bg-[#0D0E22]/85 border border-purple-500/25 flex items-center justify-center transition-all duration-200 hover:border-cyan-400/70 hover:scale-110 hover:shadow-[0_0_20px_rgba(56,189,248,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]`}
      >
        {spec.logoUrl && !imgFailed ? (
          <img
            src={spec.logoUrl}
            alt={spec.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className={`${logoSizeClass} object-contain select-none`}
          />
        ) : spec.customIcon ? (
          <CustomTechLogo icon={spec.customIcon} sizeClass={logoSizeClass} />
        ) : (
          <span
            className={`${logoSizeClass} rounded-lg bg-gradient-to-br from-[#A855F7]/25 to-[#22D3EE]/25 border border-purple-400/40 flex items-center justify-center font-mono ${fallbackTextClass} font-medium text-[#E2E8F0]`}
          >
            {initials}
          </span>
        )}
      </div>

      {/* Subtle Scannable Caption Underneath */}
      {showCaption && (
        <span
          className={`mt-1.5 font-mono font-medium text-slate-400 group-hover/tile:text-cyan-300 transition-colors text-center leading-tight truncate ${
            isSmall ? 'text-[10.5px] max-w-[58px]' : 'text-[11.5px] max-w-[76px]'
          }`}
        >
          {spec.shortLabel ?? spec.name}
        </span>
      )}
    </div>
  );
};
