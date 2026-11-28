import { motion } from 'framer-motion'
import { PROJECTS } from '../lib/content'
import ProjectDemo from './ProjectDemos'
import xisaabiyeLogo from '../assets/xisaabiye-logo.svg'
import hudicrmLogo from '../assets/hudicrm-logo.svg'
import ereseller from '../assets/ereseller-logo.png'
import mycashpayLogo from '../assets/mycashpay-logo.png'

const LOGOS = {
  xisaabiye: xisaabiyeLogo,
  hdcrm: hudicrmLogo,
  ereseller: ereseller,
  mycashpay: mycashpayLogo,
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow">Selected Work</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Projects we've <span className="gradient-text">built</span>
          </h2>
          <p className="mt-4 text-slate-600">
            A look at real products we've designed and developed end-to-end.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="card group overflow-hidden hover:-translate-y-1 md:last:odd:col-span-2 md:last:odd:w-[calc(50%-1rem)] md:last:odd:justify-self-center"
            >
              <ProjectDemo projectKey={project.key} />

              <div className="p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-50 ring-1 ring-slate-200">
                    <img src={LOGOS[project.key]} alt={`${project.title} logo`} className="h-full w-full" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{project.title}</h3>
                    <p className="text-xs font-medium text-slate-500">{project.tagline}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
