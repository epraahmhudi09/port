import { motion } from 'framer-motion'
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa6'
import { HiChevronDown } from 'react-icons/hi2'
import { SITE } from '../lib/content'
import HeroVisual from './HeroVisual'

const STACK = ['React', 'Supabase', 'Firebase', 'Tailwind CSS', 'Node.js']

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-24">
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="pointer-events-none absolute inset-0 bg-grid-glow" />
      <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-blue-700/30 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl animate-blob" style={{ animationDelay: '3s' }} />

      <div className="section-shell relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
            </span>
            Available for new projects
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
            We build websites, apps &amp;{' '}
            <span className="gradient-text">business systems</span>{' '}
            that grow your business.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            {SITE.name} designs, builds and launches modern software — from the first
            idea to a live product your team actually uses.
          </p>

          <p className="mt-5 text-sm font-bold uppercase tracking-[0.28em] text-blue-300">
            Build · Automate · Grow
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View Our Work
              <FaArrowRight size={13} />
            </a>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <FaWhatsapp size={16} className="text-white" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-2.5">
            {STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-white/55"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="px-4 sm:px-8"
        >
          <HeroVisual />
        </motion.div>
      </div>

      <a
        href="#services"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 transition-colors hover:text-white sm:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <HiChevronDown className="animate-bounce" size={18} />
      </a>
    </section>
  )
}
