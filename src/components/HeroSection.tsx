import React, { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_POSTER_PATH, SOCIAL_LINKS } from '../data/portfolioData';

export const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Respect prefers-reduced-motion: pause video automatically if reduced motion is enabled
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      const video = videoRef.current;
      if (!video) return;
      if (mediaQuery.matches) {
        video.pause();
      } else {
        video.play().catch(() => {
          // Autoplay may be blocked by browser policy; poster remains visible
        });
      }
    };

    syncMotion();
    mediaQuery.addEventListener('change', syncMotion);
    return () => mediaQuery.removeEventListener('change', syncMotion);
  }, []);

  const handleExploreWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#060612] border-b border-purple-500/20 min-h-[calc(100vh-4rem)] flex items-center justify-center"
    >
      {/* Subtle Ambient Cosmic Cyan & Purple Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-28 right-[15%] w-[560px] h-[560px] rounded-full bg-[#8B5CF6]/14 blur-[130px] z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-32 left-[8%] w-[460px] h-[420px] rounded-full bg-[#22D3EE]/10 blur-[130px] z-0"
      />

      {/* Full-Bleed Immersive Background Video Across Entire Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 w-full h-full z-0 overflow-hidden"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster={HERO_POSTER_PATH}
          className="w-full h-full object-cover object-center opacity-85"
          style={{
            filter: 'invert(0.93) hue-rotate(195deg) contrast(1.1) saturate(1.15)',
          }}
        >
          <source
            src="/assets/aistudio/gemini_generated_video_c8eed771_bd5d0542.mp4"
            type="video/mp4"
          />
        </video>

        {/* Light Uniform Translucent Readability Tint (No Left-Side Black Block) */}
        <div className="absolute inset-0 bg-[#060612]/38" />

        {/* Subtle Top & Bottom Edge Blends into Page */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#060612]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060612] via-[#060612]/45 to-transparent" />
      </div>

      {/* Centered Minimal Cinematic Hero Content */}
      <div className="relative z-20 w-full max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col items-center text-center [text-shadow:0_2px_20px_rgba(6,6,18,0.92)]">
          {/* 1. Small Circular Profile Logo Badge */}
          <div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-purple-400/50 bg-[#090B1E]/70 backdrop-blur-sm flex items-center justify-center shadow-[0_0_26px_rgba(139,92,246,0.28)] overflow-hidden p-1.5"
          >
            <img
              src="/assets/aistudio/image_7f55cda5.png"
              alt="Aashi Tomar logo"
              className="w-full h-full object-contain mix-blend-screen scale-[1.18] -translate-y-[2px] select-none"
            />
          </div>

          {/* 2. Small Technical Label (JetBrains Mono) */}
          <p className="mt-6 font-mono text-[11px] sm:text-[12.5px] font-medium tracking-[0.2em] uppercase text-[#22D3EE]">
            AI / ML ENGINEER · 2028
          </p>

          {/* 3. Main Name (Poppins ExtraBold 800, 76-84px desktop) */}
          <h1 className="mt-4 type-hero-heading bg-gradient-to-r from-[#F8FAFC] via-[#EEF2FF] to-[#C4B5FD] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(6,6,18,0.85)] max-w-full">
            Aashi Tomar
          </h1>

          {/* 4. Short Subtitle (Manrope) */}
          <p className="mt-4 type-hero-subtitle text-[#E2E8F0]">
            AI/ML Engineer in the making
          </p>

          {/* 5. Concise Tagline (Manrope) */}
          <p className="mt-3 type-body text-[#CBD5E1]/90 max-w-xl">
            Building intelligent systems and bringing AI ideas into real-world applications.
          </p>

          {/* 6. Social Links in One Horizontal Row (Manrope) */}
          <nav
            aria-label="Social profiles"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 type-nav"
          >
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-1 text-[#CBD5E1] hover:text-[#22D3EE] transition-all duration-200 hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded-sm"
              aria-label="Aashi Tomar on GitHub"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.08 11.08 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.69.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <span>GitHub</span>
            </a>

            <span aria-hidden="true" className="text-purple-400/50 select-none">
              ·
            </span>

            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-1 text-[#CBD5E1] hover:text-[#C084FC] transition-all duration-200 hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(168,85,247,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded-sm"
              aria-label="Aashi Tomar on LinkedIn"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <span aria-hidden="true" className="text-purple-400/50 select-none">
              ·
            </span>

            <a
              href={SOCIAL_LINKS.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-1 text-[#CBD5E1] hover:text-[#38BDF8] transition-all duration-200 hover:-translate-y-0.5 hover:drop-shadow-[0_0_10px_rgba(56,189,248,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] rounded-sm"
              aria-label="Aashi Tomar on LeetCode"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
              </svg>
              <span>LeetCode</span>
            </a>
          </nav>

          {/* 7. Small "Explore My Work" Button with Downward Arrow */}
          <a
            href="#projects"
            onClick={handleExploreWork}
            className="group mt-9 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-purple-400/45 bg-[#090B1E]/65 backdrop-blur-sm hover:border-cyan-400/75 hover:bg-[#11132E]/80 type-btn text-[#F8FAFC] hover:text-[#22D3EE] transition-all duration-200 shadow-[0_0_24px_rgba(139,92,246,0.22)] hover:shadow-[0_0_28px_rgba(34,211,238,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
          >
            <span>Explore My Work</span>
            <ArrowDown
              className="w-4 h-4 text-[#22D3EE] transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
};
