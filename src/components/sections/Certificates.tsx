import { useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiCheck, FiExternalLink, FiEye } from 'react-icons/fi';
import Reveal from '../common/Reveal';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';
import CertificateModal from './CertificateModal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/Button';
import { certificates, type Certificate } from '@/data/certificates';

const PER_PAGE = 5;

export default function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(certificates.length / PER_PAGE));
  const start = (page - 1) * PER_PAGE;
  const visible = certificates.slice(start, start + PER_PAGE);

  const goToPage = (next: number) => {
    setPage(Math.min(totalPages, Math.max(1, next)));
    const el = document.getElementById('certificates');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="certificates" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="CERTIFICATES"
            title="Credentials, verified."
            subtitle="Every line below installed clean — no expired dependencies."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14">
            <div className="text-dim mb-4 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[12.5px]">
              <span>
                <span className="text-success">✓</span> {certificates.length} credentials verified
              </span>
              <span>credentials.lock</span>
            </div>

            <ul className="flex flex-col gap-3">
              {visible.map((cert) => (
                <li key={cert.slug} className="cert-row">
                  <span className="cert-row-icon" aria-hidden>
                    <FiCheck size={17} strokeWidth={2.5} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <h3 className="font-display text-[15.5px] font-semibold leading-snug tracking-tight">
                        {cert.slug.trim()}
                      </h3>
                      <Badge variant="verified" className="shrink-0">
                        ✓ VERIFIED
                      </Badge>
                    </div>

                    <p className="text-dim mt-1.5 text-[13.5px] leading-relaxed">
                      Issued by <span className="font-medium text-cyan">{cert.issuer}</span>
                    </p>

                    <div className="text-dim mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px]">
                      <span>
                        {cert.version}
                        {cert.credentialId && ` · ID ${cert.credentialId}`}
                      </span>
                      {cert.image && (
                        <button
                          type="button"
                          onClick={() => setSelected(cert)}
                          className="cert-row-link flex items-center gap-1.5 font-semibold"
                        >
                          <FiEye size={13} /> view certificate
                        </button>
                      )}
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="cert-row-link flex items-center gap-1.5 font-semibold"
                        >
                          <FiExternalLink size={13} /> view credential
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {totalPages > 1 && (
              <div className="flex items-center justify-between px-1 pt-5">
                <span className="text-dim font-mono text-[12.5px]">
                  page {page} / {totalPages}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === 1}
                    onClick={() => goToPage(page - 1)}
                  >
                    <FiArrowLeft size={14} /> prev
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === totalPages}
                    onClick={() => goToPage(page + 1)}
                  >
                    next <FiArrowRight size={14} />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </Container>
      <CertificateModal cert={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
