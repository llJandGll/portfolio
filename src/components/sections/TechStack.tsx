import { skillGroups, skillsSection } from '@/data';
import { BentoCard } from '@/components/ui/BentoCard';
import { SkillIcon } from '@/components/ui/SkillIcon';

export function TechStack() {
  return (
    <section
      id="habilidades"
      aria-labelledby="habilidades-heading"
      className="border-b border-line/70"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <h2
            id="habilidades-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {skillsSection.title}
          </h2>
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-base">
            {skillsSection.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <BentoCard key={group.id} className="flex flex-col p-6">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <h3 className="text-base font-semibold text-ink">
                  {group.title}
                </h3>
                <span className="font-mono text-xs tabular-nums text-ink-muted">
                  {group.items.length}
                </span>
              </div>

              <ul className="mt-5 grid grid-cols-2 gap-3">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-line bg-subtle/60 p-3.5 text-center transition-colors duration-150 hover:border-line-strong"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink">
                      <SkillIcon icon={skill.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-medium leading-snug text-ink sm:text-[13px]">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
