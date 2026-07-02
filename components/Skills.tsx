import { SKILLS } from "@/constants";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-background-dark border-t border-border-dark/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Technical Stack<span className="text-accent font-black">.</span>
          </h2>
          <div className="h-1 w-12 bg-accent rounded mx-auto md:mx-0" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((category) => (
            <div
              key={category.category}
              className="glass p-8 rounded-2xl shadow-xl flex flex-col justify-between hover:border-accent/40 transition-colors duration-300 group"
            >
              <div>
                {/* Category Title */}
                <h3 className="text-lg font-bold text-white mb-6 border-b border-border-dark/80 pb-3 group-hover:text-accent transition-colors duration-300">
                  {category.category}
                </h3>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex flex-col px-3 py-2 rounded-lg bg-background-dark/85 border border-border-dark hover:border-accent/30 transition-colors duration-300"
                    >
                      <span className="text-white text-sm font-semibold">
                        {skill.name}
                      </span>
                      {skill.level && (
                        <span className="text-accent text-[10px] font-medium tracking-wide uppercase mt-0.5">
                          {skill.level}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
