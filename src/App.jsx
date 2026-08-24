import "./App.css";
import ContactSection from "./components/about";
import HeroSection from "./components/hero";
import Navbar from "./components/navbar";
import ProjectsSection from "./components/projects";
import Skill from "./components/skill";
import WorkExperience from "./components/work";

function App() {
  return (
    <div className="w-full min-h-screen bg-linear-to-br from-[#0b0016] via-[#140021] to-[#1a002b]">
      <Navbar />
      <HeroSection />
      <WorkExperience />
      <ProjectsSection />
      <Skill />
      <ContactSection />
    </div>
  );
}

export default App;
