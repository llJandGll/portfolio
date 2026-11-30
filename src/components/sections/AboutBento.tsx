import { Compass, Globe2 } from 'lucide-react';
import { profile } from '@/data';
import { BentoCard } from '@/components/ui/BentoCard';

export function AboutBento() {
  const { about, languages } = profile;

  return (
    <section
      id="sobre-mi"
      aria-labelledby="sobre-mi-heading"
      className="border-b border-line/70"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <h2
            id="sobre-mi-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {about.title}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12">
          <BentoCard className="p-6 sm:p-7 md:col-span-7">
            <div className="flex items-center gap-2.5 text-ink">
              <Compass className="h-4 w-4 text-accent" aria-hidden="true" />
              <h3 className="text-base font-semibold">{about.profileHeading}</h3>
            </div>

            {about.paragraphs.map((segments, index) => (
              <p
                key={index}
                className={[
                  'max-w-[68ch] text-sm leading-relaxed text-ink-secondary sm:text-[15px]',
                  index === 0 ? 'mt-4' : 'mt-3',
                ].join(' ')}
              >
                {segments.map((segment, segIdx) =>
                  segment.highlight ? (
                    <span key={segIdx} className="font-medium text-ink">
                      {segment.text}
                    </span>
                  ) : (
                    <span key={segIdx}>{segment.text}</span>
                  )
                )}
              </p>
            ))}
          </BentoCard>

          <BentoCard className="p-6 sm:p-7 md:col-span-5">
            <div className="flex items-center gap-2.5 text-ink">
              <Globe2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              <h3 className="text-base font-semibold">
                {about.languagesHeading}
              </h3>
            </div>

            <dl className="mt-4 space-y-3">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-xl border border-line bg-subtle/60 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-sm font-semibold text-ink">
                      {lang.name}
                    </dt>
                    <dd className="font-mono text-xs text-ink-secondary">
                      {lang.level}
                    </dd>
                  </div>
                  {lang.certification && (
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {lang.certification}
                    </p>
                  )}
                </div>
              ))}
            </dl>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
