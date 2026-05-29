export default function ExperienceCard({ icon, title, description, learnMoreUrl = "#" }) {
  return (
    <div className="relative rounded-2xl border border-purple-500/20 bg-[#0f0020]/60 backdrop-blur-sm p-8 flex flex-col gap-6 hover:border-purple-500/40 transition-colors duration-300 group overflow-hidden">
      
      {/* subtle inner glow on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-purple-600/5" />

      {/* Icon + Title row */}
      <div className="flex items-center gap-4">
        <div className="shrink-0 w-14 h-14 rounded-xl bg-purple-900/40 border border-purple-500/20 flex items-center justify-center text-3xl">
          {icon}
        </div>
        <h3 className="text-white font-bold text-lg md:text-xl leading-snug">
          {title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-white/50 text-sm md:text-base font-light leading-relaxed">
        {description}
      </p>

      {/* Learn More */}
      <a
        href={learnMoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-white/80 text-xs font-semibold tracking-[0.15em] uppercase hover:text-purple-400 transition-colors duration-200 mt-auto"
      >
        Learn More <span className="text-base">→</span>
      </a>
    </div>
  );
}