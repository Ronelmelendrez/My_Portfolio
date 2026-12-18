import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiMail } from "react-icons/fi";
import Container from "../common/Container";
import LazyImage from "../common/LazyImage";
import Reveal from "../common/Reveal";
import { Button } from "@/components/ui/Button";
import meImage from "@/assets/images/me.webp";
import { profile } from "@/data/about";

export default function AboutHero() {
  return (
    <section className="pb-20 pt-10 md:pb-[120px] md:pt-14">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <Reveal>
          <Button asChild variant="outline" size="sm" className="mb-8">
            <Link to="/">
              <FiArrowLeft size={14} aria-hidden />
              Back to Home
            </Link>
          </Button>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
            Introduction
          </p>
          <h1 className="font-display mt-4 text-[clamp(2.7rem,7vw,5rem)] font-bold leading-[1.02] tracking-[-0.045em]">
            Turning ideas into{" "}
            <span className="grad-text">practical digital solutions.</span>
          </h1>
          <p className="text-dim mt-6 max-w-[42rem] text-lg leading-relaxed">
            {profile.introduction}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <span key={interest} className="skill-chip">
                {interest}
              </span>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/projects">
                Explore Projects
                <FiArrowRight size={16} aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">
                <FiMail size={16} aria-hidden />
                Get in Touch
              </Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex justify-center lg:justify-end">
          <figure className="relative w-full max-w-[470px]">
            <div
              aria-hidden
              className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl"
            />
            <div className="surface relative overflow-hidden rounded-[28px] p-3">
              <div className="overflow-hidden rounded-[20px]">
                <LazyImage
                  src={meImage}
                  alt="Portrait of Ronel Melendrez"
                  wrapperClassName="aspect-[4/5]"
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-4">
                <div>
                  <p className="font-display text-sm font-semibold">
                    {profile.name}
                  </p>
                  <p className="text-dim mt-1 text-[12px]">{profile.title}</p>
                </div>
                <span
                  className="h-2.5 w-2.5 rounded-full bg-success"
                  aria-label="Available"
                />
              </div>
            </div>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
