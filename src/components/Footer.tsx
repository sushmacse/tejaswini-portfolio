import { useState } from 'react';
import { Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { FOOTER_NAV_COL_1, FOOTER_NAV_COL_2, PROFILE } from '../data/portfolio';
import { copyToClipboard } from '../utils/resume';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface FooterProps {
  onDownloadResume: () => void;
}

export function Footer({ onDownloadResume }: FooterProps) {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    const copied = await copyToClipboard(PROFILE.email);
    if (copied) {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2600);
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-obsidian footer-smoke">
      {/* Subtle monochromatic abstract wave background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full opacity-[0.22]"
        fill="none"
      >
        <path
          d="M0 320C220 260 420 390 720 310C1020 230 1220 340 1440 270V420H0V320Z"
          fill="#1B1D20"
        />
        <path
          d="M0 245C280 315 510 185 820 250C1100 310 1270 190 1440 230"
          stroke="#303030"
          strokeWidth="1.2"
        />
        <path
          d="M0 190C320 130 560 285 900 185C1140 115 1300 175 1440 145"
          stroke="#26282b"
          strokeWidth="1"
        />
      </svg>

      <div className="section-container relative z-10 pb-10 pt-20 sm:pt-24">
        {/* Three main columns */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Personal information */}
          <div className="lg:col-span-5">
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-cement leading-tight">
              {PROFILE.name}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-mutedGray leading-relaxed">
              {PROFILE.role}
            </p>
            <p className="mt-1 text-sm text-mutedGray leading-relaxed">
              {PROFILE.focus}
            </p>
            <p className="mt-3 text-sm text-mutedGray/90">{PROFILE.location}</p>
          </div>

          {/* Center column: Navigate */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-cement">
              NAVIGATE
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              <ul className="space-y-3">
                {FOOTER_NAV_COL_1.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-softWhite/85 transition-colors duration-200 hover:text-softWhite"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {FOOTER_NAV_COL_2.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-softWhite/85 transition-colors duration-200 hover:text-softWhite"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Reach Out */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-cement">
              REACH OUT
            </h3>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="pill-btn px-4 py-2 text-xs sm:text-sm"
                aria-label="Copy email address"
              >
                {emailCopied ? (
                  <Check className="h-4 w-4 text-softWhite" />
                ) : (
                  <Copy className="h-4 w-4 text-softWhite" />
                )}
                <span>{emailCopied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>

              <a
                href={PROFILE.phoneHref}
                className="pill-btn px-4 py-2 text-xs sm:text-sm"
              >
                <Phone className="h-4 w-4 text-softWhite" />
                <span>{PROFILE.phone}</span>
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="pill-btn px-4 py-2 text-xs sm:text-sm"
              >
                <Download className="h-4 w-4 text-softWhite" />
                <span>Download Resume</span>
              </button>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn px-4 py-2 text-xs sm:text-sm"
              >
                <GitHubIcon className="h-4 w-4 text-softWhite" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn px-4 py-2 text-xs sm:text-sm"
              >
                <LinkedInIcon className="h-4 w-4 text-softWhite" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="pill-btn px-4 py-2 text-xs sm:text-sm"
              >
                <Mail className="h-4 w-4 text-softWhite" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom divider bar */}
        <div className="mt-16 flex flex-col gap-3 border-t border-hairline pt-7 text-xs sm:flex-row sm:items-center sm:justify-between text-mutedGray">
          <p>&copy; 2026 {PROFILE.name}. All rights reserved.</p>
          <p>Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
