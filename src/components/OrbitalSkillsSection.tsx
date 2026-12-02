import React, { useState } from 'react';
import {
  Brain,
  Code2,
  Cloud,
  Database,
  BarChart3,
  Layers,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { Reveal } from './Reveal';
import { TechLogoTile } from './TechLogoTile';

type StackDomainId = 'genai' | 'ml' | 'data' | 'dev' | 'deployment';

type OrbitNodeId =
  | 'genai'
  | 'backend'
  | 'deployment'
  | 'devapps'
  | 'data'
  | 'ml';

type NodeAccent = 'purple' | 'blue' | 'emerald' | 'cyan';

interface StackDomainConfig {
  id: StackDomainId;
  title: string;
  accent: NodeAccent;
  Icon: React.ComponentType<{ className?: string }>;
  skills: string[];
}

interface OrbitNodeConfig {
  id: OrbitNodeId;
  domainId: StackDomainId;
  labelLines: string[];
  accent: NodeAccent;
  /** Coordinates in 500x470 SVG viewBox centered at (250, 222), R=158, rDot=98 */
  cx: number;
  cy: number;
  jx: number;
  jy: number;
  Icon: React.ComponentType<{ className?: string }>;
}

interface PipelineStageConfig {
  id: string;
  domainId: StackDomainId;
  title: string;
  subtitle: string;
  Icon: React.ComponentType<{ className?: string }>;
  cardBorder: string;
  cardBg: string;
  iconColor: string;
  glowShadow: string;
}

const STACK_DOMAINS: StackDomainConfig[] = [
  {
    id: 'genai',
    title: 'Generative AI & Agents',
    accent: 'purple',
    Icon: Brain,
    skills: [
      'LangChain',
      'LangGraph',
      'MCP SDK',
      'CrewAI',
      'ChromaDB',
      'Groq API',
      'Semantic Router',
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning & Tuning',
    accent: 'cyan',
    Icon: BarChart3,
    skills: [
      'Scikit-learn',
      'XGBoost',
      'Optuna',
      'PyTorch',
      'SMOTETomek',
      'OpenCV',
    ],
  },
  {
    id: 'data',
    title: 'Data & Analytics',
    accent: 'cyan',
    Icon: Database,
    skills: [
      'Python',
      'SQL',
      'Pandas',
      'NumPy',
      'Statsmodels',
      'Power BI',
      'MySQL',
      'SQLite',
    ],
  },
  {
    id: 'dev',
    title: 'Dev & Applications',
    accent: 'purple',
    Icon: Code2,
    skills: [
      'FastAPI',
      'Flask',
      'Pydantic v2',
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment & MLOps',
    accent: 'emerald',
    Icon: Cloud,
    skills: [
      'Docker',
      'Render',
      'Streamlit',
      'MLflow',
      'uv',
      'Selenium',
      'Git',
      'GitHub',
    ],
  },
];

// Symmetric 6-node hexagon around (250, 222) at R = 158, junction dots at r = 98
const ORBIT_NODES: OrbitNodeConfig[] = [
  {
    id: 'genai',
    domainId: 'genai',
    labelLines: ['Generative AI'],
    accent: 'purple',
    cx: 250,
    cy: 64,
    jx: 250,
    jy: 124,
    Icon: Brain,
  },
  {
    id: 'backend',
    domainId: 'dev',
    labelLines: ['Backend & APIs'],
    accent: 'blue',
    cx: 387,
    cy: 143,
    jx: 335,
    jy: 173,
    Icon: Code2,
  },
  {
    id: 'deployment',
    domainId: 'deployment',
    labelLines: ['Deployment'],
    accent: 'emerald',
    cx: 387,
    cy: 301,
    jx: 335,
    jy: 271,
    Icon: Cloud,
  },
  {
    id: 'devapps',
    domainId: 'dev',
    labelLines: ['Dev &', 'Applications'],
    accent: 'purple',
    cx: 250,
    cy: 380,
    jx: 250,
    jy: 320,
    Icon: Layers,
  },
  {
    id: 'data',
    domainId: 'data',
    labelLines: ['Data &', 'Analytics'],
    accent: 'cyan',
    cx: 113,
    cy: 301,
    jx: 165,
    jy: 271,
    Icon: Database,
  },
  {
    id: 'ml',
    domainId: 'ml',
    labelLines: ['Machine', 'Learning'],
    accent: 'cyan',
    cx: 113,
    cy: 143,
    jx: 165,
    jy: 173,
    Icon: BarChart3,
  },
];

const PIPELINE_STAGES: PipelineStageConfig[] = [
  {
    id: 'stage-data',
    domainId: 'data',
    title: 'Data',
    subtitle: 'Collect • Clean • Prepare',
    Icon: Database,
    cardBorder: 'border-sky-400/50 hover:border-sky-300/80',
    cardBg: 'from-sky-500/18 via-[#0B1026]/95 to-[#090B1C]',
    iconColor: 'text-[#38BDF8]',
    glowShadow: 'shadow-[0_0_24px_rgba(56,189,248,0.16)]',
  },
  {
    id: 'stage-build',
    domainId: 'ml',
    title: 'Build',
    subtitle: 'Train • Tune • Optimize',
    Icon: Brain,
    cardBorder: 'border-purple-400/50 hover:border-purple-300/80',
    cardBg: 'from-purple-500/18 via-[#120D2A]/95 to-[#090B1C]',
    iconColor: 'text-[#C084FC]',
    glowShadow: 'shadow-[0_0_24px_rgba(168,85,247,0.18)]',
  },
  {
    id: 'stage-augment',
    domainId: 'genai',
    title: 'Augment',
    subtitle: 'RAG • Agents • MCP',
    Icon: Layers,
    cardBorder: 'border-violet-400/50 hover:border-violet-300/80',
    cardBg: 'from-violet-500/18 via-[#110E2D]/95 to-[#090B1C]',
    iconColor: 'text-[#A78BFA]',
    glowShadow: 'shadow-[0_0_24px_rgba(139,92,246,0.18)]',
  },
  {
    id: 'stage-apps',
    domainId: 'dev',
    title: 'Build Apps',
    subtitle: 'APIs • UI • Integration',
    Icon: Code2,
    cardBorder: 'border-amber-400/45 hover:border-amber-300/80',
    cardBg: 'from-amber-500/16 via-[#1B1322]/95 to-[#090B1C]',
    iconColor: 'text-[#FBBF24]',
    glowShadow: 'shadow-[0_0_24px_rgba(251,191,36,0.13)]',
  },
  {
    id: 'stage-deploy',
    domainId: 'deployment',
    title: 'Deploy',
    subtitle: 'Docker • Render • MLflow',
    Icon: Cloud,
    cardBorder: 'border-emerald-400/45 hover:border-emerald-300/80',
    cardBg: 'from-emerald-500/18 via-[#0A1A26]/95 to-[#090B1C]',
    iconColor: 'text-[#2DD4BF]',
    glowShadow: 'shadow-[0_0_24px_rgba(45,212,191,0.16)]',
  },
];

const ACCENT_STYLES: Record<
  NodeAccent,
  {
    ringIdle: string;
    ringActive: string;
    iconText: string;
    dotColor: string;
    spokeColor: string;
  }
> = {
  purple: {
    ringIdle:
      'border-[#A855F7]/75 bg-[#120E2C]/95 text-[#C084FC] shadow-[0_0_20px_rgba(168,85,247,0.32)]',
    ringActive:
      'border-[#D8B4FE] bg-[#1E1348] text-white shadow-[0_0_32px_rgba(168,85,247,0.7)] scale-110',
    iconText: 'text-[#C084FC]',
    dotColor: '#A855F7',
    spokeColor: 'rgba(168, 85, 247, 0.7)',
  },
  blue: {
    ringIdle:
      'border-[#38BDF8]/75 bg-[#0C1530]/95 text-[#60A5FA] shadow-[0_0_20px_rgba(59,130,246,0.32)]',
    ringActive:
      'border-[#7DD3FC] bg-[#10224A] text-white shadow-[0_0_32px_rgba(56,189,248,0.68)] scale-110',
    iconText: 'text-[#60A5FA]',
    dotColor: '#38BDF8',
    spokeColor: 'rgba(56, 189, 248, 0.7)',
  },
  emerald: {
    ringIdle:
      'border-[#2DD4BF]/75 bg-[#091D29]/95 text-[#2DD4BF] shadow-[0_0_20px_rgba(45,212,191,0.3)]',
    ringActive:
      'border-[#5EEAD4] bg-[#0D2B38] text-white shadow-[0_0_32px_rgba(45,212,191,0.68)] scale-110',
    iconText: 'text-[#2DD4BF]',
    dotColor: '#2DD4BF',
    spokeColor: 'rgba(45, 212, 191, 0.7)',
  },
  cyan: {
    ringIdle:
      'border-[#22D3EE]/75 bg-[#0A1B2E]/95 text-[#22D3EE] shadow-[0_0_20px_rgba(34,211,238,0.3)]',
    ringActive:
      'border-[#67E8F9] bg-[#0E2A42] text-white shadow-[0_0_32px_rgba(34,211,238,0.68)] scale-110',
    iconText: 'text-[#22D3EE]',
    dotColor: '#22D3EE',
    spokeColor: 'rgba(34, 211, 238, 0.7)',
  },
};

export const OrbitalSkillsSection: React.FC = () => {
  const [activeDomainId, setActiveDomainId] = useState<StackDomainId>('genai');

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#060612] border-b border-purple-500/20 py-20 sm:py-24"
    >
      {/* Cosmic Radial Ambient Glows & Subtle Corner Circuit Lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 -left-24 w-[440px] h-[340px] rounded-full bg-[#7C3AED]/18 blur-[120px]" />
        <div className="absolute -top-20 right-0 w-[380px] h-[300px] rounded-full bg-[#2563EB]/12 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[480px] h-[260px] rounded-full bg-[#8B5CF6]/10 blur-[120px]" />

        <svg
          className="absolute inset-0 w-full h-full opacity-[0.22]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M0 190 H90 L135 145 H220" stroke="#8B5CF6" strokeWidth="1" />
          <circle cx="220" cy="145" r="2.5" fill="#A855F7" />
          <path d="M1440 165 H1330 L1275 220 H1190" stroke="#38BDF8" strokeWidth="1" />
          <circle cx="1190" cy="220" r="2.5" fill="#22D3EE" />
          <path d="M0 720 H110 L155 675" stroke="#38BDF8" strokeWidth="0.9" />
          <path d="M1440 740 H1310 L1260 690" stroke="#A855F7" strokeWidth="0.9" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Centered Header Block */}
          <div className="text-center max-w-3xl mx-auto">
            {/* Flanking Lines + Technical Skills Pill */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
              <div className="hidden sm:flex items-center">
                <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#A855F7]/70" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7]" />
              </div>

              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D0F24]/90 border border-purple-500/35 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <Code2 className="w-3.5 h-3.5 text-[#A855F7]" aria-hidden="true" />
                <span className="type-section-label text-[#E2E8F0] uppercase">
                  Technical Skills
                </span>
              </span>

              <div className="hidden sm:flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7]" />
                <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#A855F7]/70" />
              </div>
            </div>

            {/* Gradient Title with Glowing Underline beneath "Toolkit" */}
            <h2 className="type-section-heading text-[#F8FAFC]">
              My{' '}
              <span className="bg-gradient-to-r from-[#22D3EE] via-[#60A5FA] to-[#C084FC] bg-clip-text text-transparent">
                AI &amp; Engineering
              </span>{' '}
              <span className="relative inline-block">
                Toolkit
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 14"
                  fill="none"
                  className="absolute left-0 -bottom-2 w-full h-3 overflow-visible"
                >
                  <defs>
                    <linearGradient id="toolkit-underline" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#A855F7" />
                      <stop offset="55%" stopColor="#EC4899" />
                      <stop offset="100%" stopColor="#C084FC" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M3 10.5C45 3.5 128 2.5 177 8.5"
                    stroke="url(#toolkit-underline)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-4 type-section-desc text-[#94A3B8]">
              The technologies I use to go from data{' '}
              <span className="text-[#CBD5E1]" aria-hidden="true">→</span>{' '}
              intelligent models{' '}
              <span className="text-[#CBD5E1]" aria-hidden="true">→</span>{' '}
              real-world AI applications.
            </p>
          </div>

          {/* Main Showcase Container: Left Orbital Diagram + Right Explore the Stack */}
          <div className="mt-10 rounded-3xl border border-purple-500/30 bg-[#090B1E]/90 backdrop-blur-md p-5 sm:p-8 shadow-[0_0_60px_rgba(139,92,246,0.14)] relative">
            {/* Subtle top-bottom edge glow accent inside showcase container */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
              {/* Left Column: 6-Node Hexagonal Orbital Diagram */}
              <div className="lg:col-span-6 flex items-center justify-center relative lg:pr-6">
                <div className="relative w-full max-w-[440px] aspect-[500/470]">
                  {/* Core radial glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-[#7C3AED]/25 blur-3xl"
                  />

                  {/* SVG Orbit Rings, Radial Spokes & Midpoint Glowing Dots */}
                  <svg
                    viewBox="0 0 500 470"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    {/* Outer faint orbit ring */}
                    <circle
                      cx="250"
                      cy="222"
                      r="158"
                      fill="none"
                      stroke="rgba(139, 92, 246, 0.22)"
                      strokeWidth="1.1"
                    />
                    {/* Inner faint orbit ring */}
                    <circle
                      cx="250"
                      cy="222"
                      r="98"
                      fill="none"
                      stroke="rgba(56, 189, 248, 0.16)"
                      strokeWidth="1.1"
                    />

                    {/* Spokes and Glowing Junction Dots */}
                    {ORBIT_NODES.map((node) => {
                      const isActive = node.domainId === activeDomainId;
                      const style = ACCENT_STYLES[node.accent];
                      return (
                        <g key={node.id}>
                          <line
                            x1="250"
                            y1="222"
                            x2={node.cx}
                            y2={node.cy}
                            stroke={
                              isActive
                                ? style.spokeColor
                                : 'rgba(139, 92, 246, 0.26)'
                            }
                            strokeWidth={isActive ? '2' : '1.15'}
                          />
                          {/* Soft glow halo around junction dot */}
                          <circle
                            cx={node.jx}
                            cy={node.jy}
                            r={isActive ? '9' : '6.5'}
                            fill={style.dotColor}
                            fillOpacity={isActive ? '0.32' : '0.18'}
                          />
                          {/* Bright core junction dot */}
                          <circle
                            cx={node.jx}
                            cy={node.jy}
                            r={isActive ? '4.2' : '3.2'}
                            fill={style.dotColor}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Center Glowing Core Orb */}
                  <div
                    style={{ left: '50%', top: `${(222 / 470) * 100}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[#231757] via-[#13143C] to-[#0B0E26] border-2 border-[#A855F7]/85 shadow-[0_0_45px_rgba(139,92,246,0.6),inset_0_0_24px_rgba(56,189,248,0.22)] flex flex-col items-center justify-center text-center px-2"
                  >
                    <Brain
                      className="w-7 h-7 sm:w-8 sm:h-8 text-[#93C5FD] drop-shadow-[0_0_10px_rgba(147,197,253,0.65)]"
                      aria-hidden="true"
                    />
                    <span className="mt-1.5 font-display text-[11px] sm:text-xs font-semibold tracking-[-0.01em] text-[#F8FAFC] leading-tight">
                      AI/ML
                      <br />
                      Engineer
                    </span>
                  </div>

                  {/* 6 Orbiting Interactive Nodes */}
                  {ORBIT_NODES.map((node) => {
                    const isActive = node.domainId === activeDomainId;
                    const NodeIcon = node.Icon;
                    const accentStyle = ACCENT_STYLES[node.accent];
                    const leftPct = `${(node.cx / 500) * 100}%`;
                    const topPct = `${(node.cy / 470) * 100}%`;

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveDomainId(node.domainId)}
                        onMouseEnter={() => setActiveDomainId(node.domainId)}
                        aria-pressed={isActive}
                        style={{ left: leftPct, top: topPct }}
                        className="group absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center cursor-pointer focus-visible:outline-none"
                      >
                        <span
                          className={`w-11 h-11 sm:w-[54px] sm:h-[54px] rounded-full border-[1.5px] flex items-center justify-center transition-all duration-200 ${
                            isActive
                              ? accentStyle.ringActive
                              : `${accentStyle.ringIdle} group-hover:scale-105`
                          }`}
                        >
                          <NodeIcon className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
                        </span>
                        <span
                          className={`mt-1.5 font-display text-[10px] sm:text-[11.5px] font-semibold text-center leading-tight whitespace-nowrap transition-colors ${
                            isActive
                              ? 'text-[#F8FAFC]'
                              : 'text-[#CBD5E1] group-hover:text-[#F8FAFC]'
                          }`}
                        >
                          {node.labelLines.map((line, i) => (
                            <React.Fragment key={line}>
                              {i > 0 && <br />}
                              {line}
                            </React.Fragment>
                          ))}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Vertical Glowing Divider + Explore the Stack */}
              <div className="lg:col-span-6 relative lg:pl-9">
                {/* Vertical glowing separator line on desktop */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute left-0 top-3 bottom-3 w-px bg-gradient-to-b from-transparent via-purple-500/45 to-transparent"
                />

                {/* Explore the Stack Header */}
                <div className="mb-5">
                  <div className="flex items-center gap-2.5">
                    {/* Four-point cosmic star sparkle */}
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 text-[#A855F7] drop-shadow-[0_0_8px_rgba(168,85,247,0.7)] shrink-0"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
                    </svg>
                    <h3 className="type-subsection-heading text-[#F8FAFC]">
                      Explore the Stack
                    </h3>
                  </div>
                  <p className="mt-1.5 font-sans text-[15px] text-[#94A3B8] leading-[1.65]">
                    Select a domain to view the tools, frameworks, and libraries I work with.
                  </p>
                </div>

                {/* 5 Interactive Domain Rows with Logo-First Tech Stack Grid */}
                <div role="tablist" aria-label="Explore technical stack by domain" className="space-y-3">
                  {STACK_DOMAINS.map((domain) => {
                    const isActive = domain.id === activeDomainId;
                    const DomainIcon = domain.Icon;
                    const accentStyle = ACCENT_STYLES[domain.accent];

                    return (
                      <div
                        key={domain.id}
                        className={`rounded-xl border transition-all duration-200 ${
                          isActive
                            ? 'bg-[#131432]/90 border-[#A855F7]/75 shadow-[0_0_24px_rgba(139,92,246,0.28)]'
                            : 'bg-[#0C0F24]/80 border-purple-500/20 hover:border-purple-400/45 hover:bg-[#10132C]/85'
                        }`}
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-controls={`stack-panel-${domain.id}`}
                          onClick={() => setActiveDomainId(domain.id)}
                          className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left rounded-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#22D3EE]"
                        >
                          <span className="flex items-center gap-3.5 min-w-0">
                            <DomainIcon
                              className={`w-5 h-5 shrink-0 ${accentStyle.iconText}`}
                              aria-hidden="true"
                            />
                            <span
                              className={`font-display text-sm sm:text-[15px] font-semibold tracking-[-0.01em] truncate ${
                                isActive ? 'text-[#F8FAFC]' : 'text-[#E2E8F0]'
                              }`}
                            >
                              {domain.title}
                            </span>
                          </span>
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                              isActive
                                ? 'rotate-90 text-[#C084FC]'
                                : 'text-[#64748B]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {/* Expanded Logo-First Tech Stack Grid */}
                        {isActive && (
                          <div
                            id={`stack-panel-${domain.id}`}
                            role="tabpanel"
                            aria-label={domain.title}
                            className="px-4 pb-5 pt-4 border-t border-purple-500/20"
                          >
                            <div
                              className={`grid gap-x-3 gap-y-4 justify-items-center ${
                                domain.skills.length <= 3
                                  ? 'grid-cols-3'
                                  : 'grid-cols-3 sm:grid-cols-4'
                              }`}
                            >
                              {domain.skills.map((skill) => (
                                <TechLogoTile key={skill} name={skill} />
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Container: My AI Development Flow */}
          <div className="mt-5 rounded-3xl border border-purple-500/25 bg-[#090B1E]/90 backdrop-blur-md px-5 py-5 sm:px-7 sm:py-6 shadow-[0_0_40px_rgba(139,92,246,0.1)]">
            <div className="flex flex-col xl:flex-row xl:items-center gap-5 xl:gap-6">
              {/* Left Description */}
              <div className="xl:w-56 shrink-0 xl:pr-5 xl:border-r xl:border-purple-500/25">
                <div className="flex items-center gap-2.5">
                  <Layers
                    className="w-5 h-5 text-[#A855F7] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-sm sm:text-[15px] font-semibold text-[#F8FAFC] tracking-[-0.01em]">
                    My AI Development Flow
                  </h3>
                </div>
                <p className="mt-2 text-xs text-[#94A3B8] leading-relaxed">
                  How I combine these technologies to build end-to-end AI solutions.
                </p>
              </div>

              {/* 5 Connected Pipeline Stage Cards */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 xl:gap-2.5 items-stretch">
                {PIPELINE_STAGES.map((stage, index) => {
                  const StageIcon = stage.Icon;
                  const isStageActive = stage.domainId === activeDomainId;

                  return (
                    <div
                      key={stage.id}
                      className="flex items-center gap-2 min-w-0"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveDomainId(stage.domainId)}
                        className={`w-full h-full rounded-xl border bg-gradient-to-b px-3 py-3.5 text-center flex flex-col items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] ${stage.cardBorder} ${stage.cardBg} ${
                          isStageActive
                            ? `${stage.glowShadow} -translate-y-0.5 ring-1 ring-white/20`
                            : 'opacity-90 hover:opacity-100 hover:-translate-y-0.5'
                        }`}
                      >
                        <StageIcon
                          className={`w-5 h-5 mb-2 ${stage.iconColor}`}
                          aria-hidden="true"
                        />
                        <span className="font-display text-xs sm:text-[13px] font-semibold text-[#F8FAFC] leading-tight">
                          {stage.title}
                        </span>
                        <span className="mt-1 font-mono text-[10px] font-normal text-[#94A3B8] leading-snug">
                          {stage.subtitle}
                        </span>
                      </button>

                      {index < PIPELINE_STAGES.length - 1 && (
                        <ArrowRight
                          className="hidden md:block w-3.5 h-3.5 text-[#94A3B8]/70 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
