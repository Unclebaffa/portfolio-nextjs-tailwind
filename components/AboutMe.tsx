export default function AboutMe() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-background-dark border-t border-border-dark/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            My Journey<span className="text-accent font-black">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded mx-auto md:mx-0" />
        </div>

        {/* Section Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Paragraph Description */}
          <div className="lg:col-span-7 space-y-6 text-text-secondary text-base leading-relaxed">
            <p>
              My path to software engineering began in the laboratory. While studying physics, I was trained to dismantle complex physical phenomena into fundamental equations. I spent my days designing simulations, modelling systems, and analyzing data patterns to find order in chaos.
            </p>
            <p>
              Eventually, I realized that my passion lay in the tools themselves—the algorithms that processed the simulations, the database designs that kept state consistent, and the architecture that scaled computational workloads. I discovered that code is the ultimate playground for logical deduction.
            </p>
            <p>
              Today, I translate that mathematical rigor and scientific curiosity into building production-ready web systems. Whether it is debugging concurrent processes, designing a normalized relational database schema, or building responsive UIs, I approach every engineering challenge with the same systematic, first-principles methodology.
            </p>
            <p>
              My goal is always simple: write clean, deterministic code, minimize resource bottlenecks, and create intuitive user experiences that hide the complex system architecture beneath them.
            </p>
          </div>

          {/* Interactive Philosophy Card (Right Side) */}
          <div className="lg:col-span-5">
            <div className="glass p-8 rounded-2xl relative overflow-hidden group shadow-xl">
              {/* Corner Accent Glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 blur-xl pointer-events-none group-hover:bg-accent/20 transition-all duration-300" />

              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-accent text-lg">⌬</span> Engineering Principles
              </h3>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-0.5">✓</span>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Deterministic State</h4>
                    <p className="text-text-secondary text-xs mt-0.5">Minimize side effects and ensure predictable state flows across components and APIs.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-0.5">✓</span>
                  <div>
                    <h4 className="text-white font-semibold text-sm">First-Principles Design</h4>
                    <p className="text-text-secondary text-xs mt-0.5">Understand problems at their core rather than patching symptoms with superficial hacks.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-0.5">✓</span>
                  <div>
                    <h4 className="text-white font-semibold text-sm">Performance Budgeting</h4>
                    <p className="text-text-secondary text-xs mt-0.5">Treat memory allocation, CPU cycles, and network payloads as scarce physical resources.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
