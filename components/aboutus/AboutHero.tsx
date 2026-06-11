export default function AboutHero() {
  const ribbon1Lines = 60;
  const ribbon2Lines = 50;
  const ribbon3Lines = 40;

  return (
    <section className="relative h-[300px] md:h-[500px] bg-[#0c0602] overflow-hidden flex items-center justify-center z-20">

      {/* Ambient background glows for warm volumetric lighting */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-60 mix-blend-screen"
        style={{
          background: `
            radial-gradient(circle at 15% 30%, rgba(217, 119, 6, 0.35) 0%, transparent 60%),
            radial-gradient(circle at 85% 70%, rgba(251, 191, 36, 0.25) 0%, transparent 60%),
            radial-gradient(circle at 50% 50%, rgba(124, 45, 18, 0.15) 0%, transparent 70%)
          `
        }}
      />

      {/* SVG Wave Lines representing generative 3D ribbon loops */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <svg
          className="w-full h-full opacity-70"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wave-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c2d12" stopOpacity="0" />
              <stop offset="20%" stopColor="#d97706" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#ff7c1f" stopOpacity="0.85" />
              <stop offset="80%" stopColor="#ea580c" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7c2d12" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wave-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c2d12" stopOpacity="0" />
              <stop offset="30%" stopColor="#b45309" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#ea580c" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#d97706" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#7c2d12" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Ribbon 1: Folding crossover loop on the left half */}
          {Array.from({ length: ribbon1Lines }).map((_, idx) => {
            const t = (idx - ribbon1Lines / 2) * 1.4;
            const opacity = 0.1 + (1 - Math.abs(idx - ribbon1Lines / 2) / (ribbon1Lines / 2)) * 0.75;
            const strokeWidth = 0.4 + (idx % 3) * 0.25;

            // Crossover control points (c2x < c1x) make the ribbon loop backward & fold 3D
            const p1y = 260 + t * 0.8;
            const c1x = 580 + t * 1.5;
            const c1y = -60 + t * 3.8;
            const c2x = 320 - t * 1.5;
            const c2y = 560 - t * 3.2;
            const p2y = 260 + t * 0.8;

            const pathData = `M -100,${p1y} C ${c1x},${c1y} ${c2x},${c2y} 1540,${p2y}`;

            return (
              <path
                key={`r1-${idx}`}
                d={pathData}
                fill="none"
                stroke="url(#wave-grad-1)"
                strokeWidth={strokeWidth}
                strokeOpacity={opacity}
              />
            );
          })}

          {/* Ribbon 2: Folding crossover loop on the right half */}
          {Array.from({ length: ribbon2Lines }).map((_, idx) => {
            const t = (idx - ribbon2Lines / 2) * 1.5;
            const opacity = 0.08 + (1 - Math.abs(idx - ribbon2Lines / 2) / (ribbon2Lines / 2)) * 0.65;
            const strokeWidth = 0.4 + (idx % 2) * 0.3;

            // Right-side loop configuration
            const p1y = 200 + t * 1.2;
            const c1x = 1040 + t * 1.8;
            const c1y = 520 + t * 2.8;
            const c2x = 780 - t * 1.8;
            const c2y = -40 - t * 3.5;
            const p2y = 240 + t * 1.0;

            const pathData = `M -100,${p1y} C ${c1x},${c1y} ${c2x},${c2y} 1540,${p2y}`;

            return (
              <path
                key={`r2-${idx}`}
                d={pathData}
                fill="none"
                stroke="url(#wave-grad-2)"
                strokeWidth={strokeWidth}
                strokeOpacity={opacity}
              />
            );
          })}

          {/* Ribbon 3: Sweeping sine-mesh along the center-bottom */}
          {Array.from({ length: ribbon3Lines }).map((_, idx) => {
            const t = (idx - ribbon3Lines / 2) * 1.8;
            const opacity = 0.05 + (1 - Math.abs(idx - ribbon3Lines / 2) / (ribbon3Lines / 2)) * 0.45;
            const strokeWidth = 0.45;

            const p1y = 430 + t * 0.5;
            const c1x = 420 + t * 0.6;
            const c1y = 180 + t * 2.0;
            const c2x = 980 - t * 0.6;
            const c2y = 450 - t * 1.6;
            const p2y = 470 + t * 0.5;

            const pathData = `M -100,${p1y} C ${c1x},${c1y} ${c2x},${c2y} 1540,${p2y}`;

            return (
              <path
                key={`r3-${idx}`}
                d={pathData}
                fill="none"
                stroke="url(#wave-grad-1)"
                strokeWidth={strokeWidth}
                strokeOpacity={opacity}
              />
            );
          })}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center text-center px-4">

        <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-wider text-white select-none">
          ABOUT US
        </h1>

        <p className="text-gray-300 text-lg md:text-xl font-light mt-3 tracking-wide">
          Lorem Ipsum Dolor Sit Amet
        </p>

        <div className="flex items-center gap-2 mt-4 text-sm md:text-base font-medium">
          <span className="text-[#ca6a15] hover:text-[#e07e1b] transition-colors cursor-pointer">
            Home Page
          </span>

          <span className="text-gray-400 font-normal">&gt;</span>

          <span className="text-gray-200">
            About Us
          </span>
        </div>

      </div>
    </section>
  );
}