import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';
import { TechLogoTile } from './TechLogoTile';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0D0E22] border border-purple-500/35 shadow-[0_0_50px_rgba(139,92,246,0.22)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-4 bg-[#11122B] border-b border-purple-500/20">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center px-2 py-0.5 rounded badge-sky type-meta font-medium text-[#22D3EE] tabular-nums">
                {project.metricBadge}
              </span>
              <span className="type-meta text-[#94A3B8]">
                {project.categories.join(' · ')}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className="type-project-title text-[#F8FAFC]"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project overview"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-purple-500/25 bg-[#060612] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-cyan-400/50 cursor-pointer transition-colors shrink-0"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          <div className="rounded-xl border border-purple-500/25 overflow-hidden bg-[#090A1A] aspect-[2/1]">
            <ProjectVisual id={project.id} />
          </div>

          <p className="type-body text-[#94A3B8]">
            {project.description}
          </p>

          {/* System Workflow */}
          <div>
            <h3 className="type-section-label text-[#22D3EE] uppercase mb-3">
              System Workflow
            </h3>
            <ol className="space-y-2.5">
              {project.workflowSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 type-body text-[#F8FAFC]"
                >
                  <span className="type-meta font-medium text-[#C084FC] badge-violet rounded-md px-2 py-0.5 shrink-0 tabular-nums mt-0.5">
                    0{index + 1}
                  </span>
                  <span className="text-[#CBD5E1]">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Engineering Highlights */}
          <div>
            <h3 className="type-section-label text-[#22D3EE] uppercase mb-3">
              Engineering Highlights
            </h3>
            <ul className="space-y-2">
              {project.engineeringHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 type-body text-[#CBD5E1]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#22D3EE] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Compact Logo-First Tech Stack */}
          <div className="flex flex-wrap items-start gap-3 pt-4 border-t border-purple-500/20">
            {project.tags.map((tag) => (
              <TechLogoTile
                key={tag}
                name={tag}
                size="sm"
                showCaption={true}
              />
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#11122B] border-t border-purple-500/20 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-purple-500/25 bg-[#060612] hover:border-cyan-400/50 type-nav text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer transition-colors"
          >
            Close
          </button>

          <div className="flex items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-cyan-400/40 bg-cyan-400/10 hover:bg-cyan-400/20 text-[#22D3EE] type-btn transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#38BDF8] hover:brightness-110 text-white type-btn transition-all"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
