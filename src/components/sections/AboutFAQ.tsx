import { FiChevronDown } from "react-icons/fi";
import Container from "../common/Container";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import { faqItems } from "@/data/about";

export default function AboutFAQ() {
  return (
    <section id="faq" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Frequently Asked Questions"
            title="A little more context."
            subtitle="Answers to common questions about my studies, interests, availability, and technical focus."
          />
        </Reveal>

        <div className="mx-auto max-w-3xl space-y-3">
          {faqItems.map((item, index) => (
            <Reveal key={item.question} delay={(index % 3) * 0.04}>
              <details className="surface group rounded-2xl">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-[15px] font-semibold sm:px-6">
                  {item.question}
                  <FiChevronDown
                    size={17}
                    className="shrink-0 text-cyan transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="border-t border-border px-5 py-4 sm:px-6">
                  <p className="text-dim text-[14px] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
