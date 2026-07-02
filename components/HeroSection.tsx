export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8 bg-background-dark"
    >
      {/* Decorative Radial Background Gradients (Accent Glows) */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-accent/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 md:w-96 md:h-96 rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Intro Chip */}
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-background-card border border-border-dark text-accent mb-6 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Full-Stack Systems Engineer
        </span>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Translating <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-hover">Analytical Rigor</span> <br />
          into Scalable Systems
        </h1>

        {/* Framing physicists' background */}
        <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
          Leveraging a background in <span className="text-white font-medium">Physics</span> to apply logical reasoning, mathematical foundations, and deterministic modeling to engineer high-throughput backend systems, developer tools, and responsive interfaces.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-accent text-background-dark hover:bg-accent-hover font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_25px_rgba(34,211,238,0.45)] text-center transform hover:-translate-y-0.5"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-background-card text-white hover:text-accent font-semibold border border-border-dark hover:border-accent transition-all duration-300 text-center transform hover:-translate-y-0.5 glow-effect"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
