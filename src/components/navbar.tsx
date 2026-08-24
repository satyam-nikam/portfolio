import { useEffect, useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const links = ["home", "experience", "lab", "skills", "about"];

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    links.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.4 } // section must be 40% visible to become active
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#0b0016]/40 border-b border-purple-500/10">
      <div className="max-w-6xl mx-auto px-6 h-25 flex items-center justify-between">
        <span className="font-playwrite text-lg tracking-[0.2em] text-purple-200/90 font-medium select-none">
          Satyam Nikam
        </span>
        <ul className="flex items-center gap-8 list-none">
          {links.map((link) => (
            <li key={link}>
              <button
                onClick={() => {
                  setActive(link);
                  document.getElementById(link)?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`relative text-[0.7rem] tracking-[0.2em] uppercase transition-colors duration-200 cursor-pointer bg-transparent border-none pb-1
                  ${active === link ? "text-purple-200" : "text-purple-400/50 hover:text-purple-300/80"}`}
              >
                {link}
                {active === link && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-400 shadow-[0_0_6px_rgba(192,132,252,0.8)]" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}