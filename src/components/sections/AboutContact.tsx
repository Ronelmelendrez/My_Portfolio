import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import Container from "../common/Container";
import Reveal from "../common/Reveal";
import { Button } from "@/components/ui/Button";
import { CONTACT_EMAIL, MAILTO_HREF } from "@/components/sections/Contact";

const links = [
  {
    title: "Email",
    value: CONTACT_EMAIL,
    href: MAILTO_HREF,
    icon: FiMail,
  },
  {
    title: "LinkedIn",
    value: "Ronel Melendrez",
    href: "https://www.linkedin.com/in/ronel-melendrez-a1a5022ba/",
    icon: FiLinkedin,
  },
  {
    title: "GitHub",
    value: "Ronelmelendrez",
    href: "https://github.com/Ronelmelendrez",
    icon: FiGithub,
  },
] as const;

export default function AboutContact() {
  return (
    <section id="about-contact" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <div className="contact-banner">
            <span className="contact-shape contact-shape-1" aria-hidden />
            <span className="contact-shape contact-shape-2" aria-hidden />
            <span className="contact-shape contact-shape-3" aria-hidden />
            <div className="contact-banner-content">
              <p className="contact-banner-accent font-mono text-[11px] font-medium uppercase tracking-[0.16em]">
                Let&apos;s connect
              </p>
              <h2 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3rem)] font-bold leading-[1.15] tracking-tight text-white">
                Have an idea worth{" "}
                <span className="contact-banner-accent">building?</span>
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/85">
                I am always interested in meaningful projects, technical
                discussions, and opportunities to collaborate with people who
                enjoy building useful things.
              </p>
              <div className="mt-8">
                <Button asChild size="lg">
                  <a href={MAILTO_HREF}>
                    <FiMail size={16} aria-hidden />
                    Send me a message
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {links.map(({ title, value, href, icon: Icon }) => (
              <a
                key={title}
                href={href}
                target={title === "Email" ? undefined : "_blank"}
                rel={title === "Email" ? undefined : "noreferrer"}
                className="contact-info"
              >
                <span className="contact-icon-tile" aria-hidden>
                  <Icon size={17} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[14.5px] font-semibold">
                    {title}
                  </h3>
                  <p className="text-dim mt-0.5 break-words text-[13.5px] leading-relaxed">
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
