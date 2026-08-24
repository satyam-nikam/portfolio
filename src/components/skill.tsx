import { AiTwotoneDatabase } from "react-icons/ai";
import { GrMysql } from "react-icons/gr";
import {
    SiDocker,
    SiExpress,
    SiFigma,
    SiGit,
    SiGithub,
    SiHtml5,
    SiJavascript,
    SiMongodb,
    SiNextdotjs,
    SiNodedotjs,
    SiPostman,
    SiReact,
    SiRedux,
    SiTailwindcss,
    SiTypescript,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

const SKILL_GROUPS = [
    {
        label: "Frontend",
        description: "Interfaces that feel fast, clear, and considered.",
        skills: [
            { name: "React.js", icon: <SiReact /> },
            { name: "Next.js", icon: <SiNextdotjs /> },
            { name: "JavaScript", icon: <SiJavascript /> },
            { name: "TypeScript", icon: <SiTypescript /> },
            { name: "HTML & CSS", icon: <SiHtml5 /> },
            { name: "Tailwind CSS", icon: <SiTailwindcss /> },
        ],
    },
    {
        label: "State Management",
        description: "A way to share state across the app without props.",
        skills: [
            { name: "Redux", icon: <SiRedux /> },
            { name: "Zustand", icon: <AiTwotoneDatabase /> },
            { name: "Context API", icon: <TbApi /> },
        ],
    },
    {
        label: "Backend & Data",
        description: "Reliable foundations for products that scale.",
        skills: [
            { name: "Node.js", icon: <SiNodedotjs /> },
            { name: "Express.js", icon: <SiExpress /> },
            { name: "MongoDB", icon: <SiMongodb /> },
            { name: "SQL", icon: <GrMysql /> },
        ],
    },
    {
        label: "Workflow",
        description: "From first wireframe to a polished release.",
        skills: [
            { name: "Docker", icon: <SiDocker /> },
            { name: "Git", icon: <SiGit /> },
            { name: "GitHub", icon: <SiGithub /> },
            { name: "VS Code", icon: <VscVscode /> },
            { name: "Postman", icon: <SiPostman /> },
        ],
    },
];

export default function Skill() {
    return (
        <section id="skills" className="relative overflow-hidden px-6 py-24 md:px-16">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute top-1/2 left-1/2 h-75 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-700/10 blur-[120px]" />
            </div>

            <div className="relative mx-auto max-w-6xl">
                <div className="mb-16 text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-purple-400">
                        My toolkit
                    </p>
                    <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl">
                        Skills & Tools
                    </h2>
                    <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-white/50 md:text-base">
                        The technologies and practices I use to turn thoughtful ideas into dependable digital experiences.
                    </p>
                </div>

                <div className="grid gap-10 md:grid-cols-4 md:gap-6">
                    {SKILL_GROUPS.map(({ label, description, skills }) => (
                        <div key={label}>
                            <div className="mb-5 border-l border-purple-400/60 pl-4">
                                <h3 className="text-lg font-bold text-white">{label}</h3>
                                <p className="mt-1 text-xs leading-relaxed text-white/40">{description}</p>
                            </div>

                            <div className="grid gap-3">
                                {skills.map(({ name, icon }) => (
                                    <div
                                        key={name}
                                        className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-purple-500/10"
                                    >
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-purple-400/20 bg-purple-950/50 text-2xl text-purple-300 transition-colors duration-300 group-hover:text-white">
                                            {icon}
                                        </div>
                                        <span className="text-sm font-semibold text-white/80 transition-colors duration-300 group-hover:text-white">
                                            {name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-linear-to-r from-transparent via-purple-500/30 to-transparent" />
        </section>
    );
}