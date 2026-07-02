import HeroSection from "@/components/HeroSection";
import AboutMe from "@/components/AboutMe";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Landing Area */}
      <HeroSection />

      {/* About Me Section */}
      <AboutMe />

      {/* Skills & Technical Stack Section */}
      <Skills />

      {/* Projects Grid Section */}
      <Projects />

      {/* User-Friendly Contact Form Section */}
      <ContactSection />
    </div>
  );
}
