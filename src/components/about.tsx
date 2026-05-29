import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { IoDocumentTextOutline } from "react-icons/io5";
import { Tooltip } from "react-tooltip";

const SOCIALS = [
  {
    label: "Resume",
    href: "/Satyam_Nikam_React.pdf",
    icon: <IoDocumentTextOutline size={24} />,
    gradient: "from-pink-500 via-purple-500 to-orange-400",
    download: "Satyam_Nikam_React.pdf",
  },
  {
    label: "GitHub",
    href: "https://github.com/satyam-nikam/",
    icon: <FaGithub size={24} />,
    gradient: "from-gray-600 to-gray-800",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/satyam-nikam",
    icon: <FaLinkedin size={24} />,
    gradient: "from-blue-600 to-blue-800",
  },
];

export default function ContactSection() {
  return (
    <>
      <section id="about" className="relative py-24 px-6 overflow-hidden">
        {/* top divider */}
        {/* <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-purple-500/30 to-transparent" /> */}

        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-125 h-62.5 rounded-full bg-purple-700/10 blur-[100px]" />
        </div>

        <div className="relative flex flex-col items-center text-center gap-7 max-w-2xl mx-auto">
          {/* Heading */}
          <h2 className="text-white font-extrabold text-5xl md:text-6xl tracking-tight">
            Contact
          </h2>

          {/* Subtitle */}
          <p className="text-white/50 text-sm md:text-base font-light leading-relaxed max-w-lg">
            I'm currently looking to join a cross-functional team where I can build impactful and scalable web applications. As a MERN Stack and Full Stack Developer, I enjoy creating modern, responsive, and user-focused digital experiences.
          </p>

          {/* Email */}
          <a
            href="mailto:satyamnikam66.sn@gmail.com"
            className="text-white font-semibold text-base md:text-lg hover:text-purple-400 transition-colors duration-200"
          >
            satyamnikam66.sn@gmail.com
          </a>

          {/* Social icons */}
          <div className="flex items-center gap-4 mt-2">
            {SOCIALS.map(({ label, href, icon, gradient, download }) => (
              <>
                <a
                  key={label}
                  href={href}
                  target={download ? undefined : "_blank"}
                  rel={download ? undefined : "noopener noreferrer"}
                  data-tooltip-id="social-tooltip"
                  data-tooltip-content={label}
                  download={download}
                  aria-label={label}
                  className={`w-11 h-11 rounded-full bg-linear-to-br ${gradient} flex items-center justify-center text-white hover:scale-110 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-200`}
                >
                  {icon}
                </a>
              </>
            ))}
          </div>
          <Tooltip id="social-tooltip" />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-6 px-6 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-purple-500/20 to-transparent" />
        <p className="text-white/30 text-xs md:text-sm font-light">
          © 2026 Satyam Nikam. All rights reserved.
        </p>
      </footer>
    </>
  );
}
