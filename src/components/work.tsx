import ExperienceCard from "./card";

const EXPERIENCES = [
  {
    icon: "⭐",
    title: "Full Stack Developer(MERN) – PointMatrix IT Services",
    description:
      "WebHR automates all of your company's HR processes such as Recruitment, Onboarding, Payroll, Time & Attendance, Leaves & PTO, Performance, and much more.",
    learnMoreUrl: "https://www.pointmatrix.com/",
  },
  {
    icon: "🕐",
    title: "Freelance Developer(REACT) – Self Employed",
    description:
      "WebHR Kiosk is a time clock kiosk that allows you to clock in and out of your work. It is a simple and easy to use app that allows you to clock in and out of your work.",
    learnMoreUrl: "#",
  },
  {
    icon: "🤖",
    title: "Frontend Developer(REACT) – eClerx Services Pvt Ltd",
    description:
      "Somezing is an AI-Powered Agents platform to Automate Your Workflows. It is a simple and easy to use app that allows you to automate your workflows.",
    learnMoreUrl: "https://eclerx.com/",
  },
  // {
  //   icon: "📁",
  //   title: "FileIT – File Sharing App",
  //   description:
  //     "FileIT is a file sharing app that allows you to share files with your friends and family. It is a simple and easy to use app that allows you to share files with your friends and family.",
  //   learnMoreUrl: "#",
  // },
];

export default function WorkExperience() {
  return (
    <section id="experience" className="relative py-24 px-6 md:px-16 overflow-hidden">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-75 rounded-full bg-purple-700/10 blur-[120px]" />
      </div>

      {/* Heading */}
      <h2 className="relative text-white font-extrabold text-4xl md:text-6xl text-center mb-16 tracking-tight">
        Work Experience
      </h2>

      {/* 2-col grid */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {EXPERIENCES.map((exp) => (
          <ExperienceCard key={exp.title} {...exp} />
        ))}
      </div>

              {/* bottom divider */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-purple-500/30 to-transparent" />

    </section>
  );
}