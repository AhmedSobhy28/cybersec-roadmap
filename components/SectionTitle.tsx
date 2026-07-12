import Reveal from './Reveal';
import ScrambleText from './effects/ScrambleText';

export default function SectionTitle({ number, label, title }: { number: string; label: string; title: string }) {
  return (
    <Reveal className="relative mb-10">
      <span className="absolute -top-10 -left-2 text-[7rem] font-bold text-surface2 select-none leading-none -z-10 font-mono">{number}</span>
      <p className="font-mono text-xs text-secondary mb-2">{label}</p>
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-50"><ScrambleText text={title} /></h2>
    </Reveal>
  );
}