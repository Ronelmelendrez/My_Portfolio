import { motion } from "framer-motion";
import Ballpit from "../Ballpit";
import Container from "../common/Container";
import { Button } from "@/components/ui/Button";
import Counter from "../common/Counter";
import TypedCode from "./TypedCode";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden py-14 md:py-12"
    >
      <div className="absolute inset-0 opacity-[0.1] sm:opacity-[0.14]">
        <Ballpit
          count={60}
          gravity={0.01}
          friction={0.9975}
          wallBounce={0.95}
          followCursor
        />
      </div>
      <Container className="relative z-10 grid grid-cols-1 items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
        <div className="hero-copy">
          <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-success">
              <span
                className="h-1.5 w-1.5 rounded-full bg-success"
                aria-hidden="true"
              />
              Available for new projects
            </span>
          </div>

          <h1 className="mb-5 max-w-[20ch] font-display text-[clamp(2.35rem,4.7vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.05em]">
            Building software
            <br />
            that ships <span className="grad-text">without drama.</span>
          </h1>

          <p className="text-dim mb-6 max-w-[500px] text-base leading-[1.7] sm:text-[17px]">
            I turn ambiguous product ideas into fast, reliable systems — from
            the database schema to the final pixel.
          </p>

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#contact">Start a project →</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#projects">See selected work ↓</a>
            </Button>
          </div>

          <div className="grid max-w-[500px] grid-cols-3 gap-3 border-t border-border pt-5 sm:gap-6">
            <div className="min-w-0">
              <Counter
                target={2}
                className="font-display block text-[26px] font-semibold leading-none sm:text-[30px]"
              />
              <span className="text-dim mt-2 block text-[11px] leading-snug sm:text-xs">
                Years experience
              </span>
            </div>
            <div className="min-w-0">
              <Counter
                target={8}
                className="font-display block text-[26px] font-semibold leading-none sm:text-[30px]"
              />
              <span className="text-dim mt-2 block text-[11px] leading-snug sm:text-xs">
                Projects shipped
              </span>
            </div>
            <div className="min-w-0">
              <Counter
                target={5}
                className="font-display block text-[26px] font-semibold leading-none sm:text-[30px]"
              />
              <span className="text-dim mt-2 block text-[11px] leading-snug sm:text-xs">
                Happy clients
              </span>
            </div>
          </div>
        </div>

        <motion.div
          className="editor hero-editor"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="editor-bar">
            <div
              className="h-[11px] w-[11px] rounded-full"
              style={{ background: "#ff5f56" }}
            />
            <div
              className="h-[11px] w-[11px] rounded-full"
              style={{ background: "#ffbd2e" }}
            />
            <div
              className="h-[11px] w-[11px] rounded-full"
              style={{ background: "#27c93f" }}
            />
            <span className="editor-tab">developer.ts</span>
          </div>
          <TypedCode />
        </motion.div>
      </Container>
    </section>
  );
}
