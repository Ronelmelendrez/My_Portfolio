import type { SVGProps } from 'react';
import Reveal from '../common/Reveal';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';

/** Outlined device illustrations, drawn in the section's blue accent. */
function WebArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 260 170" fill="none" aria-hidden {...props}>
      <rect x="12" y="18" width="236" height="134" rx="12" />
      <path d="M12 44h236" />
      <circle cx="30" cy="31" r="3.5" fill="currentColor" stroke="none" opacity="0.8" />
      <circle cx="46" cy="31" r="3.5" fill="currentColor" stroke="none" opacity="0.55" />
      <circle cx="62" cy="31" r="3.5" fill="currentColor" stroke="none" opacity="0.35" />
      <path d="M88 72 58 96l30 24" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M172 72l30 24-30 24" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M142 66l-24 60" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function MobileArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 260 170" fill="none" aria-hidden {...props}>
      {/* tablet behind */}
      <rect x="92" y="16" width="98" height="128" rx="10" />
      <circle cx="141" cy="132" r="3.5" fill="currentColor" stroke="none" opacity="0.8" />
      {/* laptop */}
      <rect x="166" y="82" width="76" height="58" rx="8" />
      <path d="M156 152h96l6 10H150l6-10Z" />
      {/* phone */}
      <rect x="42" y="52" width="60" height="108" rx="10" />
      <path d="M64 150h16" strokeLinecap="round" />
    </svg>
  );
}

function UiUxArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 260 170" fill="none" aria-hidden {...props}>
      <rect x="38" y="22" width="184" height="122" rx="12" />
      <rect x="54" y="38" width="152" height="90" rx="8" opacity="0.55" />
      <path d="M28 152h204l8 12H20l8-12Z" />
      <path
        d="M118 66l34 34-16-3-8 14-7-4 8-13-13-8 2-20Z"
        fill="currentColor"
        stroke="none"
        opacity="0.9"
      />
    </svg>
  );
}

function ApiArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 260 170" fill="none" aria-hidden {...props}>
      <rect x="40" y="28" width="180" height="114" rx="12" />
      <path d="M40 54h180" />
      <circle cx="58" cy="41" r="3.5" fill="currentColor" stroke="none" opacity="0.8" />
      <circle cx="74" cy="41" r="3.5" fill="currentColor" stroke="none" opacity="0.55" />
      <circle cx="90" cy="41" r="3.5" fill="currentColor" stroke="none" opacity="0.35" />
      <path d="M64 78h10" strokeLinecap="round" strokeWidth="5" />
      <path d="M92 78h104" strokeLinecap="round" strokeWidth="5" opacity="0.6" />
      <path d="M64 104h10" strokeLinecap="round" strokeWidth="5" />
      <path d="M92 104h72" strokeLinecap="round" strokeWidth="5" opacity="0.6" />
      <circle cx="188" cy="104" r="6" />
      <path d="M64 128h10" strokeLinecap="round" strokeWidth="5" />
      <path d="M92 128h88" strokeLinecap="round" strokeWidth="5" opacity="0.6" />
    </svg>
  );
}

const services = [
  { Art: WebArt, title: 'Web Development', desc: 'Full-stack web apps built for speed, SEO, and long-term maintainability.' },
  { Art: MobileArt, title: 'Mobile Development', desc: 'Cross-platform apps with React Native that feel genuinely native.' },
  { Art: UiUxArt, title: 'UI/UX Design', desc: 'Interfaces designed around what people actually need to do.' },
  { Art: ApiArt, title: 'API Development', desc: 'Clean, documented APIs that other teams enjoy building on.' },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle eyebrow="SERVICES" title="What I can take off your plate." />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ Art, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.06} className="h-full">
              <article className="svc-card group h-full">
                <div className="svc-art">
                  <Art className="h-auto w-full max-w-[220px]" />
                </div>
                <h3 className="font-display mt-7 text-[19px] font-semibold leading-snug">
                  {title}
                </h3>
                <p className="text-dim mt-2.5 text-[13.5px] leading-relaxed">{desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
