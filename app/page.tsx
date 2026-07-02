import HeroSection from "@/components/HeroSection";
import AboutMe from "@/components/AboutMe";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Landing Area */}
      <HeroSection />

      {/* About Me Section */}
      <AboutMe />

      {/* Skills & Technical Stack Section */}
      <Skills />

      {/* Projects Section Placeholder (To be implemented) */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-background-dark border-t border-border-dark/30">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Projects<span className="text-accent font-black">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded mx-auto mb-8" />
          <p className="text-text-secondary max-w-lg mx-auto">
            Showcase of engineering projects coming soon.
          </p>
        </div>
      </section>

      {/* Contact Section Placeholder (To be implemented) */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-background-dark border-t border-border-dark/30">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Get In Touch<span className="text-accent font-black">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded mx-auto mb-8" />
          <p className="text-text-secondary max-w-lg mx-auto">
            Contact form and email options coming soon.
          </p>
        </div>
      </section>
    </div>
  );
}
