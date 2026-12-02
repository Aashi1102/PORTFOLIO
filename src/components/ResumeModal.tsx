import React, { useEffect } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="resume-pdf"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl h-[88vh] flex flex-col rounded-2xl bg-[#0D0E22] border border-purple-500/35 shadow-[0_0_50px_rgba(139,92,246,0.22)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-[#11122B] border-b border-purple-500/20">
          <div>
            <h2 id="resume-modal-title" className="type-card-heading text-[#F8FAFC]">
              Aashi Tomar — Resume
            </h2>
            <p className="type-meta text-[#94A3B8]">
              Aashi_Tomar_Resume.pdf
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={SOCIAL_LINKS.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-purple-500/25 bg-[#060612] hover:border-cyan-400/50 text-[#CBD5E1] hover:text-[#F8FAFC] type-nav whitespace-nowrap transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open PDF</span>
            </a>

            <a
              href={SOCIAL_LINKS.resumePath}
              download="Aashi_Tomar_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#A855F7] to-[#38BDF8] hover:brightness-110 text-white type-btn whitespace-nowrap transition-all"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-purple-500/25 bg-[#060612] text-[#94A3B8] hover:text-[#F8FAFC] hover:border-cyan-400/50 cursor-pointer transition-colors"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Embedded Uploaded PDF Viewer */}
        <div className="flex-1 bg-[#060612] p-3 sm:p-4 overflow-hidden">
          <iframe
            src={SOCIAL_LINKS.resumePath}
            title="Aashi Tomar Resume PDF"
            className="w-full h-full rounded-xl border border-purple-500/25 bg-white"
          />
        </div>
      </div>
    </div>
  );
};
