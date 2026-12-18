import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import Reveal from '../common/Reveal';
import Container from '../common/Container';
import SocialLinks from '../common/SocialLinks';

export const CONTACT_EMAIL = 'ronelmelendrez01@gmail.com';
const CONTACT_PHONE_DISPLAY = '0998 488 3647';
const CONTACT_PHONE_HREF = 'tel:+639984883647';

/** Direct mailto to Ronel's Gmail with a prefilled subject/body, so tapping
 *  the CTA opens the visitor's mail app with the message ready to send. */
export const MAILTO_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  'Project inquiry',
)}&body=${encodeURIComponent(
  "Hi Ronel,\n\nI'd like to discuss a project with you.\n\nProject details:\n- \n\nThanks!",
)}`;

const infoItems = [
  {
    icon: FiMail,
    title: 'Gmail',
    value: CONTACT_EMAIL,
    href: MAILTO_HREF,
    label: `Email ${CONTACT_EMAIL}`,
  },
  {
    icon: FiPhone,
    title: 'Phone',
    value: CONTACT_PHONE_DISPLAY,
    href: CONTACT_PHONE_HREF,
    label: `Call ${CONTACT_PHONE_DISPLAY}`,
  },
  {
    icon: FiMapPin,
    title: 'Location',
    value: 'Ampayon, Butuan City, Agusan Del Norte',
    href: undefined,
    label: undefined,
  },
] as const;

/**
 * Contact section: a full-width navy CTA banner (headline left, geometric
 * chevron shapes right) whose button opens a prefilled mailto to Gmail,
 * followed by tappable contact cards and social links.
 */
export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <div className="contact-banner">
            {/* Decorative chevrons, clipped by the banner's overflow */}
            <span className="contact-shape contact-shape-1" aria-hidden />
            <span className="contact-shape contact-shape-2" aria-hidden />
            <span className="contact-shape contact-shape-3" aria-hidden />

            <div className="contact-banner-content">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-sky-300">
                Contact
              </p>
              <h2 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3rem)] font-bold leading-[1.15] tracking-tight text-white">
                Let’s build something{' '}
                <span className="contact-banner-accent">exceptional.</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-blue-100/85">
                Have a project in mind? Tell me about it — I read every
                message and reply directly from my inbox.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={MAILTO_HREF} className="contact-cta">
                  <FiMail size={16} aria-hidden />
                  Send me a message
                </a>
                <a href={CONTACT_PHONE_HREF} className="contact-cta-ghost">
                  <FiPhone size={15} aria-hidden />
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {infoItems.map(({ icon: Icon, title, value, href, label }) => {
              const inner = (
                <>
                  <span className="contact-icon-tile" aria-hidden>
                    <Icon size={17} />
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-display text-[14.5px] font-semibold">{title}</h4>
                    <p className="text-dim mt-0.5 break-words text-[13.5px] leading-relaxed">
                      {value}
                    </p>
                  </div>
                </>
              );
              return href ? (
                <a key={title} href={href} className="contact-info" aria-label={label}>
                  {inner}
                </a>
              ) : (
                <div key={title} className="contact-info">
                  {inner}
                </div>
              );
            })}
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
              Elsewhere
            </span>
            <SocialLinks />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
