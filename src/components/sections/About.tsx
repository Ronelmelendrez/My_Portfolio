import { FiAward, FiMapPin } from 'react-icons/fi';
import Reveal from '../common/Reveal';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';
import LazyImage from '../common/LazyImage';
import SocialLinks from '../common/SocialLinks';
import meImage from '@/assets/images/me.webp';

const paragraphs = [
  "I'm a student and startup builder driven by one goal — turning ideas into real-world digital products. I build full-stack applications, explore AI, and sharpen my skills continuously through hands-on projects.",
  "I'm currently building Farm2Home, a fresh vegetable delivery platform that spans a customer mobile app, an admin dashboard, a marketing website, and a shared backend. I care deeply about clean, scalable architecture and organize applications by feature to keep code modular, maintainable, and easy to evolve.",
] as const;

const details = [
  { icon: FiMapPin, label: 'Based in Ampayon, Butuan City.' },
  {
    icon: FiAward,
    label: 'B.S. Information Technology student, Caraga State University.',
  },
] as const;

function Portrait() {
  return (
    <figure className="relative w-72 md:w-80 lg:w-96">
      {/* Glow */}
      <div
        aria-hidden
        className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-accent to-primary opacity-40 blur-2xl"
      />

      <div className="relative aspect-square overflow-hidden rounded-full border border-border bg-card">
        <LazyImage
          src={meImage}
          alt="Portrait of Ronel Melendrez"
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>
    </figure>
  );
}

export default function About() {
  return (
    <section id="about" className="py-20 md:py-[120px]">
      <Container className="grid grid-cols-1 items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <Reveal>
          <SectionTitle eyebrow="ABOUT" title="The engineer behind the code." />

          <div className="space-y-5">
            {paragraphs.map((text) => (
              <p key={text.slice(0, 24)} className="text-dim text-[16px] leading-relaxed">
                {text}
              </p>
            ))}
          </div>

          <div className="mt-8 space-y-5 border-t border-border pt-6">
            <address className="space-y-2.5 not-italic">
              {details.map(({ icon: Icon, label }) => (
                <p
                  key={label}
                  className="text-dim flex items-start gap-2.5 text-[15px] leading-relaxed"
                >
                  <Icon size={16} aria-hidden className="mt-0.5 shrink-0 text-primary" />
                  {label}
                </p>
              ))}
            </address>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
                Elsewhere
              </span>
              <SocialLinks />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex justify-center md:justify-end">
          <Portrait />
        </Reveal>
      </Container>
    </section>
  );
}
