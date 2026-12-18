import { Link } from "react-router-dom";
import { FiArrowRight, FiAward, FiMapPin } from "react-icons/fi";
import Reveal from "../common/Reveal";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import LazyImage from "../common/LazyImage";
import SocialLinks from "../common/SocialLinks";
import meImage from "@/assets/images/me.webp";
import { Button } from "@/components/ui/Button";

const paragraphs = [
  "I'm an Information Technology student, software developer, and startup builder driven by one goal — turning ideas into practical digital products. I build full-stack applications, explore AI, and sharpen my skills through hands-on projects.",
  "I'm currently building Farm2Home, a fresh vegetable delivery platform that spans a customer mobile app, an admin dashboard, a marketing website, and a shared backend. I care deeply about clean, scalable architecture and organize applications by feature to keep code modular, maintainable, and easy to evolve.",
] as const;

const details = [
  { icon: FiMapPin, label: "Based in Ampayon, Butuan City." },
  {
    icon: FiAward,
    label: "B.S. Information Technology student, Caraga State University.",
  },
] as const;

function Portrait() {
  return (
    <div className="aspect-square w-full max-w-[320px] overflow-hidden rounded-full border border-border shadow-[var(--shadow-card)]">
      <LazyImage
        src={meImage}
        alt="Portrait of Ronel Melendrez"
        wrapperClassName="h-full w-full"
        className="h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-20 md:py-[120px]">
      <Container className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="order-2 md:order-1">
          <div className="w-full max-w-[540px]">
            <Reveal>
              <SectionTitle
                eyebrow="About"
                title="A little about me."
                subtitle="IT student · Software developer · Startup builder"
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="space-y-5">
                {paragraphs.map((text) => (
                  <p
                    key={text.slice(0, 24)}
                    className="text-base leading-relaxed text-dim"
                  >
                    {text}
                  </p>
                ))}
              </div>

              <address className="mt-8 space-y-3 not-italic">
                {details.map(({ icon: Icon, label }) => (
                  <p
                    key={label}
                    className="grid grid-cols-[20px_1fr] items-start gap-x-3 text-[15px] leading-relaxed text-dim"
                  >
                    <span className="flex justify-center pt-0.5 text-cyan">
                      <Icon size={16} aria-hidden />
                    </span>
                    <span>{label}</span>
                  </p>
                ))}
              </address>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <SocialLinks />
                <Button asChild className="group">
                  <Link to="/about">
                    More About Me
                    <FiArrowRight
                      size={15}
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="order-1 flex justify-center md:order-2">
          <Portrait />
        </Reveal>
      </Container>
    </section>
  );
}
