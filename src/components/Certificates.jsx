import { Award, ExternalLink } from 'lucide-react';
import { certificates } from '../data/portfolioData';

export default function Certificates() {
  return (
        <section id="certificates" className="border-t border-white py-20">      <style>{`
        @keyframes cdSweep {
          0% {
            transform: translate(-120%, 120%);
            opacity: 0;
          }
          20% {
            opacity: 0.95;
          }
          50% {
            transform: translate(0%, 0%);
            opacity: 1;
          }
          80% {
            opacity: 0.9;
          }
          100% {
            transform: translate(120%, -120%);
            opacity: 0;
          }
        }

        .cd-award-glow {
          filter: drop-shadow(0 0 10px rgba(173, 216, 230, 0.8));
        }

        .cd-sheen-layer {
          background: linear-gradient(
            45deg,
            transparent 25%,
            rgba(173, 216, 230, 0.25) 40%,
            rgba(255, 255, 255, 0.95) 50%,
            rgba(173, 216, 230, 0.35) 60%,
            transparent 75%
          );
          animation: cdSweep 3.2s ease-in-out infinite;
        }
      `}</style>

      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-2xl font-bold tracking-tight text-[#67071f] sm:text-3xl">
          Certificates
        </h2>
        <p className="mt-2 text-sm text-[#67071f]/75">
          Certifications and courses I have completed.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-xl border border-[#5c0e98]/35 bg-[#e2b8bf]/80 p-5 transition hover:border-[#eba0ec]"
            >
              <div>
                <div className="cd-award-glow relative inline-flex h-7 w-7 items-center justify-center">
                  <Award className="h-6 w-6 text-[#ADD8E6]" />
                  <span
                    aria-hidden="true"
                    className="cd-sheen-layer pointer-events-none absolute inset-0"
                    style={{
                      WebkitMaskImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='8' r='6'/%3E%3Cpath d='M15.477 12.89 17 22l-5-3-5 3 1.523-9.11'/%3E%3C/svg%3E\")",
                      maskImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='8' r='6'/%3E%3Cpath d='M15.477 12.89 17 22l-5-3-5 3 1.523-9.11'/%3E%3C/svg%3E\")",
                      WebkitMaskRepeat: 'no-repeat',
                      maskRepeat: 'no-repeat',
                      WebkitMaskSize: '24px 24px',
                      maskSize: '24px 24px',
                      WebkitMaskPosition: 'center',
                      maskPosition: 'center',
                    }}
                  />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#67071f]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs text-[#67071f]/80">{cert.issuer}</p>
                <p className="mt-1 text-xs text-[#67071f]/65">{cert.date}</p>
              </div>

              {cert.link ? (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-md border border-[#5c0e98] bg-[#5c0e98]/15 px-3 py-1.5 text-xs font-medium text-[#5c0e98] transition hover:border-[#eba0ec] hover:bg-[#eba0ec] hover:text-[#67071f]"
                >
                  View Certificate <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="mt-5 inline-flex w-fit items-center rounded-md border border-[#5c0e98]/35 px-3 py-1.5 text-xs text-[#5c0e98]/70">
                  File pending
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}