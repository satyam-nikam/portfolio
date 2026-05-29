import { useEffect, useState } from "react";

const TYPED_WORDS = ["React Developer", "Java/React Full Stack Dev", "Frontend Developer"];

function useTypewriter(words:any, speed = 100, pause = 1500) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout:any;

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

export default function HeroSection() {
  const typed = useTypewriter(TYPED_WORDS);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center px-8 md:px-20 md:pr-0 pt-28 pb-16 overflow-hidden">

      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 left-10 w-72 h-72 rounded-full bg-purple-700/20 blur-[100px]" />
        <div className="absolute top-40 left-52 w-40 h-40 rounded-full bg-violet-500/15 blur-[60px]" />
      </div>

      {/* ── Top block: avatar + headline ── */}
      <div className="relative flex flex-col md:flex-row md:items-center gap-6 md:gap-10 mb-16">

        {/* Avatar */}
        <div className="relative ">
          <div className="absolute inset-0 rounded-full bg-purple-600/40 blur-2xl scale-90" />
            <img src="/dev.png" alt="Developer" height={300} width={300}/>
        </div>

        {/* Headline copy */}
        <div className="flex flex-col justify-center">
          <p className="text-white/60 text-base md:text-lg font-light tracking-wide mb-2">
            A Developer who
          </p>
          <h1 className="text-white/90 font-extrabold leading-[1.05] text-5xl md:text-7xl">
            Judges a book
            <br />
            by its{" "}
            <span className="relative inline-block">
              {/* oval outline around "cover" */}
              <span className="relative z-10 text-purple-400">cover</span>
              <svg
                className="absolute inset-0 w-full h-full z-0 overflow-visible"
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
              >
                <ellipse
                  cx="50" cy="20" rx="52" ry="22"
                  fill="none"
                  stroke="rgba(167,139,250,0.6)"
                  strokeWidth="2"
                />
              </svg>
            </span>
            <span className="text-white/90">...</span>
          </h1>
          <p className="mt-4 text-white/40 text-sm md:text-base font-light tracking-wide max-w-md">
            Because if the cover does not impress you what else can?
          </p>
        </div>
      </div>

      {/* ── Bottom block: typewriter + subtitle ── */}
      <div className="relative">
        <h2 className="text-white/90 font-extrabold text-4xl md:text-6xl mb-4 leading-tight">
          I'm a{" "}
          <span className="text-white/90">
            {typed}
            <span className="inline-block w-0.75 h-[1em] bg-purple-400 ml-1 align-middle animate-pulse" />
          </span>
        </h2>

        <p className="text-white/70 text-base md:text-lg font-light mb-6">
          Currently, I'm a Software Developer at{" "}
          <span className="inline-flex items-center gap-1.5 text-purple-300 font-medium cursor-pointer hover:text-purple-300 transition-colors">
            {/* company icon placeholder */}
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-purple-500/20 text-xs">⚙</span>
            Pointmatrix IT Services
          </span>
        </p>

        <p className="text-white/50 text-sm md:text-base font-light max-w-xl leading-relaxed">
          A self-taught UI/UX designer, functioning in the industry for 3+ years now. I
          make meaningful and delightful digital products that create an
          equilibrium between user needs and business goals.
        </p>
      </div>

        {/* bottom divider */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-purple-500/30 to-transparent" />

    </section>
  );
}