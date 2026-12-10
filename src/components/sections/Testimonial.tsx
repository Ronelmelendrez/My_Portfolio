import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiMessageSquare, FiStar } from 'react-icons/fi';
import Reveal from '../common/Reveal';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { testimonials } from '@/data/testimonials';

export default function Testimonials() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(
      () => setSlide(([i]) => [(i + 1) % testimonials.length, 1]),
      5000,
    );
    return () => clearInterval(id);
  }, [paused, index]);

  const goTo = (next: number) =>
    setSlide(([i]) => [next, next === i ? 0 : next > i ? 1 : -1]);
  const goBy = (delta: number) =>
    setSlide(([i]) => [
      (i + delta + testimonials.length) % testimonials.length,
      delta > 0 ? 1 : -1,
    ]);

  const current = testimonials[index];

  return (
    <section id="testimonials" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle eyebrow="TESTIMONIALS" title="Don't take my word for it." center />
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="testi-shell mx-auto mt-14 max-w-[760px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="testi-quote-icon" aria-hidden>
              <FiMessageSquare size={20} />
            </div>

            <div className="flex justify-center gap-1 text-amber" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar key={i} size={15} fill="currentColor" aria-hidden />
              ))}
            </div>

            <div className="flex min-h-[132px] items-center justify-center sm:min-h-[118px]">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.blockquote
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: 28 * direction }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -28 * direction }}
                  transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <p className="font-display mx-auto max-w-[560px] text-[18px] font-medium leading-relaxed sm:text-[19px]">
                    &ldquo;{current.message}&rdquo;
                  </p>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-2 flex items-center justify-center gap-3">
              <Avatar className="h-12 w-12 ring-2 ring-border">
                <AvatarImage src={current.avatar} alt={current.name} />
                <AvatarFallback>
                  {current.name.split(' ').map((n) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="text-left">
                <div className="text-[14px] font-semibold">{current.name}</div>
                <div className="text-dim text-[12.5px]">
                  {current.role} at {current.company}
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4 border-t border-border pt-5">
              <button
                type="button"
                className="testi-nav"
                onClick={() => goBy(-1)}
                aria-label="Previous testimonial"
              >
                <FiChevronLeft size={17} />
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`testi-dot ${i === index ? 'active' : ''}`}
                    onClick={() => goTo(i)}
                    aria-label={`Show testimonial from ${t.name}`}
                    aria-current={i === index ? 'true' : undefined}
                  />
                ))}
              </div>

              <span className="text-dim font-mono text-[11.5px] tabular-nums" aria-hidden>
                {index + 1} / {testimonials.length}
              </span>

              <button
                type="button"
                className="testi-nav"
                onClick={() => goBy(1)}
                aria-label="Next testimonial"
              >
                <FiChevronRight size={17} />
              </button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
