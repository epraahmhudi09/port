import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { HiOutlineBolt, HiOutlineChartBar, HiOutlineCodeBracket } from 'react-icons/hi2'

// Each line is a list of [text, tokenType] segments.
const CODE = [
  [['const ', 'kw'], ['project', 'id'], [' = ', 'pn'], ['new ', 'kw'], ['HudiTech', 'cls'], ['({', 'pn']],
  [['  type: ', 'pn'], ['"business-system"', 'str'], [',', 'pn']],
  [['  features: [', 'pn'], ['"dashboard"', 'str'], [', ', 'pn'], ['"sms"', 'str'], ['],', 'pn']],
  [['  backend: ', 'pn'], ['"supabase"', 'str'], [',', 'pn']],
  [['});', 'pn']],
  [],
  [['await ', 'kw'], ['project', 'id'], ['.', 'pn'], ['build', 'fn'], ['();', 'pn']],
  [['await ', 'kw'], ['project', 'id'], ['.', 'pn'], ['launch', 'fn'], ['();', 'pn']],
]

const TOKEN_CLASS = {
  kw: 'text-blue-400',
  id: 'text-white',
  pn: 'text-white/60',
  cls: 'font-semibold text-white',
  str: 'text-blue-300',
  fn: 'text-blue-200',
}

const STEPS = ['Build completed', 'Tests passed', 'Deployed to production']

const TOTAL_CHARS = CODE.reduce(
  (sum, line) => sum + line.reduce((n, [text]) => n + text.length, 0) + 1,
  0
)

const TYPE_MS = 28
const STEP_MS = 750
const HOLD_MS = 3800

function useBuildCycle(reduced) {
  const [chars, setChars] = useState(reduced ? TOTAL_CHARS : 0)
  const [step, setStep] = useState(reduced ? STEPS.length + 1 : 0)

  useEffect(() => {
    if (reduced) return undefined

    let timer
    if (chars < TOTAL_CHARS) {
      timer = setTimeout(() => setChars((c) => c + 1), TYPE_MS)
    } else if (step <= STEPS.length) {
      timer = setTimeout(() => setStep((s) => s + 1), STEP_MS)
    } else {
      timer = setTimeout(() => {
        setChars(0)
        setStep(0)
      }, HOLD_MS)
    }
    return () => clearTimeout(timer)
  }, [chars, step, reduced])

  return { chars, step }
}

function CodeLines({ chars }) {
  let remaining = chars
  let cursorPlaced = false

  return CODE.map((line, i) => {
    const segments = line.map(([text, type], j) => {
      const shown = text.slice(0, Math.max(0, remaining))
      remaining -= text.length
      return shown ? (
        <span key={j} className={TOKEN_CLASS[type]}>
          {shown}
        </span>
      ) : null
    })
    remaining -= 1 // newline

    const showCursor = !cursorPlaced && remaining < 0
    if (showCursor) cursorPlaced = true

    return (
      <div key={i} className="flex min-h-[1.7em] whitespace-pre">
        <span className="w-7 shrink-0 select-none text-white/20">{i + 1}</span>
        <span>
          {segments}
          {showCursor && (
            <span className="ml-px inline-block h-[1.05em] w-[0.5em] translate-y-[0.15em] animate-pulse bg-blue-400" />
          )}
        </span>
      </div>
    )
  })
}

const CHIPS = [
  { label: 'Build', Icon: HiOutlineCodeBracket, className: '-left-4 top-10 sm:-left-10', delay: 0 },
  { label: 'Automate', Icon: HiOutlineBolt, className: '-right-3 top-1/3 sm:-right-10', delay: 1.2 },
  { label: 'Grow', Icon: HiOutlineChartBar, className: '-left-3 bottom-16 sm:-left-8', delay: 2.4 },
]

export default function HeroVisual() {
  const reduced = useReducedMotion()
  const { chars, step } = useBuildCycle(reduced)
  const isLive = step > STEPS.length
  const terminalLines = useMemo(() => STEPS.slice(0, step), [step])

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-blue-700/25 blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/90 shadow-[0_40px_100px_-30px_rgba(29,78,216,0.65)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="ml-3 rounded-md bg-white/[0.06] px-3 py-1 font-mono text-[11px] text-white/70">
            hudi-tech.js
          </span>
        </div>

        <div className="px-4 py-5 font-mono text-[11.5px] leading-[1.7] sm:px-6 sm:text-[13px]">
          <CodeLines chars={chars} />
        </div>

        <div className="border-t border-white/10 bg-ink/60 px-4 py-4 font-mono text-[11.5px] sm:px-6 sm:text-[12.5px]">
          <div className="mb-2 text-white/35">$ npm run deploy</div>
          <div className="min-h-[5.2em] space-y-1.5">
            {terminalLines.map((line) => (
              <motion.div
                key={line}
                initial={reduced ? false : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-white/80"
              >
                <span className="text-blue-400">✓</span>
                {line}
              </motion.div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
            <span className="text-white/70">yourbusiness.com</span>
            <span
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold tracking-wider transition-colors duration-500 ${
                isLive ? 'bg-blue-700 text-white' : 'bg-white/10 text-white/40'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${isLive ? 'animate-pulse bg-white' : 'bg-white/40'}`} />
              {isLive ? 'LIVE' : 'BUILDING'}
            </span>
          </div>
        </div>
      </div>

      {CHIPS.map(({ label, Icon, className, delay }) => (
        <motion.div
          key={label}
          animate={reduced ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay }}
          className={`absolute ${className} flex items-center gap-2 rounded-xl border border-white/10 bg-ink/90 px-3 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur`}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-700">
            <Icon size={14} />
          </span>
          {label}
        </motion.div>
      ))}
    </div>
  )
}
