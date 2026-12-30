import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, User } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface HeroProps {
  onDownloadResume: () => void;
}

export function Hero({ onDownloadResume }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-obsidian py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle monochrome grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #303030 1px, transparent 1px), linear-gradient(to bottom, #303030 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 72% 64% at 50% 44%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 72% 64% at 50% 44%, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 78%)',
        }}
      />

      <div className="section-container relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Hero typography and actions */}
        <div className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-xs sm:text-sm font-medium uppercase tracking-[0.28em] text-mutedGray"
          >
            HELLO, I&apos;M
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-heading text-4xl sm:text-5xl lg:text-[3.85rem] xl:text-[4.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-cement"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-heading text-lg sm:text-xl font-medium tracking-[-0.01em] text-softWhite"
          >
            {PROFILE.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-sm sm:text-base font-normal tracking-wide text-mutedGray"
          >
            {PROFILE.focus}
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3"
          >
            <a href="#projects" className="pill-btn-primary">
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4 text-cementLight" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="pill-btn py-3"
            >
              <Download className="h-4 w-4 text-cementLight" />
              <span>Download Resume</span>
            </button>

            <a href="#contact" className="pill-btn py-3">
              <Mail className="h-4 w-4 text-cementLight" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex items-center justify-center lg:justify-start gap-3"
          >
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-charcoal text-softWhite transition-all duration-200 hover:bg-hoverSurface hover:border-[#4a4d52]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-charcoal text-softWhite transition-all duration-200 hover:bg-hoverSurface hover:border-[#4a4d52]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <span className="ml-1 h-px w-10 bg-hairline" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.22em] text-mutedGray">
              {PROFILE.location}
            </span>
          </motion.div>
        </div>

        {/* Right column: Actual profile picture in an elegant rounded portrait frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="group relative w-full max-w-[270px] sm:max-w-[320px] lg:max-w-[360px]">
            {/* Subtle monochromatic soft backdrop glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-[3rem] opacity-60 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(167, 169, 172, 0.14) 0%, rgba(27, 29, 32, 0.08) 45%, transparent 72%)',
              }}
            />

            {/* Offset minimalist charcoal wireframe decoration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-3 -bottom-3 top-3 left-3 rounded-[2rem] border border-hairline/90 transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1"
            />

            {/* Outer portrait mat */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[2rem] border border-[#3a3d42] bg-charcoal p-2.5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.95)] transition-colors duration-300 group-hover:border-cement/50"
            >
              <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-[1.5rem] border border-hairline bg-obsidian">
                {!imageError ? (
                  <img
                    src={PROFILE.profileImage}
                    alt={`${PROFILE.name} — portrait photograph`}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    loading="eager"
                    decoding="async"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-obsidian text-mutedGray">
                    <User className="h-14 w-14 stroke-[1.25] text-cement/60" />
                    <span className="font-heading text-xs uppercase tracking-[0.2em]">
                      {PROFILE.initials}
                    </span>
                  </div>
                )}

                {/* Very subtle bottom vignette for seamless blend with dark frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian/35 via-obsidian/10 to-transparent"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
