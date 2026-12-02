import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  GraduationCap,
  Award,
  Trophy,
  ArrowUpRight,
  Cpu,
  Info,
  BookOpen,
  Sparkles,
  Calendar,
  MapPin,
  Terminal,
  X,
  Download,
  Code2,
  Ticket,
  Scan,
  TrendingUp,
  Home,
  Users,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
  EXPERIENCES,
  ExperienceItem,
  HACKATHONS,
  CERTIFICATIONS,
  CertificationItem,
  SOCIAL_LINKS,
} from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';
import { NeuralPathwayBackdrop, CodeCircuitBackdrop } from './SectionBackdrops';
import { OrbitalSkillsSection } from './OrbitalSkillsSection';
import { TechLogoTile } from './TechLogoTile';
import { Reveal } from './Reveal';

export const SkillsSection = OrbitalSkillsSection;

/* -------------------- Section 2: About Me (Split Personal + Journey) -------------------- */
export const AboutSection: React.FC = () => {
  const profileDetails = [
    {
      kicker: 'DEGREE',
      value: 'B.Tech CSE (AI & ML)',
      Icon: GraduationCap,
      borderGradient:
        'bg-gradient-to-tr from-[#22D3EE]/85 via-[#8B5CF6]/45 to-[#A855F7]/35',
      iconBoxClass: 'bg-[#121D36] text-[#38BDF8]',
      hoverGlow: 'hover:shadow-[0_0_20px_rgba(34,211,238,0.16)]',
    },
    {
      kicker: 'INSTITUTE',
      value: 'Oriental Institute of Science & Technology, Bhopal',
      Icon: MapPin,
      borderGradient:
        'bg-gradient-to-tr from-[#22D3EE]/85 via-[#8B5CF6]/45 to-[#A855F7]/40',
      iconBoxClass: 'bg-[#121D36] text-[#38BDF8]',
      hoverGlow: 'hover:shadow-[0_0_20px_rgba(34,211,238,0.16)]',
    },
    {
      kicker: 'GRADUATION',
      value: '2028',
      Icon: Calendar,
      borderGradient:
        'bg-gradient-to-r from-[#22D3EE]/65 via-[#6366F1]/35 to-[#A855F7]/80',
      iconBoxClass: 'bg-[#1D1338] text-[#A855F7]',
      hoverGlow: 'hover:shadow-[0_0_20px_rgba(168,85,247,0.18)]',
    },
  ];

  const journeyStages = [
    {
      number: '01',
      title: 'Learn',
      description:
        'Building a strong foundation in computer science, Python, machine learning, statistics, and problem-solving.',
      Icon: BookOpen,
      accentRing: 'border-cyan-400/45 text-[#22D3EE] bg-cyan-400/10 group-hover/stage:border-cyan-300 group-hover/stage:shadow-[0_0_18px_rgba(34,211,238,0.35)]',
      iconTint: 'text-[#22D3EE]',
    },
    {
      number: '02',
      title: 'Build',
      description:
        'Exploring Generative AI, RAG, AI agents, context engineering, APIs, and developing real-world applications.',
      Icon: Cpu,
      accentRing: 'border-purple-400/45 text-[#C084FC] bg-purple-500/10 group-hover/stage:border-purple-300 group-hover/stage:shadow-[0_0_18px_rgba(168,85,247,0.38)]',
      iconTint: 'text-[#C084FC]',
    },
    {
      number: '03',
      title: 'Evolve',
      description:
        'Growing toward scalable, production-ready AI systems and meaningful engineering contributions.',
      Icon: Sparkles,
      accentRing: 'border-sky-400/45 text-[#38BDF8] bg-sky-400/10 group-hover/stage:border-sky-300 group-hover/stage:shadow-[0_0_18px_rgba(56,189,248,0.35)]',
      iconTint: 'text-[#38BDF8]',
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#060612] border-b border-purple-500/20 py-24 sm:py-28"
    >
      <NeuralPathwayBackdrop variant="a" />

      {/* Subtle ambient editorial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-20 left-1/4 w-[420px] h-[280px] rounded-full bg-[#8B5CF6]/10 blur-[120px] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 right-1/4 w-[360px] h-[240px] rounded-full bg-[#22D3EE]/8 blur-[120px] z-0"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,48fr)_1px_minmax(0,52fr)] gap-y-12 lg:gap-x-10 xl:gap-x-14 items-start">
            {/* Left Column (~48%): Personal Introduction */}
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2.5 mb-5">
                <span
                  aria-hidden="true"
                  className="w-6 h-px bg-gradient-to-r from-[#22D3EE] to-[#A855F7]"
                />
                <p className="type-section-label uppercase text-[#22D3EE]">
                  ABOUT ME
                </p>
              </div>

              <h2 className="about-headline text-[#F8FAFC] [text-wrap:balance]">
                <span className="bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#A855F7] bg-clip-text text-transparent">
                  Curiosity
                </span>{' '}
                drives me.
                <br />
                <span className="bg-gradient-to-r from-[#A855F7] to-[#38BDF8] bg-clip-text text-transparent">
                  Engineering
                </span>{' '}
                brings it to life.
              </h2>

              <div className="mt-7 space-y-4 about-body text-[#94A3B8] max-w-xl">
                <p>
                  I&apos;m Aashi Tomar, a Computer Science student specializing in AI &amp;
                  Machine Learning who enjoys turning ideas into usable software. Beyond
                  experimenting in notebooks, I love building end-to-end systems—from MCP
                  servers and hybrid RAG chatbots to credit scorecards and deployed web
                  applications.
                </p>
                <p>
                  I&apos;m continuously strengthening my core foundations in Machine
                  Learning, Data Structures &amp; Algorithms, and Generative AI while
                  looking for opportunities to learn from experienced engineers and
                  contribute to practical products.
                </p>
              </div>

            </div>

            {/* Subtle Vertical Divider (Desktop Only) */}
            <div
              aria-hidden="true"
              className="hidden lg:block self-stretch w-px bg-gradient-to-b from-transparent via-purple-500/35 to-transparent"
            />

            {/* Right Column (~52%): Vertically Connected Developer Journey */}
            <div className="min-w-0 lg:pt-1">
              <div className="flex items-center justify-between gap-4 mb-7">
                <p className="type-section-label uppercase text-[#C084FC]">
                  MY JOURNEY
                </p>
                <span className="type-meta text-[#64748B] hidden sm:inline">
                  01 → 03
                </span>
              </div>

              <div className="relative pl-12 sm:pl-14">
                {/* Thin Vertical Connecting Rail with Subtle Animated Flow Beam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[17px] sm:left-[19px] top-5 bottom-8 w-px bg-gradient-to-b from-[#22D3EE]/45 via-[#A855F7]/45 to-[#38BDF8]/15 overflow-hidden"
                >
                  <div className="journey-beam w-full h-24 bg-gradient-to-b from-transparent via-[#22D3EE] to-transparent" />
                </div>

                <ol className="space-y-4 sm:space-y-5">
                  {journeyStages.map((stage) => {
                    const StageIcon = stage.Icon;
                    return (
                      <li
                        key={stage.number}
                        className="group/stage relative rounded-2xl border border-purple-500/15 bg-[#0D0E22]/35 hover:bg-[#0D0E22]/75 hover:border-purple-400/35 hover:shadow-[0_0_28px_rgba(139,92,246,0.14)] px-4 py-4 sm:px-5 sm:py-5 transition-all duration-200 hover:translate-x-1"
                      >
                        {/* Numbered Indicator Node on Vertical Line */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-12 sm:-left-14 top-4 sm:top-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full border backdrop-blur-md flex items-center justify-center font-mono text-xs font-medium tabular-nums transition-all duration-200 ${stage.accentRing}`}
                        >
                          {stage.number}
                        </span>

                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs text-[#64748B] tabular-nums">
                            {stage.number} —
                          </span>
                          <StageIcon
                            className={`w-4 h-4 shrink-0 ${stage.iconTint}`}
                            aria-hidden="true"
                          />
                          <h3 className="about-journey-title text-[#F8FAFC]">
                            {stage.title}
                          </h3>
                        </div>

                        <p className="mt-2 about-body text-[#94A3B8]">
                          {stage.description}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>

          {/* Compact Glowing Cyan & Purple Gradient-Bordered Profile Cards */}
          <div className="mt-9 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)_minmax(0,0.68fr)] gap-3 max-w-5xl">
            {profileDetails.map(
              ({ kicker, value, Icon, borderGradient, iconBoxClass, hoverGlow }) => (
                <div
                  key={kicker}
                  className={`rounded-xl p-[1px] transition-all duration-200 hover:-translate-y-0.5 ${borderGradient} ${hoverGlow}`}
                >
                  <div className="h-full rounded-[11px] bg-[#090A1B]/95 backdrop-blur-md px-3.5 py-2.5 flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${iconBoxClass}`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-px h-7 bg-[#7C82B8]/35 shrink-0"
                    />

                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-[#8B8FB8] leading-none">
                        {kicker}
                      </p>
                      <p className="mt-1 font-display text-[13px] sm:text-[13.5px] font-semibold text-[#F8FAFC] leading-snug tracking-[-0.01em]">
                        {value}
                      </p>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* -------------------- Section 3: Featured Projects -------------------- */
interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeCategory));

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080818] border-b border-purple-500/20 py-20 sm:py-24"
    >
      <CodeCircuitBackdrop variant="a" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="type-section-label uppercase text-[#22D3EE] mb-2">
                Featured Projects
              </p>
              <h2 className="type-section-heading text-[#F8FAFC] [text-wrap:balance]">
                MCP Servers, Hybrid RAG &amp; Deployed ML
              </h2>
            </div>

            {/* Working Category Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 rounded-lg type-nav whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-[0_0_20px_rgba(139,92,246,0.45)] border border-purple-400/50'
                        : 'bg-[#0D0E22]/80 text-[#94A3B8] border border-purple-500/25 hover:border-cyan-400/50 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3x2 Responsive Project Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col rounded-xl bg-[#0D0E22]/80 backdrop-blur-md border border-purple-500/25 hover:border-cyan-400/50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(139,92,246,0.2)]"
              >
                {/* Custom Dark-Mode SVG Visual Header */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect architecture for ${project.title}`}
                  className="block w-full aspect-[2/1] bg-[#090A1A] rounded-t-xl border-b border-purple-500/20 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#22D3EE]"
                >
                  <ProjectVisual id={project.id} />
                </button>

                {/* Card Body */}
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  {/* Highlighted Key Metric / Outcome Badge */}
                  <div className="mb-3">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md badge-sky type-meta font-medium text-[#22D3EE] tabular-nums">
                      {project.metricBadge}
                    </span>
                  </div>

                  <h3 className="type-project-title text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 type-body text-[#94A3B8] line-clamp-3 flex-1">
                    {project.description}
                  </p>

                  {/* Compact Logo-First Tech Stack Row */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {project.tags.map((tag) => (
                      <TechLogoTile
                        key={tag}
                        name={tag}
                        size="sm"
                        showCaption={false}
                      />
                    ))}
                  </div>

                  {/* Links: GitHub + Live Demo (Live Demo shown ONLY where a live URL exists) */}
                  <div className="mt-5 pt-4 border-t border-purple-500/20 flex items-center justify-between gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 type-btn text-[#F8FAFC] hover:text-[#22D3EE] transition-colors whitespace-nowrap"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.08 11.08 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                      </svg>
                      <span>GitHub</span>
                    </a>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 type-btn text-[#22D3EE] hover:text-[#67E8F9] transition-colors whitespace-nowrap"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 type-meta text-[#94A3B8] hover:text-[#22D3EE] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Info className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Details</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* "Also Built" Purple & Gold Showcase Card */}
          <div className="mt-10 relative rounded-[22px] p-[1px] bg-gradient-to-tr from-[#FBBF24]/55 via-[#8B5CF6]/45 to-[#A855F7]/75 shadow-[0_0_45px_rgba(139,92,246,0.16)]">
            {/* Subtle bottom-left golden light gleam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[1px] left-[16%] w-40 h-[2px] bg-gradient-to-r from-transparent via-[#FDE68A] to-transparent blur-[0.5px]"
            />

            <div className="rounded-[21px] bg-gradient-to-br from-[#0F0C24]/95 via-[#0B0A1D]/95 to-[#130C28]/95 backdrop-blur-md p-6 sm:p-8">
              {/* Header: </> Gold Icon + Vertical Accent Divider + Also Built */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2B201C] via-[#1C1626] to-[#141022] border border-amber-400/25 shadow-[0_0_18px_rgba(251,191,36,0.12)] flex items-center justify-center shrink-0">
                  <Code2 className="w-5 h-5 text-[#FBBF24]" aria-hidden="true" />
                </div>

                <span
                  aria-hidden="true"
                  className="w-[2px] h-10 rounded-full bg-gradient-to-b from-[#A855F7]/75 via-[#A855F7]/35 to-[#FBBF24]/85 shrink-0"
                />

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] leading-tight text-[#F8FAFC]">
                    Also <span className="text-[#FBBF24]">Built</span>
                  </h3>
                  <p className="mt-0.5 font-sans text-sm text-[#94A3B8]">
                    More projects and experiments I&apos;ve worked on
                  </p>
                </div>
              </div>

              {/* 5 Mini Project Tiles */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                {[
                  {
                    title: 'Support Ticket Classification',
                    Icon: Ticket,
                    iconClass: 'text-[#A855F7]',
                    boxedIcon: false,
                  },
                  {
                    title: 'SmileSense (OpenCV)',
                    Icon: Scan,
                    iconClass: 'text-[#A855F7]',
                    boxedIcon: false,
                  },
                  {
                    title: 'Sales Forecasting',
                    Icon: TrendingUp,
                    iconClass: 'text-[#FB923C]',
                    boxedIcon: false,
                  },
                  {
                    title: 'House Price Prediction',
                    subtitle: '(FastAPI + Docker)',
                    Icon: Home,
                    iconClass: 'text-[#FBBF24]',
                    boxedIcon: true,
                  },
                  {
                    title: 'HR Analytics',
                    subtitle: '(Power BI)',
                    Icon: Users,
                    iconClass: 'text-[#A855F7]',
                    boxedIcon: false,
                  },
                ].map(({ title, subtitle, Icon, iconClass, boxedIcon }) => (
                  <div
                    key={title}
                    className="group/item rounded-xl bg-[#13102B]/85 border border-purple-500/30 hover:border-amber-400/50 hover:bg-[#191438]/90 hover:-translate-y-0.5 hover:shadow-[0_0_22px_rgba(168,85,247,0.18)] transition-all duration-200 px-4 py-3.5 flex items-center gap-3.5"
                  >
                    <div
                      className={`flex items-center justify-center shrink-0 ${
                        boxedIcon
                          ? 'w-9 h-9 rounded-lg bg-amber-400/10 border border-amber-400/20'
                          : 'w-8 h-8'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${iconClass}`} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <p className="font-display text-[14.5px] sm:text-[15px] font-semibold text-[#F8FAFC] leading-snug tracking-[-0.01em] group-hover/item:text-white transition-colors">
                        {title}
                      </p>
                      {subtitle && (
                        <p className="mt-0.5 font-sans text-xs sm:text-[13px] text-[#94A3B8]">
                          {subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Full-Width Gold-Bordered GitHub CTA Banner */}
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group/gh mt-6 relative block rounded-xl p-[1px] bg-gradient-to-r from-[#FBBF24]/75 via-[#A855F7]/50 to-[#FBBF24]/80 hover:from-[#FDE68A] hover:via-[#C084FC]/70 hover:to-[#FDE68A] shadow-[0_0_24px_rgba(251,191,36,0.12)] hover:shadow-[0_0_32px_rgba(251,191,36,0.24)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                {/* Top-right warm golden accent flare */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[1px] right-[12%] w-28 h-[2px] bg-gradient-to-r from-transparent via-[#FEF08A] to-transparent"
                />

                <span className="rounded-[11px] bg-gradient-to-r from-[#181326]/95 via-[#131026]/95 to-[#1C1523]/95 group-hover/gh:from-[#21192D] group-hover/gh:via-[#181430] group-hover/gh:to-[#241B26] px-5 py-3.5 flex items-center justify-center gap-3.5 transition-all duration-200">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 fill-[#FBBF24] shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.08 11.08 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>

                  <span
                    aria-hidden="true"
                    className="w-px h-5 bg-purple-400/30 shrink-0"
                  />

                  <span className="inline-flex items-center gap-1.5 font-display text-[15px] sm:text-base font-semibold text-[#F8FAFC]">
                    <span>
                      Explore My Projects on{' '}
                      <span className="text-[#FBBF24]">GitHub</span>
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#FBBF24] transition-transform duration-200 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* -------------------- Section 4: Experience & Leadership -------------------- */
export const ExperienceSection: React.FC = () => {
  const [certPreview, setCertPreview] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    if (!certPreview) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertPreview(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certPreview]);

  const renderHighlightText = (line: string) => {
    if (!line.includes('SmileSense')) return line;
    const parts = line.split('SmileSense');
    return (
      <>
        {parts[0]}
        <strong className="font-semibold text-[#F8FAFC]">SmileSense</strong>
        {parts[1]}
      </>
    );
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#060612] border-b border-purple-500/20 py-24 sm:py-28"
    >
      <NeuralPathwayBackdrop variant="b" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Editorial Section Header */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span
                aria-hidden="true"
                className="w-6 h-px bg-gradient-to-r from-[#22D3EE] to-[#A855F7]"
              />
              <p className="type-section-label uppercase text-[#22D3EE]">
                EXPERIENCE &amp; LEADERSHIP
              </p>
            </div>
            <h2 className="type-section-heading text-[#F8FAFC]">
              Experience &amp; Leadership
            </h2>
            <p className="mt-3 type-section-desc text-[#94A3B8]">
              Technical internship, campus leadership, and community contributions.
            </p>
          </div>

          {/* Minimal Editorial Vertical Timeline */}
          <div className="mt-14 relative">
            {/* Continuous Thin Vertical Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[7px] md:left-[212px] lg:left-[236px] top-3 bottom-3 w-px bg-gradient-to-b from-[#22D3EE]/50 via-[#A855F7]/35 to-purple-500/10"
            />

            <ol className="divide-y divide-purple-500/12">
              {EXPERIENCES.map((exp, idx) => (
                <li
                  key={exp.id}
                  className="group relative pl-8 md:pl-0 py-7 sm:py-8 last:pb-2"
                >
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[2px] md:left-[207px] lg:left-[231px] top-[34px] sm:top-[38px] w-[11px] h-[11px] rounded-full bg-[#060612] border-2 border-[#A855F7]/80 group-hover:border-[#22D3EE] group-hover:scale-125 group-hover:shadow-[0_0_12px_rgba(34,211,238,0.55)] transition-all duration-200 z-10"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-[192px_1fr] lg:grid-cols-[216px_1fr] gap-3 md:gap-12 items-start">
                    {/* Left Column: Index, Category & Optional Date */}
                    <div className="md:text-right md:pr-2 pt-0.5">
                      <div className="inline-flex md:flex md:flex-col md:items-end items-center gap-2.5 md:gap-1">
                        <span className="type-meta uppercase tracking-[0.14em] text-[#22D3EE] tabular-nums">
                          0{idx + 1} · {exp.trackLabel}
                        </span>
                        {exp.period && (
                          <span className="type-meta text-[#94A3B8] tabular-nums">
                            {exp.period}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Editorial Role, Organization & Description */}
                    <div className="rounded-xl px-4 py-3 -mx-4 -my-3 md:px-5 md:py-4 md:-mx-5 md:-my-4 group-hover:bg-[#0D0E22]/45 transition-all duration-200 group-hover:translate-x-1">
                      <h3 className="type-project-title text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                        {exp.role}
                      </h3>

                      <p className="mt-1 font-sans text-[15px] sm:text-base font-medium text-[#C084FC]">
                        {exp.organization}
                      </p>

                      {exp.highlights.length === 1 ? (
                        <p className="mt-3 type-body text-[#94A3B8] max-w-2xl">
                          {renderHighlightText(exp.highlights[0])}
                        </p>
                      ) : (
                        <ul className="mt-3 space-y-1.5 max-w-2xl">
                          {exp.highlights.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2.5 type-body text-[#94A3B8]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-[0.65em] w-1.5 h-1.5 rounded-full bg-[#22D3EE]/70 shrink-0"
                              />
                              <span>{renderHighlightText(line)}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {exp.certificateImageUrl && (
                        <div className="mt-4">
                          <button
                            type="button"
                            onClick={() => setCertPreview(exp)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-cyan-400/50 bg-cyan-400/8 hover:bg-cyan-400/15 hover:border-cyan-300 text-[#22D3EE] hover:text-[#67E8F9] font-sans text-xs sm:text-[13px] font-semibold transition-all duration-150 cursor-pointer shadow-[0_0_16px_rgba(34,211,238,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
                            aria-label={`View certificate for ${exp.certificateTitle ?? exp.organization}`}
                          >
                            <Award className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>View Certificate</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>

      {/* Dark Glassmorphic Certificate Lightbox Modal */}
      {certPreview && certPreview.certificateImageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-certificate-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setCertPreview(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0D0E22]/90 backdrop-blur-xl border border-purple-500/35 shadow-[0_0_50px_rgba(139,92,246,0.24)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-[#11122B]/90 border-b border-purple-500/20">
              <div>
                <h3
                  id="exp-certificate-preview-title"
                  className="type-card-heading text-[#F8FAFC]"
                >
                  {certPreview.certificateTitle ?? certPreview.role}
                </h3>
                <p className="type-meta text-[#94A3B8]">
                  {certPreview.certificateSubtitle ?? certPreview.organization}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={certPreview.certificateImageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-purple-500/25 bg-[#060612] hover:border-cyan-400/50 text-[#CBD5E1] hover:text-[#F8FAFC] type-nav whitespace-nowrap transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Full</span>
                </a>

                <a
                  href={certPreview.certificateImageUrl}
                  download="CYPHER_30_4.0_Certificate_Aashi_Tomar.png"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#38BDF8] hover:brightness-110 text-white type-btn whitespace-nowrap transition-all"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download</span>
                </a>

                <button
                  type="button"
                  onClick={() => setCertPreview(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-purple-500/25 bg-[#060612] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-cyan-400/50 cursor-pointer transition-colors"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#060612]/90 p-4 sm:p-6 flex items-center justify-center">
              <img
                src={certPreview.certificateImageUrl}
                alt={`${certPreview.certificateTitle ?? 'CYPHER 30 4.0'} Certificate of Recognition`}
                className="max-w-full max-h-[70vh] w-auto h-auto rounded-xl border border-purple-500/25 shadow-[0_0_32px_rgba(0,0,0,0.45)] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/* -------------------- Section 6: Achievements (Hackathon Wins & Certifications) -------------------- */
export const AchievementsSection: React.FC = () => {
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewCert]);

  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-[#080818] border-b border-purple-500/20 py-20 sm:py-24"
    >
      {/* Subtle ambient glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-[#8B5CF6]/10 blur-[120px] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 right-1/4 w-[360px] h-[220px] rounded-full bg-[#22D3EE]/8 blur-[120px] z-0"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* 1. Centered Section Header */}
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2.5 mb-3">
              <span
                aria-hidden="true"
                className="w-6 h-px bg-gradient-to-r from-transparent to-[#22D3EE]"
              />
              <p className="type-section-label uppercase text-[#22D3EE]">
                Recognition &amp; Credentials
              </p>
              <span
                aria-hidden="true"
                className="w-6 h-px bg-gradient-to-l from-transparent to-[#A855F7]"
              />
            </div>

            <h2 className="type-section-heading text-[#F8FAFC]">
              Achievements
            </h2>

            <p className="mt-3 type-section-desc text-[#94A3B8]">
              Recognition for innovation, learning, and technical excellence
            </p>
          </div>

          {/* 2. Hackathon Wins Grid */}
          <div className="mt-14">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-[#FBBF24] shrink-0">
                <Trophy className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="type-subsection-heading text-[#F8FAFC]">
                Hackathon Wins
              </h3>
              <span
                aria-hidden="true"
                className="hidden sm:block flex-1 h-px bg-gradient-to-r from-purple-500/30 via-purple-500/10 to-transparent ml-2"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {HACKATHONS.map((hack) => {
                const isAward = hack.variant === 'award';
                return (
                  <article
                    key={hack.id}
                    className={`group relative flex flex-col h-full rounded-xl bg-[#0D0E22]/85 backdrop-blur-md border transition-all duration-200 hover:-translate-y-1 p-6 ${
                      isAward
                        ? 'border-purple-500/25 hover:border-cyan-400/50 hover:shadow-[0_0_28px_rgba(34,211,238,0.16)]'
                        : 'border-purple-500/25 hover:border-cyan-400/50 hover:shadow-[0_0_28px_rgba(34,211,238,0.14)]'
                    }`}
                  >
                    {/* Subtle Top Hairline Accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
                    />

                    {/* Card Top: Icon + Year */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-xl border bg-amber-400/10 border-amber-400/35 text-[#FBBF24] shadow-[0_0_16px_rgba(251,191,36,0.12)] flex items-center justify-center shrink-0 transition-colors">
                        {isAward ? (
                          <Trophy className="w-4.5 h-4.5" aria-hidden="true" />
                        ) : (
                          <Terminal className="w-4.5 h-4.5" aria-hidden="true" />
                        )}
                      </div>

                      <span className="type-meta tabular-nums px-2.5 py-1 rounded-md border bg-amber-400/8 border-amber-400/25 text-[#FBBF24]">
                        {hack.year}
                      </span>
                    </div>

                    {/* Title & Recognition */}
                    <h4 className="mt-5 type-card-heading text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                      {hack.name}
                    </h4>

                    <p className="mt-2 font-sans text-[15px] font-semibold text-[#FBBF24]">
                      {hack.achievement}
                    </p>

                    <p className="mt-1.5 type-body text-[#94A3B8] flex-1">
                      {hack.recognition}
                    </p>

                    {/* Project / Role Footer */}
                    <div className="mt-5 pt-4 border-t border-purple-500/20 flex items-baseline justify-between gap-3">
                      <span className="type-meta uppercase tracking-[0.1em] text-[#64748B] shrink-0">
                        {hack.projectLabel}
                      </span>
                      <span className="font-sans text-sm font-medium text-[#E2E8F0] text-right">
                        {hack.projectTitle}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* 3. Separate Certifications Subsection (2-Column Grid) */}
          <div className="mt-14 pt-12 border-t border-purple-500/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg badge-violet flex items-center justify-center text-[#22D3EE] shrink-0">
                <Award className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="type-subsection-heading text-[#F8FAFC]">
                Certifications
              </h3>
              <span
                aria-hidden="true"
                className="hidden sm:block flex-1 h-px bg-gradient-to-r from-purple-500/30 via-purple-500/10 to-transparent ml-2"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.title}
                  className="group flex flex-col justify-between h-full rounded-xl bg-[#0D0E22]/85 backdrop-blur-md border border-purple-500/25 hover:border-cyan-400/50 hover:shadow-[0_0_24px_rgba(34,211,238,0.14)] hover:-translate-y-0.5 transition-all duration-200 p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-[#22D3EE] shrink-0 mt-0.5 group-hover:border-cyan-400/50 transition-colors">
                      <Award className="w-4.5 h-4.5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-display text-base sm:text-[17px] font-semibold text-[#F8FAFC] leading-snug tracking-[-0.012em] group-hover:text-[#38BDF8] transition-colors">
                          {cert.title}
                        </h4>
                        {cert.year && (
                          <span className="type-meta text-[#94A3B8] tabular-nums shrink-0 pt-0.5">
                            {cert.year}
                          </span>
                        )}
                      </div>

                      {cert.credentialType && (
                        <p className="mt-1 type-meta uppercase tracking-[0.08em] text-[#C084FC]">
                          {cert.credentialType}
                        </p>
                      )}

                      <p className="mt-1 font-sans text-sm text-[#94A3B8]">
                        {cert.issuer}
                      </p>

                      {cert.description && (
                        <p className="mt-2 font-sans text-sm text-[#94A3B8]/90 leading-[1.6]">
                          {cert.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-purple-500/15 flex items-center justify-end">
                    {cert.imageUrl ? (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#22D3EE] hover:text-[#67E8F9] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded-sm"
                        aria-label={`View certificate for ${cert.title}`}
                      >
                        <span>View Certificate</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#22D3EE] hover:text-[#67E8F9] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded-sm"
                        aria-label={`View certificate for ${cert.title}`}
                      >
                        <span>View Certificate</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Certificate Image Preview Modal */}
      {previewCert && previewCert.imageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0D0E22] border border-purple-500/35 shadow-[0_0_50px_rgba(139,92,246,0.24)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-[#11122B] border-b border-purple-500/20">
              <div>
                <h3
                  id="certificate-preview-title"
                  className="type-card-heading text-[#F8FAFC]"
                >
                  {previewCert.title}
                </h3>
                <p className="type-meta text-[#94A3B8]">
                  {previewCert.credentialType
                    ? `${previewCert.credentialType} · ${previewCert.issuer}`
                    : previewCert.issuer}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={previewCert.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-purple-500/25 bg-[#060612] hover:border-cyan-400/50 text-[#CBD5E1] hover:text-[#F8FAFC] type-nav whitespace-nowrap transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Full</span>
                </a>

                <a
                  href={previewCert.imageUrl}
                  download={`${previewCert.title.replace(/\s+/g, '_')}_Certificate.png`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#38BDF8] hover:brightness-110 text-white type-btn whitespace-nowrap transition-all"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download</span>
                </a>

                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-purple-500/25 bg-[#060612] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-cyan-400/50 cursor-pointer transition-colors"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#060612] p-4 sm:p-6 flex items-center justify-center">
              <img
                src={previewCert.imageUrl}
                alt={`${previewCert.title} — ${previewCert.credentialType ?? 'Certificate'}`}
                className="max-w-full max-h-[70vh] w-auto h-auto rounded-xl border border-purple-500/25 shadow-[0_0_32px_rgba(0,0,0,0.45)] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/* -------------------- Section 7: Education, Minimal Editorial Contact & Footer -------------------- */
export const EducationContactSection: React.FC = () => {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#060612]">
      {/* Preserved Education Block */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24">
        <Reveal>
          <div className="rounded-xl bg-[#0D0E22]/80 backdrop-blur-md border border-purple-500/25 hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(139,92,246,0.2)] transition-all duration-200 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl badge-violet flex items-center justify-center text-[#22D3EE] shrink-0">
                  <GraduationCap className="w-5.5 h-5.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="type-section-label uppercase text-[#22D3EE] mb-1">
                    Education
                  </p>
                  <h2 className="type-card-heading text-[#F8FAFC]">
                    B.Tech in Computer Science and Engineering (Specialization in AI &amp; ML)
                  </h2>
                  <p className="mt-1 type-body text-[#94A3B8]">
                    Oriental Institute of Science and Technology, Bhopal
                  </p>
                </div>
              </div>

              <div className="type-tech-label text-[#22D3EE] tabular-nums whitespace-nowrap shrink-0 sm:text-right">
                2024 – 2028
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Minimal Editorial Cinematic Final-Destination Contact Section */}
      <div className="relative overflow-hidden py-24 sm:py-32 lg:py-36">
        {/* Soft Ambient Cosmic Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] rounded-full bg-[#8B5CF6]/12 blur-[130px] z-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[380px] h-[180px] rounded-full bg-[#22D3EE]/10 blur-[120px] z-0"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="flex flex-col items-center">
              {/* Small Section Label */}
              <div className="inline-flex items-center gap-3 mb-6">
                <span
                  aria-hidden="true"
                  className="w-8 h-px bg-gradient-to-r from-transparent to-[#22D3EE]/70"
                />
                <p className="font-mono text-[11px] sm:text-[12.5px] font-medium tracking-[0.22em] uppercase text-[#22D3EE]">
                  THE NEXT CONNECTION
                </p>
                <span
                  aria-hidden="true"
                  className="w-8 h-px bg-gradient-to-l from-transparent to-[#A855F7]/70"
                />
              </div>

              {/* Main Editorial Headline */}
              <h2
                className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-[#F8FAFC] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.4rem, 1.6rem + 3.4vw, 4.5rem)' }}
              >
                Let&apos;s build something
                <br />
                <span className="bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#A855F7] bg-clip-text text-transparent">
                  intelligent.
                </span>
              </h2>

              {/* Narrow, Readable Supporting Copy */}
              <p className="mt-6 type-section-desc text-[#94A3B8] max-w-xl">
                Open to AI/ML internships, collaborations, and opportunities to build
                real-world systems.
              </p>

              {/* Prominent Email CTA */}
              <div className="mt-10 flex flex-col items-center">
                <a
                  href={`mailto:${SOCIAL_LINKS.email}?subject=AI%2FML%20Opportunity%20%E2%80%94%20Aashi%20Tomar`}
                  title={SOCIAL_LINKS.email}
                  className="group relative inline-flex rounded-full bg-gradient-to-r from-[#A855F7] to-[#22D3EE] p-[1.5px] shadow-[0_0_32px_rgba(139,92,246,0.28)] hover:shadow-[0_0_42px_rgba(34,211,238,0.38)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE]"
                >
                  <span className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#08091A]/95 group-hover:bg-[#0B0D24]/85 transition-colors duration-300 font-sans text-base font-semibold text-[#F8FAFC] group-hover:text-white">
                    <span>Get in Touch</span>
                    <ArrowUpRight
                      className="w-4.5 h-4.5 text-[#22D3EE] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </div>

              {/* Compact Horizontal Social Links */}
              <nav
                aria-label="Connect on social platforms"
                className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 type-nav"
              >
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 text-[#94A3B8] hover:text-[#22D3EE] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded-sm"
                >
                  GitHub
                </a>
                <span aria-hidden="true" className="text-purple-400/45 select-none">
                  ·
                </span>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 text-[#94A3B8] hover:text-[#C084FC] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded-sm"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true" className="text-purple-400/45 select-none">
                  ·
                </span>
                <a
                  href={SOCIAL_LINKS.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 text-[#94A3B8] hover:text-[#38BDF8] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded-sm"
                >
                  LeetCode
                </a>
              </nav>

              {/* Subtle Animated Futuristic Horizon Line */}
              <div
                aria-hidden="true"
                className="relative mt-16 w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-purple-500/35 to-transparent overflow-hidden"
              >
                <div className="contact-line-sweep w-1/3 h-full bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Minimal Cosmic Footer */}
      <footer className="border-t border-purple-500/20 bg-[#04040C]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-3 type-footer text-[#94A3B8]">
          <p>© 2026 Aashi Tomar • Built with Python &amp; AI curiosity</p>
          <a
            href="#hero"
            className="type-meta text-[#22D3EE] hover:text-[#67E8F9] transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
};
