import { skillGroups } from "../utils/data";

const Skills = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full border-b border-border scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <h2
          id="skills-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-8"
        >
          Skills
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-card border border-border bg-surface p-6"
            >
              <h3 className="text-sm font-semibold text-ink border-b border-border pb-3 mb-4">
                {group.category}
              </h3>
              <ul className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
