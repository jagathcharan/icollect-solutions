import { IMAGES } from '../data/siteData';
import { Reveal, RevealItem, RevealStagger } from './Reveal';

const VISUALS = [
  {
    src: IMAGES.teleCompliance,
    label: 'Tele Operations',
    title: 'Structured Follow-up Floors',
    description:
      'Trained tele-collections teams operating within regulated calling windows with full interaction logging.',
  },
  {
    src: IMAGES.fieldOperations,
    label: 'Field Network',
    title: 'Authorized On-Ground Visits',
    description:
      'Verified field officers supporting borrower liaison, documentation pickup, and recovery coordination.',
  },
] as const;

export function OperationsVisualSection() {
  return (
    <section className="w-full py-space-2xl bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <Reveal className="max-w-3xl mb-space-2xl">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
            Brand Operations
          </span>
          <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface font-bold mt-space-xs tracking-tight [text-wrap:balance]">
            Built Around Professional Engagement Across Channels.
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm leading-relaxed">
            From centralized tele-desks to authorized field coverage, every I Collect Solutions
            workflow is designed for clarity, compliance, and measurable recovery outcomes.
          </p>
        </Reveal>

        <RevealStagger className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {VISUALS.map((item) => (
            <RevealItem key={item.title}>
              <article className="group relative overflow-hidden rounded-xl shadow-sm bg-surface-container-lowest lift-card h-full">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-container/85 via-primary-container/20 to-transparent" />
                  <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded bg-secondary text-on-secondary font-label-sm text-label-sm font-bold uppercase tracking-wider">
                    {item.label}
                  </span>
                </div>
                <div className="p-space-lg space-y-space-xs">
                  <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
