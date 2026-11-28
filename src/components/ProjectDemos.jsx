import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import './project-demos.css'

// Shared helpers ---------------------------------------------------------

function useInterval(callback, ms, active) {
  const saved = useRef(callback)
  useEffect(() => {
    saved.current = callback
  }, [callback])
  useEffect(() => {
    if (!active) return undefined
    const id = setInterval(() => saved.current(), ms)
    return () => clearInterval(id)
  }, [ms, active])
}

function Count({ end, prefix = '', suffix = '', dec = 0, active, reduced }) {
  const [value, setValue] = useState(reduced ? end : 0)

  useEffect(() => {
    if (reduced || !active) return undefined
    let frame
    const t0 = performance.now()
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 1400)
      setValue(end * (1 - Math.pow(1 - p, 3)))
      if (p < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [end, active, reduced])

  const shown = reduced ? end : value
  return (
    <>
      {prefix}
      {shown.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })}
      {suffix}
    </>
  )
}

const money = (n) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 })

function Stage({ glow, children }) {
  const ref = useRef(null)
  const fitRef = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduced = useReducedMotion()

  useEffect(() => {
    const stage = ref.current
    const fit = () => {
      const s = Math.min(stage.clientWidth / 600, stage.clientHeight / 380)
      fitRef.current?.style.setProperty('--pd-s', s)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(stage)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={ref} className="pd-stage">
      <div className="pd-glow" style={{ background: glow }} />
      <div ref={fitRef} className="pd-fit">
        {children({ active: inView && !reduced, started: inView, reduced })}
      </div>
      <span className="pd-sample">Sample data</span>
    </div>
  )
}

const Nav = ({ items, active }) =>
  items.map((label) => (
    <span key={label} className={`nav${label === active ? ' on' : ''}`}>
      <i />
      {label}
    </span>
  ))

// Xisaabiye --------------------------------------------------------------

const XIS_BARS = [46, 62, 54, 78, 66, 92, 58]
const XIS_DAYS = ['Sab', 'Axd', 'Isn', 'Tal', 'Arb', 'Kha', 'Jim']

function XisaabiyeDemo() {
  return (
    <Stage glow="#1D4ED8">
      {({ started, reduced }) => (
        <div className="pd xis">
          <aside className="side">
            <div className="brand">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect width="24" height="24" rx="5.5" fill="#1D4ED8" />
                <path d="M18 4H15L9 20H6M6 4H9L15 20H18" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Xisaabiye
            </div>
            <Nav items={['Dashboard', 'Iibka', 'Kaydka', 'Dayn', 'Warbixinno']} active="Dashboard" />
          </aside>
          <div className="main">
            <div className="top">
              <b>Dashboard</b>
              <span className="chip">Maanta</span>
            </div>
            <div className="kpis">
              <div className="kpi">
                <small>Iibka maanta</small>
                <strong><Count end={1240} prefix="$" active={started} reduced={reduced} /></strong>
                <em style={{ color: '#059669' }}>▲ 12%</em>
              </div>
              <div className="kpi">
                <small>Alaabta kaydka</small>
                <strong><Count end={342} active={started} reduced={reduced} /></strong>
                <em style={{ color: '#64748B' }}>48 nooc</em>
              </div>
              <div className="kpi">
                <small>Dayn la sugayo</small>
                <strong><Count end={860} prefix="$" active={started} reduced={reduced} /></strong>
                <em style={{ color: '#B45309' }}>14 macmiil</em>
              </div>
            </div>
            <div className="row2">
              <div className="panel">
                <h4>
                  Iibka toddobaadka <span style={{ color: '#1D4ED8' }}>$7,980</span>
                </h4>
                <div className="bars">
                  {XIS_BARS.map((h, i) => (
                    <div key={i}>
                      {started && (
                        <span className={h === 92 ? 'hi' : ''} style={{ height: `${h}%`, animationDelay: `${0.05 * (i + 1)}s` }} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="days">
                  {XIS_DAYS.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
              </div>
              <div className="panel">
                <h4>Kayd yar</h4>
                <div className="stock">
                  <div>Bariis 25kg <em>4 haray</em></div>
                  <div>Sonkor 50kg <em>6 haray</em></div>
                  <div>Saliid 3L <em className="ok">9 haray</em></div>
                  <div>Baasto <em className="ok">11 haray</em></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Stage>
  )
}

// HD CRM -----------------------------------------------------------------

const CRM_NEW = [
  ['Barwaaqo Shop', 650, 'BS'],
  ['Nuur Pharmacy', 420, 'NP'],
  ['Ilays Hotel', 1800, 'IH'],
]
const CRM_CONTACTED = [
  { id: 'ht', name: 'Hiil Trading', value: 1200, ini: 'HT' },
  { id: 'dt', name: 'Dalmar Travel', value: 900, ini: 'DT' },
]
const CRM_WON = [
  { id: 'ss', name: 'Sahan School', value: 2100, ini: 'SS' },
  { id: 'xc', name: 'Xamar Cargo', value: 1500, ini: 'XC' },
]
const CRM_START_TOTAL = 8400

function Deal({ name, value, ini, flash }) {
  return (
    <div className={`deal${flash ? ' flash' : ''}`}>
      <b>{name}</b>
      <div>
        {money(value)} <i>{ini}</i>
      </div>
    </div>
  )
}

function CrmDemo() {
  const [board, setBoard] = useState({ contacted: CRM_CONTACTED, won: CRM_WON, total: CRM_START_TOTAL, flash: null })

  const tick = () =>
    setBoard((b) => {
      if (b.contacted.length === 0) {
        return { contacted: CRM_CONTACTED, won: CRM_WON, total: CRM_START_TOTAL, flash: null }
      }
      const [moved, ...rest] = b.contacted
      return { contacted: rest, won: [moved, ...b.won], total: b.total + moved.value, flash: moved.id }
    })

  return (
    <Stage glow="#DC2626">
      {({ active }) => (
        <CrmBoard board={board} tick={tick} active={active} />
      )}
    </Stage>
  )
}

function CrmBoard({ board, tick, active }) {
  useInterval(tick, 2600, active)

  return (
    <div className="pd crm">
      <aside className="side">
        <div className="brand">
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <rect width="40" height="40" rx="8" fill="#DC2626" />
            <path d="M6 30C12 28.4 16.4 25 19.8 19C21.9 15.2 23.6 11.2 26.6 7.6C24 15.4 24 22 26.6 30C22.2 26.6 18 26.6 13.6 28.4C11.2 29.4 8.6 29.9 6 30Z" fill="#fff" />
          </svg>
          HD CRM
        </div>
        <Nav items={['Overview', 'Pipeline', 'Customers', 'Follow-ups', 'Reports']} active="Pipeline" />
      </aside>
      <div className="main">
        <div className="top">
          <span className="won">
            Won this month <b>{money(board.total)}</b>
          </span>
          <span className="btn">+ New lead</span>
        </div>
        <div className="cols">
          <div className="col">
            <h5>New leads <span>{CRM_NEW.length}</span></h5>
            {CRM_NEW.map(([name, value, ini]) => (
              <Deal key={name} name={name} value={value} ini={ini} />
            ))}
          </div>
          <div className="col">
            <h5>Contacted <span>{board.contacted.length}</span></h5>
            {board.contacted.map((d) => (
              <Deal key={d.id} {...d} />
            ))}
          </div>
          <div className="col wincol">
            <h5>Won <span>{board.won.length}</span></h5>
            {board.won.map((d) => (
              <Deal key={d.id} {...d} flash={d.id === board.flash} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// E-Reseller -------------------------------------------------------------

const ERS_START = [
  { id: 'a', pay: '$1.00', who: '090•••2210 → 1GB', st: 'done' },
  { id: 'b', pay: '$0.50', who: '090•••7781 → 500MB', st: 'done' },
  { id: 'c', pay: '$2.00', who: '090•••3394 → 3GB', st: 'done' },
]
const ERS_NEXT = [
  ['$1.00', '090•••5512 → 1GB'],
  ['$0.50', '090•••8840 → 500MB'],
  ['$2.00', '090•••1276 → 3GB'],
  ['$1.00', '090•••6603 → 1GB'],
]
const ERS_STATUS = { sms: 'Reading SMS', ussd: 'Sending USSD', done: 'Delivered' }

function EResellerDemo() {
  return (
    <Stage glow="#2563EB">
      {({ active, started, reduced }) => <EResellerApp active={active} started={started} reduced={reduced} />}
    </Stage>
  )
}

function EResellerApp({ active, started, reduced }) {
  const [rows, setRows] = useState(ERS_START)
  const count = useRef(0)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  useInterval(
    () => {
      const n = count.current++
      const [pay, who] = ERS_NEXT[n % ERS_NEXT.length]
      const id = `n${n}`
      setRows((r) => [{ id, pay, who, st: 'sms', fresh: true }, ...r].slice(0, 4))
      const set = (st) => setRows((r) => r.map((row) => (row.id === id ? { ...row, st } : row)))
      timers.current.push(setTimeout(() => set('ussd'), 900), setTimeout(() => set('done'), 1800))
    },
    3200,
    active
  )

  return (
    <div className="pd ers">
      <aside className="side">
        <div className="brand">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="5.5" fill="#fff" />
            <path d="M13.5 3.5L6.5 13.5H11.5L10.5 20.5L17.5 10.5H12.5Z" fill="#EAB308" />
          </svg>
          E-Reseller
        </div>
        <Nav items={['Dashboard', 'Iibka', 'Macaamiil', 'Dayn', 'Settings']} active="Dashboard" />
      </aside>
      <div className="main">
        <div className="kpis">
          <div className="kpi">
            <small>Delivered today</small>
            <strong><Count end={128} active={started} reduced={reduced} /></strong>
            <em style={{ color: '#BFDBFE' }}>bundles</em>
          </div>
          <div className="kpi">
            <small>Success rate</small>
            <strong><Count end={98.4} dec={1} suffix="%" active={started} reduced={reduced} /></strong>
            <em style={{ color: '#15803D' }}>auto-confirmed</em>
          </div>
          <div className="kpi">
            <small>Revenue</small>
            <strong><Count end={142} prefix="$" active={started} reduced={reduced} /></strong>
            <em style={{ color: '#64748B' }}>SAHAL</em>
          </div>
        </div>
        <div className="panel">
          <h4>
            Payments → bundles <span className="live">LIVE</span>
          </h4>
          <div className="feed">
            {rows.map((row) => (
              <div key={row.id} className={`tx${row.fresh ? ' new' : ''}`}>
                <span className="pay">{row.pay}</span>
                <span className="who">{row.who}</span>
                <span className={`st ${row.st}`}>{ERS_STATUS[row.st]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// MyCash Pay -------------------------------------------------------------

const MC_START = [
  { id: 'a', ini: 'AH', name: 'Axmed H. · 071•••4420', amt: 25 },
  { id: 'b', ini: 'FM', name: 'Faadumo M. · 071•••9035', amt: 5.5 },
  { id: 'c', ini: 'CY', name: 'Cali Y. · 071•••1187', amt: 12 },
]
const MC_NEXT = [
  [10, 'Xaliimo A. · 071•••3321', 'XA'],
  [5.5, 'Bashiir C. · 071•••6650', 'BC'],
  [25, 'Sahra N. · 071•••0912', 'SN'],
  [12, 'Maxamed J. · 071•••7743', 'MJ'],
]
const usd = (n) => '$' + n.toFixed(2)

function MyCashDemo() {
  return (
    <Stage glow="#E8A824">
      {({ active }) => <MyCashApp active={active} />}
    </Stage>
  )
}

function MyCashApp({ active }) {
  const [state, setState] = useState({ amt: 10, got: true, run: 0, total: 1860, rows: MC_START })
  const count = useRef(0)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  useInterval(
    () => {
      const n = count.current++
      const [amt, name, ini] = MC_NEXT[n % MC_NEXT.length]
      setState((s) => ({ ...s, amt, got: false, run: s.run + 1 }))
      timer.current = setTimeout(() => {
        setState((s) => ({
          ...s,
          got: true,
          total: s.total + amt,
          rows: [{ id: `n${n}`, ini, name, amt, fresh: true }, ...s.rows].slice(0, 3),
        }))
      }, 1300)
    },
    3400,
    active
  )

  return (
    <div className="pd mc">
      <aside className="side">
        <div className="brand">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="5.5" fill="#fff" />
            <rect x="5" y="5" width="6" height="6" rx="1.6" fill="#14215C" />
            <rect x="13" y="5" width="6" height="6" rx="1.6" fill="#14215C" />
            <rect x="5" y="13" width="6" height="6" rx="1.6" fill="#14215C" />
            <rect x="13" y="13" width="6" height="6" rx="1.6" fill="#E8A824" />
          </svg>
          mc·panel
        </div>
        <Nav items={['Overview', 'Customers', 'Transfers', 'Agents', 'Settings']} active="Overview" />
      </aside>
      <div className="main">
        <div className="top">
          <b>Overview</b>
          <span className="chip">Today · {money(state.total)}</span>
        </div>
        <div className="flow">
          <div className="pc from">
            <small>SAHAL · EVC</small>
            <span className="amt">{usd(state.amt)}</span>
          </div>
          <div className="track">
            <span key={state.run} className={`coin${state.run > 0 ? ' go' : ''}`}>$</span>
          </div>
          <div className={`pc to${state.got ? ' got' : ''}`}>
            <small>MyCash</small>
            <span className="amt">+{usd(state.amt)}</span>
            <span className="ok">SENT</span>
          </div>
        </div>
        <div className="panel">
          <h4>
            Recent transfers <span style={{ color: '#8A93B8', fontWeight: 500 }}>214 today</span>
          </h4>
          <div className="feed">
            {state.rows.map((row) => (
              <div key={row.id} className={`mrow${row.fresh ? ' new' : ''}`}>
                <i>{row.ini}</i>
                <span>{row.name}</span>
                <span className="amt">{usd(row.amt)}</span>
                <span className="sent">Sent</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------------

const DEMOS = {
  xisaabiye: XisaabiyeDemo,
  hdcrm: CrmDemo,
  ereseller: EResellerDemo,
  mycashpay: MyCashDemo,
}

export default function ProjectDemo({ projectKey }) {
  const Demo = DEMOS[projectKey]
  return Demo ? <Demo /> : null
}
