import SpotlightCard from './effects/SpotlightCard';
import { foundationData } from '@/lib/data';
import SectionTitle from './SectionTitle';
import ChecklistBox from './ChecklistBox';
import Reveal from './Reveal';

export default function FoundationSection() {
  const { intro, protects, matters, coreComponents, challenges, opportunity } = foundationData;
  return (
    <section
      id="foundation"
      className="max-w-6xl mx-auto px-5 py-20 scroll-mt-20"
    >
      <SectionTitle
        number="00"
        label="Foundation"
        title="What is Cyber Security?"
      />
      <Reveal delay={0.1}>
        <p className="text-gray-300 max-w-2xl mb-10 leading-relaxed">{intro}</p>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-14">
        {coreComponents.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05}>
            <SpotlightCard className="p-4 rounded-xl bg-surface border border-border h-full">
              <div className="text-2xl mb-2">{c.icon}</div>
              <h4 className="font-semibold text-gray-100 text-sm mb-1">
                {c.title}
              </h4>
              <p className="text-xs text-muted mb-2 leading-relaxed">
                {c.desc}
              </p>
              <p className="text-xs font-mono text-secondary">{c.example}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="text-xl font-semibold text-gray-100 mb-6">
          Core Components of Cyber Security
        </h3>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-14">
        {coreComponents.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05}>
            <div className="p-4 rounded-xl bg-surface border border-border h-full">
              <div className="text-2xl mb-2">{c.icon}</div>
              <h4 className="font-semibold text-gray-100 text-sm mb-1">
                {c.title}
              </h4>
              <p className="text-xs text-muted mb-2 leading-relaxed">
                {c.desc}
              </p>
              <p className="text-xs font-mono text-secondary">{c.example}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="text-xl font-semibold text-gray-100 mb-6">
          ⚠️ Known Challenges
        </h3>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
        {challenges.map((c, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="p-4 rounded-xl bg-surface border border-border text-sm text-gray-300 flex items-center gap-2">
              <span>{c.icon}</span>
              {c.text}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
          <h3 className="text-xl font-semibold text-gray-100 mb-3">
            🚀 The Opportunity
          </h3>
          <p className="text-gray-300 mb-6 max-w-3xl leading-relaxed">
            {opportunity.text}
          </p>
          <div className="flex flex-wrap gap-3">
            {opportunity.paths.map((p) => (
              <div
                key={p.title}
                className="px-4 py-2 rounded-full bg-background/50 border border-border text-sm flex items-center gap-2 text-gray-200"
              >
                <span>{p.icon}</span>
                {p.title}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}