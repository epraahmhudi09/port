import { FaEnvelope, FaLocationDot, FaWhatsapp } from 'react-icons/fa6'
import { NAV_LINKS, SITE } from '../lib/content'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200 pb-28 pt-16 sm:pb-16">
      <div className="section-shell grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <a href="#home" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-700 p-1.5">
              <Logo className="h-full w-full" tone="onBlue" />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-ink">
              Hudi <span className="text-blue-700">Tech</span>
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
            Websites, apps and business systems built with React, Supabase and
            Firebase. Build · Automate · Grow.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Quick Links
          </h4>
          <div className="mt-4 flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="w-fit text-sm text-slate-600 transition-colors hover:text-blue-700"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
            Get in Touch
          </h4>
          <div className="mt-4 flex flex-col gap-3">
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 text-sm text-slate-600 transition-colors hover:text-blue-700"
            >
              <FaWhatsapp className="text-blue-700" size={15} />
              {SITE.whatsappDisplay}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-2.5 text-sm text-slate-600 transition-colors hover:text-blue-700"
            >
              <FaEnvelope className="text-blue-700" size={14} />
              {SITE.email}
            </a>
            <p className="flex items-center gap-2.5 text-sm text-slate-600">
              <FaLocationDot className="text-blue-700" size={14} />
              {SITE.location}
            </p>
          </div>
        </div>
      </div>

      <div className="section-shell mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p>Built with React &amp; Supabase.</p>
      </div>
    </footer>
  )
}
