import { Hero } from '../components/Hero';
import { Philosophy } from '../components/Philosophy';
import { Ecosystem } from '../components/Ecosystem';
import { EmotionalStatement } from '../components/EmotionalStatement';
import { Vision } from '../components/Vision';
import { Curiosity } from '../components/Curiosity';
import { Waitlist } from '../components/Waitlist';
import { KolamDivider } from '../components/KolamDivider';

export function HomePage() {
  return (
    <div className="animate-fade-in">
      <Hero />
      <KolamDivider />

      <Philosophy />
      <KolamDivider />

      <Ecosystem />
      <KolamDivider />

      <EmotionalStatement />
      <KolamDivider />

      <Vision />
      <KolamDivider />

      <Curiosity />
      <KolamDivider />

      <Waitlist />
    </div>
  );
}
