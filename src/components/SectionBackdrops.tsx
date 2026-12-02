import React from 'react';

interface BackdropProps {
  variant?: 'a' | 'b';
}

/**
 * Subtle neural-network pathways, tensor nodes, and smooth ML loss-curve waves
 * in neon violet & electric cyan for About & Experience sections.
 */
export const NeuralPathwayBackdrop: React.FC<BackdropProps> = ({ variant = 'a' }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Ambient radial violet & cyan glows */}
      <div
        className={`absolute ${
          variant === 'a'
            ? '-top-24 -right-24 w-[460px] h-[460px]'
            : '-bottom-28 -left-20 w-[440px] h-[440px]'
        } rounded-full bg-[#8B5CF6]/12 blur-3xl`}
      />
      <div
        className={`absolute ${
          variant === 'a'
            ? 'bottom-0 left-1/4 w-[360px] h-[260px]'
            : 'top-8 right-1/4 w-[340px] h-[240px]'
        } rounded-full bg-[#22D3EE]/8 blur-3xl`}
      />

      {/* Low-opacity interconnected neural network & smooth ML loss-curve SVG */}
      <svg
        viewBox="0 0 1440 640"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.065]"
        fill="none"
      >
        {/* Smooth ML loss-curve waves */}
        <path
          d="M-40 120 C 180 120, 240 380, 520 430 C 780 475, 1040 495, 1480 510"
          stroke="#A855F7"
          strokeWidth="2"
        />
        <path
          d="M-40 180 C 220 190, 310 420, 610 468 C 860 508, 1140 530, 1480 544"
          stroke="#38BDF8"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <path
          d="M-40 540 C 300 480, 540 240, 920 190 C 1140 160, 1300 140, 1480 125"
          stroke="#22D3EE"
          strokeWidth="1.4"
        />

        {/* Interconnected neural-network pathways */}
        <g stroke="#A855F7" strokeWidth="1.1">
          <line x1="160" y1="140" x2="360" y2="210" />
          <line x1="160" y1="260" x2="360" y2="210" />
          <line x1="160" y1="260" x2="360" y2="330" />
          <line x1="160" y1="380" x2="360" y2="330" />
          <line x1="360" y1="210" x2="560" y2="270" />
          <line x1="360" y1="330" x2="560" y2="270" />

          <line x1="940" y1="130" x2="1140" y2="200" />
          <line x1="940" y1="260" x2="1140" y2="200" />
          <line x1="940" y1="260" x2="1140" y2="340" />
          <line x1="940" y1="390" x2="1140" y2="340" />
          <line x1="1140" y1="200" x2="1320" y2="270" />
          <line x1="1140" y1="340" x2="1320" y2="270" />
        </g>

        {/* Tensor nodes */}
        <g fill="#22D3EE">
          <circle cx="160" cy="140" r="5" />
          <circle cx="160" cy="260" r="6" />
          <circle cx="160" cy="380" r="5" />
          <circle cx="360" cy="210" r="7" fill="#A855F7" />
          <circle cx="360" cy="330" r="7" fill="#A855F7" />
          <circle cx="560" cy="270" r="8" />

          <circle cx="940" cy="130" r="5" />
          <circle cx="940" cy="260" r="6" />
          <circle cx="940" cy="390" r="5" />
          <circle cx="1140" cy="200" r="7" fill="#A855F7" />
          <circle cx="1140" cy="340" r="7" fill="#A855F7" />
          <circle cx="1320" cy="270" r="8" />
        </g>
      </svg>
    </div>
  );
};

/**
 * Faint geometric circuit/data-flow lines paired with corner JetBrains Mono
 * code & embedding annotations for Projects & Skills sections.
 */
export const CodeCircuitBackdrop: React.FC<BackdropProps> = ({ variant = 'a' }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle violet/cyan radial ambiance */}
      <div
        className={`absolute ${
          variant === 'a'
            ? 'top-12 left-1/3 w-[480px] h-[300px]'
            : 'bottom-0 right-1/4 w-[480px] h-[300px]'
        } rounded-full bg-[#8B5CF6]/8 blur-3xl`}
      />

      {/* Faint geometric circuit / data-flow lines */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.06]"
        fill="none"
      >
        <g stroke="#A855F7" strokeWidth="1.2">
          <path d="M0 110 H210 L250 150 H420" />
          <path d="M1440 160 H1190 L1145 205 H960" />
          <path d="M0 610 H175 L220 565 H390" stroke="#22D3EE" />
          <path d="M1440 650 H1210 L1165 605 H980" stroke="#22D3EE" />
        </g>
        <g fill="#22D3EE">
          <circle cx="420" cy="150" r="4" fill="#A855F7" />
          <circle cx="960" cy="205" r="4" fill="#A855F7" />
          <circle cx="390" cy="565" r="4" />
          <circle cx="980" cy="605" r="4" />
        </g>
      </svg>

      {/* Corner code & embedding annotations (opacity 0.05, JetBrains Mono) */}
      {variant === 'a' ? (
        <>
          <div className="hidden md:block absolute top-8 right-8 font-mono text-xs leading-6 text-[#A855F7] opacity-[0.06] text-right">
            <div>@mcp.tool()</div>
            <div>vec = [0.94, -0.18, 0.72, 0.41]</div>
            <div>model.predict(X_test)</div>
          </div>
          <div className="hidden md:block absolute bottom-8 left-8 font-mono text-xs leading-6 text-[#38BDF8] opacity-[0.06]">
            <div>SELECT * FROM embeddings</div>
            <div>ORDER BY cosine_dist(vec, $1) LIMIT 5;</div>
          </div>
        </>
      ) : (
        <>
          <div className="hidden md:block absolute top-8 left-8 font-mono text-xs leading-6 text-[#A855F7] opacity-[0.06]">
            <div>[0.94, -0.18, 0.72, -0.05, 0.88]</div>
            <div>pipeline.fit(X_train, y_train)</div>
          </div>
          <div className="hidden md:block absolute bottom-8 right-8 font-mono text-xs leading-6 text-[#38BDF8] opacity-[0.06] text-right">
            <div>@mcp.tool(&quot;query_catalog&quot;)</div>
            <div>SELECT id, score FROM embeddings;</div>
          </div>
        </>
      )}
    </div>
  );
};
