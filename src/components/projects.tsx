import { BsGlobe } from "react-icons/bs";

const PROJECTS = [
  {
    id: 1,
    label: "Featured Project",
    title: "NeuraWeb – Futuristic AI Website Landing Design",
    description:
      "A sleek, dark-themed AI-powered landing page concept built in Figma. Designed for modern startups and futuristic digital products, it features glowing neon visuals, immersive UI, and a dynamic tone. The design encapsulates the cutting-edge possibilities of AI and tech, offering a glimpse into the future of online experiences for tech-forward companies.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    liveUrl: "#",
    imageLeft: false,
  },
  {
    id: 2,
    label: "Featured Project",
    title: "Apple Vision Pro – HR Software Design",
    description:
      "A futuristic HR software concept designed for Apple Vision Pro, built in Figma to reimagine attendance, leave tracking, and employee experience – all in one immersive interface.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    liveUrl: "#",
    imageLeft: true,
  },
];

function ProjectCard({ label, title, description, image, liveUrl, imageLeft }: any) {
  return (
    <div className={`relative flex flex-col ${imageLeft ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-0 md:gap-0 w-full`}>

      {/* Image */}
      <div className="relative w-full md:w-[58%] rounded-2xl overflow-hidden shrink-0 shadow-2xl shadow-purple-950/50 z-10">
        <img
          src={image}
          alt={title}
          className="w-full h-64 md:h-95 object-cover"
        />
        {/* dark overlay gradient */}
        <div className={`absolute inset-0 ${imageLeft
            ? "bg-linear-to-l from-[#0b0016]/60 to-transparent"
            : "bg-linear-to-r from-[#0b0016]/60 to-transparent"
          }`}
        />
      </div>

      {/* Text card — overlaps the image slightly */}
      <div className={`relative z-20 w-full md:w-[50%] ${imageLeft ? "md:-ml-10" : "md:-mr-10"} -mt-8 md:mt-0`}>
        <div className="flex flex-col gap-5">

          <span className="text-purple-400 text-xs font-semibold tracking-[0.2em] uppercase text-center">
            {label}
          </span>

          <h3 className="text-white font-extrabold text-2xl md:text-3xl leading-snug px-6 text-center">
            {title}
          </h3>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-7 md:p-9 shadow-xl shadow-black/30">
            <p className="text-white/70 text-sm md:text-base font-light leading-relaxed">
            {description}
          </p>
          </div>

          {/* Live link */}
          <a
            href={liveUrl}
            className="inline-flex items-center gap-2 text-white/60 hover:text-purple-400 transition-colors duration-200 w-fit"
          >
            {/* globe icon */}
            <BsGlobe size={20} />
          </a>
        </div>
      </div>

    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="lab" className="relative py-24 px-6 md:px-16 overflow-hidden">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-175 h-100 rounded-full bg-purple-700/10 blur-[130px]" />
      </div>

      {/* Heading */}
      <h2 className="relative text-white font-extrabold text-4xl md:text-6xl text-center mb-20 tracking-tight">
        Projects
      </h2>

      {/* Project list */}
      <div className="relative flex flex-col gap-24 max-w-6xl mx-auto">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

              {/* bottom divider */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-purple-500/30 to-transparent" />

    </section>
  );
}