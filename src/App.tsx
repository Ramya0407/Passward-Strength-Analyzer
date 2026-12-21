import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const iconPaths = {
  shield: <path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z"/>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/></>,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
  eye: <><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></>,
  hide: <><path d="m3 3 18 18M10.6 6.1 12 6c6.4 0 10 6 10 6a17.9 17.9 0 0 1-3.1 3.5M6.2 7.7A17.5 17.5 0 0 0 2 12s3.6 6 10 6c1.3 0 2.5-.2 3.5-.6"/></>,
  pulse: <path d="M2 12h4l3-7 5 14 3-7h5"/>,
  key: <><circle cx="8" cy="15" r="5"/><path d="m11.5 11.5 8-8 2 2-2 2 1.5 1.5-2 2L17.5 9"/></>,
  book: <><path d="M12 6c-2-2-5-3-9-2v15c4-1 7 0 9 2 2-2 5-3 9-2V4c-4-1-7 0-9 2Zm0 0v15"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  cross: <path d="m6 6 12 12M6 18 18 6"/>,
  refresh: <><path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 8a7 7 0 0 1 12-2l2 6M4 12l2 6a7 7 0 0 0 12-2"/></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
  phone: <><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2m-3-7 1.5 1.5L15 9"/></>,
  alert: <><path d="M10.3 4.6 3 18a1.3 1.3 0 0 0 1.2 2h15.6a1.3 1.3 0 0 0 1.2-2L13.7 4.6a1.9 1.9 0 0 0-3.4 0Z"/><path d="M12 9v4m0 3h.01"/></>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
}
type IconName = keyof typeof iconPaths
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{iconPaths[name]}</svg>
}

const pages = [
  { id: 'home', label: 'Home' },
  { id: 'analyzer', label: 'Analyzer' },
  { id: 'generator', label: 'Password Generator' },
  { id: 'tips', label: 'Security Tips' },
  { id: 'about', label: 'About' },
] as const
type Page = typeof pages[number]['id']
const getPage = (): Page => pages.find(({ id }) => `#${id}` === window.location.hash)?.id ?? 'home'
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const panel = 'rounded-2xl border border-line bg-panel'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[10px] bg-linear-to-r from-[#6034d5] to-[#723cde] px-5 text-sm font-semibold text-white shadow-[0_4px_22px_#7c3aed32] transition hover:brightness-115'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-line bg-[#15162a] px-4 text-sm font-semibold text-ink transition hover:border-violet-400/65'
const themes = {
  violet: 'border-[#392963] bg-[#241943] text-[#c0a1ff]',
  cyan: 'border-[#224454] bg-[#102831] text-[#6de5f5]',
  green: 'border-[#204638] bg-[#112b25] text-[#73e9b5]',
}
type Tone = keyof typeof themes

function Logo() {
  return <a href="#home" className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-md" aria-label="CyberShield home">
    <span className="grid size-9 place-items-center rounded-[10px] border border-[#8856ee] bg-linear-to-br from-[#572eaa] to-[#2b1b57] text-[#f0e5ff] shadow-[0_0_21px_#8644ff30]"><Icon name="shield" size={20}/></span>
    <span className="text-[19px] font-bold tracking-[-0.045em] text-ink">Cyber<span className="text-[#b997ff]">Shield</span></span>
  </a>
}

function PrivacyMark() {
  return <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#22413d] bg-[#102320] px-3 py-1.5 text-xs font-semibold text-[#85e7b8]"><span className="size-1.5 rounded-full bg-[#6ee7a9] shadow-[0_0_9px_#5af8a8ae]"/>Privacy First</span>
}

function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false)
  return <header className="relative z-10 border-b border-[#222039] bg-[#0a0a17]">
    <div className={`${wrap} flex min-h-[73px] flex-wrap items-center justify-between gap-x-5 md:flex-nowrap`}>
      <Logo/>
      <button type="button" className={`${secondary} md:hidden`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close navigation' : 'Open navigation'}><Icon name={open ? 'cross' : 'menu'}/></button>
      <nav id="site-nav" aria-label="Main navigation" className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 pb-3 md:flex md:w-auto md:flex-row md:items-center md:pb-0`}>
        {pages.map(({ id, label }) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={id === page ? 'page' : undefined} className={`flex min-h-11 items-center whitespace-nowrap rounded-lg px-3 text-sm font-medium transition lg:px-4 ${id === page ? 'bg-[#21183b] text-[#d4b9ff]' : 'text-muted hover:bg-[#181529] hover:text-ink'}`}>{label}</a>)}
      </nav>
      <div className="hidden lg:block"><PrivacyMark/></div>
    </div>
  </header>
}

function HeroArtwork() {
  const circuits = [
    ['M34 108h71l17 17h63', 34, 108], ['M82 65h56l32 35h38', 82, 65],
    ['M20 220h96l34-35h37', 20, 220], ['M63 288h72l39-42h30', 63, 288],
    ['M522 89h-82l-38 39h-38', 522, 89], ['M552 165h-92l-29 22h-52', 552, 165],
    ['M533 272h-70l-43-41h-43', 533, 272], ['M473 316h-50l-54-53h-23', 473, 316],
    ['M268 26v30l17 17', 268, 26], ['M305 344v-31l18-20', 305, 344],
  ] as const
  const stars = [[55,143],[97,247],[183,56],[207,294],[384,47],[453,58],[491,126],[500,214],[431,296],[149,319],[370,323],[94,167]]
  return <svg viewBox="0 0 570 370" aria-hidden="true" className="mx-auto w-full max-w-[590px] overflow-visible">
    <defs>
      <radialGradient id="aura"><stop stopColor="#6537dc" stopOpacity=".63"/><stop offset=".57" stopColor="#46268d" stopOpacity=".31"/><stop offset="1" stopColor="#29204a" stopOpacity="0"/></radialGradient>
      <radialGradient id="floor"><stop stopColor="#6e40ef" stopOpacity=".64"/><stop offset="1" stopColor="#5736c7" stopOpacity="0"/></radialGradient>
      <linearGradient id="shieldEdge" x2=".9" y2="1"><stop stopColor="#dcbdff"/><stop offset=".35" stopColor="#a478ff"/><stop offset=".72" stopColor="#6736ef"/><stop offset="1" stopColor="#b49aff"/></linearGradient>
      <linearGradient id="shieldFace" x2=".9" y2="1"><stop stopColor="#56349b"/><stop offset=".48" stopColor="#2c1b60"/><stop offset="1" stopColor="#170e3b"/></linearGradient>
      <linearGradient id="bevel" x2="1" y2="1"><stop stopColor="#8958ee"/><stop offset="1" stopColor="#362079"/></linearGradient>
      <linearGradient id="lockFill" x2=".75" y2="1"><stop stopColor="#ebdcff"/><stop offset=".5" stopColor="#b48aff"/><stop offset="1" stopColor="#8c5af5"/></linearGradient>
      <linearGradient id="trace"><stop stopColor="#6d49cf" stopOpacity=".3"/><stop offset=".5" stopColor="#9871fc" stopOpacity=".72"/><stop offset="1" stopColor="#6d49cf" stopOpacity=".3"/></linearGradient>
      <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#8c6af5" opacity=".24"/></pattern>
      <pattern id="shieldGrid" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M15 0H0v15" fill="none" stroke="#bd9eff" strokeOpacity=".13"/></pattern>
      <filter id="glow" x="-.5" y="-.5" width="2" height="2"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <path id="shell" d="M285 69c-24 19-56 31-90 36v60c0 60 37 103 90 130 53-27 90-70 90-130v-60c-34-5-66-17-90-36Z"/>
      <path id="face" d="M285 87c-21 15-48 25-74 30v48c0 48 27 85 74 113 47-28 74-65 74-113v-48c-26-5-53-15-74-30Z"/>
    </defs>
    <ellipse cx="286" cy="180" rx="266" ry="182" fill="url(#aura)"/>
    <rect x="30" y="39" width="509" height="273" fill="url(#dots)"/>
    <ellipse cx="285" cy="294" rx="171" ry="40" fill="url(#floor)"/>
    <g fill="none" stroke="#9168f7">
      <ellipse cx="285" cy="296" rx="170" ry="33" opacity=".26"/><ellipse cx="285" cy="296" rx="137" ry="24" opacity=".46"/><ellipse cx="285" cy="295" rx="105" ry="16" opacity=".62"/>
      <circle cx="285" cy="178" r="125" opacity=".24" strokeDasharray="2 6"/><circle cx="285" cy="178" r="145" opacity=".26"/><circle cx="285" cy="178" r="157" opacity=".16" strokeDasharray="39 12 3 12"/>
    </g>
    {circuits.map(([d,x,y]) => <g key={d}><path d={d} stroke="url(#trace)" fill="none"/><circle cx={x} cy={y} r="3" fill="#18132f" stroke="#8a66e8"/><circle cx={x} cy={y} r="1" fill="#b395ff"/></g>)}
    {stars.map(([x,y], i) => <g key={x} fill={i%3 === 0 ? '#6bf0e2' : '#c6a4ff'} opacity={i%3 === 0 ? '.8' : '.55'}><circle cx={x} cy={y} r={i%3 === 0 ? '2' : '1.4'}/>{i%3 === 0 && <path d={`M${x-5} ${y}h10m-5-5v10`} stroke="#6bf0e2" strokeOpacity=".45"/>}</g>)}
    <use href="#shell" transform="translate(8 7)" fill="#211148" stroke="#6240b9" strokeWidth="2"/>
    <use href="#shell" fill="#432381" stroke="#8f57ff" strokeWidth="4" filter="url(#glow)"/>
    <use href="#shell" fill="url(#bevel)" stroke="url(#shieldEdge)" strokeWidth="2.5"/>
    <use href="#face" fill="url(#shieldFace)" stroke="#ab80ff" strokeOpacity=".75" strokeWidth="1.4"/>
    <use href="#face" fill="url(#shieldGrid)"/>
    <path d="M285 91v180M216 160l69 37 69-37M234 221l51-22 51 22" fill="none" stroke="#c7a6ff" strokeOpacity=".17"/>
    <g filter="url(#glow)">
      <path d="M263 170v-12a22 22 0 0 1 44 0v12" stroke="url(#lockFill)" strokeWidth="7" fill="none"/>
      <rect x="254" y="167" width="62" height="49" rx="10" fill="url(#lockFill)" stroke="#eadbff" strokeOpacity=".8"/>
    </g>
    <path d="M282 193a5.5 5.5 0 1 1 6 0v7a3 3 0 0 1-6 0Z" fill="#30205d"/>
    <g transform="translate(66 86)">
      <rect width="48" height="45" rx="11" fill="#18142e" stroke="#6147a1"/>
      <path d="m19 16-6 6 6 6m10-12 6 6-6 6m-3-14-4 16" fill="none" stroke="#bd9aff" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
    <g transform="translate(444 227)">
      <rect width="48" height="45" rx="11" fill="#101e2d" stroke="#356b78"/>
      <path d="M24 33s9-4 9-11v-6l-9-4-9 4v6c0 7 9 11 9 11Z" fill="none" stroke="#78ebdf" strokeWidth="1.5"/><path d="m21 22 2 2 4-4" fill="none" stroke="#78ebdf" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
    <path d="M202 121v-11l12-2m151 90-5 13m-95 66 11 7" fill="none" stroke="#e2c7ff" strokeWidth="2" strokeLinecap="round" opacity=".8"/>
  </svg>
}

function Badge({ icon, children }: { icon: IconName; children: ReactNode }) {
  return <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#46316d] bg-[#23183c] px-3 py-1.5 text-xs font-semibold tracking-[.105em] text-[#d1b6ff]"><Icon name={icon} size={14}/>{children}</span>
}

function PasswordForm({ password, setPassword, onAnalyze, home = false }: {
  password: string; setPassword: (value: string) => void; onAnalyze: () => void; home?: boolean
}) {
  const [visible, setVisible] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onAnalyze()
  }
  return <form onSubmit={submit} className={home ? 'max-w-[545px]' : ''} autoComplete="off">
    <label htmlFor="password" className="mb-2.5 block text-sm font-semibold text-ink">Enter a password to test</label>
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="flex min-h-[52px] min-w-0 flex-1 items-center rounded-[10px] border border-[#35314e] bg-[#0a0b18] pl-3.5 text-[#b499fa] focus-within:border-[#af87ff]">
        <Icon name="lock" size={17}/>
        <input id="password" type={visible ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Type your password…" required autoComplete="off" autoCapitalize="none" spellCheck={false} className="min-w-0 flex-1 rounded px-3 py-3 text-sm text-ink placeholder:text-[#9392ad]"/>
        <button type="button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)} className="grid size-11 shrink-0 place-items-center rounded-lg text-muted hover:text-ink"><Icon name={visible ? 'hide' : 'eye'} size={18}/></button>
      </div>
      <button type="submit" className={primary}>Analyse Password <Icon name="arrow" size={17}/></button>
    </div>
    <p className="mt-3.5 flex items-start gap-2 text-sm text-muted"><span className="mt-0.5 text-[#77dfb6]"><Icon name="shield" size={15}/></span>Passwords are never stored or sent to a server.</p>
  </form>
}

const features: { title: string; text: string; action: string; page: Page; icon: IconName; tone: Tone }[] = [
  {title: 'Password Analyzer', text: 'Get a clear strength score and practical suggestions for a safer password.', action: 'Open analyzer', page: 'analyzer', icon: 'pulse', tone: 'violet'},
  {title: 'Password Generator', text: 'Create strong, random passwords with customizable length and character options.', action: 'Generate a password', page: 'generator', icon: 'key', tone: 'cyan'},
  {title: 'Security Tips', text: 'Learn simple habits that help protect your accounts and digital identity.', action: 'Explore security tips', page: 'tips', icon: 'book', tone: 'green'},
]

function IconTile({ icon, tone = 'violet' }: { icon: IconName; tone?: Tone }) {
  return <span className={`grid size-11 shrink-0 place-items-center rounded-[11px] border ${themes[tone]}`}><Icon name={icon} size={21}/></span>
}

function Home({ password, setPassword, onAnalyze }: Parameters<typeof PasswordForm>[0]) {
  return <>
    <section className="relative isolate overflow-hidden border-b border-[#24203e] bg-[radial-gradient(ellipse_at_78%_52%,#1c1237_0%,#101021_44%,#0a0b17_76%)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8c6be013_1px,transparent_1px),linear-gradient(to_bottom,#8c6be013_1px,transparent_1px)] bg-size-[42px_42px] mask-[linear-gradient(to_right,transparent_8%,black_95%)]"/>
      <div className={`${wrap} grid items-center gap-8 pt-[58px] pb-[32px] md:grid-cols-[1.12fr_1fr] md:gap-2 md:py-[68px] lg:grid-cols-[1.04fr_1fr] lg:py-[72px]`}>
        <div>
          <Badge icon="shield">PASSWORD SECURITY TOOLKIT</Badge>
          <h1 tabIndex={-1} className="mt-5 text-[clamp(2.6rem,5.05vw,4.5rem)] leading-[1.05] font-bold tracking-[-0.065em] text-ink">Protect Your<br/><span className="bg-linear-to-r from-[#d1afff] via-[#a88bfc] to-[#8d84ff] bg-clip-text text-transparent">Digital Identity</span></h1>
          <p className="mt-5 max-w-[475px] text-base leading-7 text-muted lg:text-[17px]">Strong passwords are your first line of defense. Test your password strength, generate secure alternatives, and build safer online habits.</p>
          <div className="mt-7"><PasswordForm home {...{ password, setPassword, onAnalyze }}/></div>
        </div>
        <div className="md:-mr-2 lg:-mr-4"><HeroArtwork/></div>
      </div>
    </section>
    <section className={`${wrap} pt-10 pb-12 lg:pt-11`} aria-labelledby="tools-title">
      <div className="mb-6">
        <div className="mb-2.5 flex items-center gap-2.5 text-xs font-semibold tracking-[.14em] text-[#be9cff]"><span className="h-px w-5 bg-[#ae85ff]"/>THE TOOLKIT</div>
        <h2 id="tools-title" className="text-[28px] leading-tight font-bold tracking-[-.045em] text-ink lg:text-[32px]">Tools for a safer digital life</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
        {features.map(feature => <article key={feature.page} className={`${panel} flex flex-col items-start bg-linear-to-br from-[#141527] to-[#10111e] p-5 pb-3.5 transition hover:border-[#59437e] lg:px-6 lg:pt-5.5`}>
          <IconTile icon={feature.icon} tone={feature.tone}/>
          <h3 className="mt-3.5 text-[17px] font-semibold tracking-[-.025em] text-ink">{feature.title}</h3>
          <p className="mt-1.5 max-w-[300px] flex-1 text-sm leading-[1.6] text-muted">{feature.text}</p>
          <a href={`#${feature.page}`} className={`mt-1.5 inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold hover:underline ${feature.tone === 'cyan' ? 'text-[#83e3f3]' : feature.tone === 'green' ? 'text-[#83e7b5]' : 'text-[#caaaff]'}`}>{feature.action} <Icon name="arrow" size={15}/></a>
        </article>)}
      </div>
    </section>
  </>
}

function PageFrame({ icon, badge, title, description, children }: { icon: IconName; badge: string; title: string; description: string; children: ReactNode }) {
  return <section className="flex-1 bg-[radial-gradient(ellipse_at_50%_0%,#20143b_0%,transparent_58%)]">
    <div className={`${wrap} pt-13 pb-16 md:pt-17`}>
      <div className="mb-9 max-w-[650px]"><Badge icon={icon}>{badge}</Badge><h1 tabIndex={-1} className="mt-4 text-4xl leading-tight font-bold tracking-[-.055em] text-ink sm:text-5xl">{title}</h1><p className="mt-3 text-base leading-7 text-muted">{description}</p></div>
      {children}
    </div>
  </section>
}

function Analyzer({ password, setPassword, onAnalyze, analyzed }: Parameters<typeof PasswordForm>[0] & { analyzed: string }) {
  const length = Array.from(analyzed).length
  const checks = [
    { title: 'At least 15 characters', met: length >= 15, tip: 'Use at least 15 characters. A longer password or passphrase is a good place to start.' },
    { title: 'Uppercase letters', met: /\p{Lu}/u.test(analyzed), tip: 'An uppercase letter can add variety when making a random password.' },
    { title: 'Lowercase letters', met: /\p{Ll}/u.test(analyzed), tip: 'Consider including lowercase letters for more variety.' },
    { title: 'Numbers', met: /\p{Nd}/u.test(analyzed), tip: 'If you add numbers, avoid using predictable choices like a birthday.' },
    { title: 'Special characters', met: /[^\p{L}\p{N}\p{M}\s]/u.test(analyzed), tip: 'If the site allows it, symbols can add variety.' },
  ]
  const predictable = /password|qwerty|letmein/i.test(analyzed) || /^(.)\1{3,}$/u.test(analyzed) || /^(?:1234567890?|0123456789?)$/u.test(analyzed) || !analyzed.trim()
  const raw = Math.min(100, Math.min(length * 4, 80) + checks.slice(1).filter(check => check.met).length * 5)
  const score = predictable || length < 8 ? Math.min(39, raw) : length < 15 ? Math.min(74, raw) : raw
  const rank = score >= 75 ? 'Strong' : score >= 40 ? 'Medium' : 'Weak'
  const color = score >= 75 ? '#78e8ae' : score >= 40 ? '#f5cf78' : '#ff9aa7'
  const missing = checks.filter(check => !check.met)
  return <PageFrame icon="pulse" badge="STRENGTH CHECK" title="Password Analyzer" description="See how your password holds up against basic strength checks and find ways to make it safer.">
    <div className="grid items-start gap-5 lg:grid-cols-[1.12fr_1fr]">
      <div className="grid gap-5">
        <div className={`${panel} p-5 sm:p-6`}><PasswordForm {...{ password, setPassword, onAnalyze }}/></div>
        <section className={`${panel} p-5 sm:p-6`} aria-labelledby="score-label">
          <div className="flex items-center justify-between gap-3"><h2 id="score-label" className="text-lg font-semibold">Strength score</h2>{analyzed && <span className="rounded-full border px-3 py-1 text-xs font-semibold" style={{ color, borderColor: `${color}60`, background: `${color}15` }}>{rank}</span>}</div>
          <div className="mt-4 flex items-baseline gap-2" aria-live="polite"><strong className="text-5xl tracking-[-.06em]" style={analyzed ? { color } : undefined}>{analyzed ? score : '—'}</strong><span className="text-sm text-muted">/ 100</span></div>
          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-[#27253d]" role="progressbar" aria-label="Password strength score" aria-valuenow={analyzed ? score : undefined} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full transition-[width,background-color] duration-700 ease-out" style={{ width: `${analyzed ? score : 0}%`, backgroundColor: color, boxShadow: `0 0 18px ${color}90` }}/></div>
          <div className="mt-2.5 flex justify-between text-sm text-muted">{['Weak', 'Medium', 'Strong'].map((label) => <span key={label} style={analyzed && rank === label ? { color } : undefined}>{label}</span>)}</div>
          <p className="mt-5 text-sm leading-6 text-muted">{analyzed ? 'This score is an estimate based on length, variety, and a few predictable patterns. It does not check for password leaks or reuse.' : 'Enter a password and select Analyse Password to see your results.'}</p>
        </section>
      </div>
      <div className="grid gap-5">
        <section className={`${panel} p-5 sm:p-6`}><h2 className="text-lg font-semibold">Password checklist</h2><ul className="mt-3 divide-y divide-line">{checks.map(({ title, met }) => <li key={title} className="flex min-h-11 items-center gap-3 py-2 text-sm"><span className={`grid size-6 place-items-center rounded-full ${!analyzed ? 'bg-[#25243d] text-muted' : met ? 'bg-[#17352b] text-[#88e9b7]' : 'bg-[#352333] text-[#ff9aa7]'}`}>{analyzed ? <Icon name={met ? 'check' : 'cross'} size={14}/> : '–'}</span><span className="sr-only">{!analyzed ? 'Not checked: ' : met ? 'Met: ' : 'Not met: '}</span>{title}</li>)}</ul></section>
        <section className={`${panel} p-5 sm:p-6`}><h2 className="text-lg font-semibold">How to improve</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
          {analyzed && predictable && <li>Avoid common words and predictable sequences or repeats.</li>}
          {analyzed && missing.map(({ title, tip }) => <li key={title}>{tip}</li>)}
          <li>Use a unique password for each account, preferably saved in a password manager.</li>
        </ul><a href="#generator" className="mt-2 inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-[#caaaff] hover:underline">Try the password generator <Icon name="arrow" size={15}/></a></section>
      </div>
    </div>
  </PageFrame>
}

const options = [
  { name: 'Uppercase letters', chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', example: 'A–Z' },
  { name: 'Lowercase letters', chars: 'abcdefghijklmnopqrstuvwxyz', example: 'a–z' },
  { name: 'Numbers', chars: '0123456789', example: '0–9' },
  { name: 'Symbols', chars: '!@#$%^&*()-_=+[]{}:;,.?', example: '! @ # $' },
]

function randomIndex(max: number) {
  const word = new Uint32Array(1)
  const limit = 2 ** 32 - (2 ** 32 % max)
  do { globalThis.crypto.getRandomValues(word) } while (word[0] >= limit)
  return word[0] % max
}
function generatePassword(length: number, enabled: boolean[]) {
  const sets = options.filter((_, index) => enabled[index]).map(option => option.chars)
  const pool = sets.join('')
  if (!pool) return ''
  const result = sets.map(set => set[randomIndex(set.length)])
  while (result.length < length) result.push(pool[randomIndex(pool.length)])
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1)
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result.join('')
}

function Generator({ onAnalyze }: { onAnalyze: (value: string) => void }) {
  const [length, setLength] = useState(20)
  const [enabled, setEnabled] = useState([true, true, true, true])
  const [value, setValue] = useState(() => generatePassword(20, [true, true, true, true]))
  const [notice, setNotice] = useState('')
  const output = useRef<HTMLInputElement>(null)
  function regenerate(nextLength = length, nextEnabled = enabled) {
    setValue(generatePassword(nextLength, nextEnabled))
    setNotice('')
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setNotice('Password copied.')
    } catch {
      output.current?.focus()
      output.current?.select()
      setNotice('Automatic copy was unavailable. Use your device’s copy command.')
    }
  }
  return <PageFrame icon="key" badge="SECURE GENERATION" title="Password Generator" description="Create a unique, random password in your browser. Choose a length and the characters the site allows.">
    <div className="grid items-start gap-5 lg:grid-cols-[1.35fr_1fr]">
      <section className={`${panel} p-5 sm:p-7`}>
        <label htmlFor="generated" className="text-sm font-semibold">Generated password</label>
        <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row"><input ref={output} id="generated" className="min-h-12 min-w-0 flex-1 rounded-[10px] border border-line bg-[#0a0b18] px-3.5 font-mono text-base text-[#d7bbff]" value={value} readOnly placeholder="Select a character type" autoComplete="off"/><button type="button" onClick={copy} disabled={!value} className={`${secondary} disabled:cursor-not-allowed disabled:opacity-60`}><Icon name={notice === 'Password copied.' ? 'check' : 'copy'} size={17}/>Copy password</button></div>
        <p role="status" className="mt-2 min-h-6 text-sm leading-6 text-[#8ae7bd]">{notice || (!value ? 'Select at least one character type.' : '')}</p>
        <div className="mt-4 flex items-center justify-between"><label htmlFor="length" className="text-sm font-semibold">Password length</label><output htmlFor="length" className="rounded-md border border-[#46316d] bg-[#23183c] px-2.5 py-1 text-sm font-semibold text-[#d1b6ff]">{length} characters</output></div>
        <input id="length" type="range" min="8" max="64" value={length} onChange={e => { const next = Number(e.target.value); setLength(next); regenerate(next) }} className="h-11 w-full cursor-pointer accent-[#b18aff]"/>
        <div aria-hidden="true" className="flex justify-between text-sm text-muted"><span>8</span><span>64</span></div>
        <fieldset className="mt-6"><legend className="mb-2.5 text-sm font-semibold">Character types</legend><div className="grid gap-2.5 sm:grid-cols-2">{options.map(({ name, example }, index) => <label key={name} className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg border border-line bg-[#111224] px-3 text-sm"><input type="checkbox" checked={enabled[index]} onChange={() => { const next = enabled.map((item, i) => i === index ? !item : item); setEnabled(next); regenerate(length, next) }} className="size-4 shrink-0 accent-[#b18aff]"/>{name}<span aria-hidden="true" className="ml-auto whitespace-nowrap text-xs text-muted">{example}</span></label>)}</div></fieldset>
        <div className="mt-6 flex flex-wrap gap-2.5"><button type="button" disabled={!value} onClick={() => regenerate()} className={`${primary} disabled:cursor-not-allowed disabled:opacity-60`}><Icon name="refresh" size={17}/>Generate password</button><button type="button" disabled={!value} className={`${secondary} disabled:cursor-not-allowed disabled:opacity-60`} onClick={() => onAnalyze(value)}>Analyse this password <Icon name="arrow" size={16}/></button></div>
      </section>
      <aside className={`${panel} p-5 sm:p-6`}><IconTile icon="lock" tone="green"/><h2 className="mt-4 text-lg font-semibold">Make every password unique</h2><p className="mt-2 text-sm leading-6 text-muted">A password manager can store long, random passwords so you don’t have to remember each one. Generate a separate password for every account.</p><p className="mt-4 border-t border-line pt-4 text-sm leading-6 text-muted">Passwords are generated with your browser’s secure random number generator and are not saved by CyberShield. Copying sends the password to your device’s clipboard.</p></aside>
    </div>
  </PageFrame>
}

const tips: { icon: IconName; tone: Tone; title: string; text: string; note: string }[] = [
  {icon: 'key', tone: 'violet', title: 'Prioritize length', text: 'Aim for at least 15 characters when the site allows it. A long, randomly generated password is a good default.', note: 'For a password you must remember, use a passphrase made of randomly chosen, unrelated words.'},
  {icon: 'alert', tone: 'cyan', title: 'Avoid common mistakes', text: 'Skip names, birthdays, keyboard patterns, famous quotes, and simple substitutions for letters.', note: 'Adding “123!” to a familiar word does not make it unpredictable.'},
  {icon: 'layers', tone: 'green', title: 'Never reuse passwords', text: 'If one service leaks a reused password, any other account using it is at risk too.', note: 'Use a password manager to keep a unique password for each account.'},
  {icon: 'phone', tone: 'violet', title: 'Enable two-factor authentication', text: 'Two-factor authentication (2FA) adds a second check at sign-in, so a password alone isn’t enough.', note: 'Prefer a passkey or security key when available. An authenticator app is another good option.'},
]

function Tips() {
  return <PageFrame icon="book" badge="SECURITY GUIDE" title="Security Tips" description="These four habits help protect your accounts even if a password gets exposed.">
    <div className="grid gap-5 md:grid-cols-2">{tips.map(({ icon, tone, title, text, note }) => <article className={`${panel} p-5 sm:p-6`} key={title}><IconTile {...{ icon, tone }}/><h2 className="mt-4 text-xl font-semibold tracking-tight">{title}</h2><p className="mt-2 text-sm leading-6 text-muted">{text}</p><p className="mt-4 border-t border-line pt-4 text-sm leading-6 text-ink">{note}</p></article>)}</div>
  </PageFrame>
}

function About() {
  const details: { icon: IconName; tone: Tone; title: string; text: string }[] = [
    {icon: 'pulse', tone: 'violet', title: 'What the analyzer measures', text: 'CyberShield compares password length and character variety against a simple checklist and flags a few predictable patterns. The 0–100 score is a learning aid, not a guarantee.'},
    {icon: 'code', tone: 'cyan', title: 'How it’s built', text: 'HTML provides the structure, CSS handles layout and styling, and JavaScript powers the analyzer and generator. The app uses React, TypeScript, and the browser’s Web Crypto API.'},
    {icon: 'key', tone: 'violet', title: 'Password security and cryptography', text: 'Secure sites should store salted password hashes rather than the passwords themselves. When you sign in, the service uses the salt and its password-hashing algorithm to verify what you entered. CyberShield uses Web Crypto only to generate random passwords.'},
    {icon: 'lock', tone: 'green', title: 'Privacy and limitations', text: 'CyberShield doesn’t save or transmit the passwords you enter or generate. It doesn’t check breach databases or detect password reuse. For a demo or on a shared device, test with a sample password.'},
  ]
  return <PageFrame icon="info" badge="ABOUT THE PROJECT" title="About CyberShield" description="A college cybersecurity project that makes it easier to understand password strength, create safer passwords, and build better online security habits.">
    <div className="grid gap-5 md:grid-cols-2">{details.map(({ icon, tone, title, text }) => <article className={`${panel} p-5 sm:p-6`} key={title}><IconTile {...{ icon, tone }}/><h2 className="mt-4 text-xl font-semibold tracking-tight">{title}</h2><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}</div>
  </PageFrame>
}

function Footer() {
  return <footer className="border-t border-[#242039] bg-[#090a15]"><div className={`${wrap} flex flex-wrap items-center justify-between gap-x-5 gap-y-1 py-3`}><Logo/><p className="flex items-center gap-2 text-sm text-muted"><span className="text-[#83e7b5]"><Icon name="lock" size={15}/></span>Runs locally in your browser</p><a href="#about" className="inline-flex min-h-11 items-center rounded text-sm text-muted hover:text-ink">About this project <span className="ml-2"><Icon name="arrow" size={15}/></span></a></div></footer>
}

export default function App() {
  const [page, setPage] = useState(getPage)
  const [password, setPassword] = useState('')
  const [analyzed, setAnalyzed] = useState('')
  const main = useRef<HTMLElement>(null)
  const navigateFocus = useRef(false)
  useEffect(() => {
    const onHashChange = () => { navigateFocus.current = true; setPage(getPage()) }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  useEffect(() => {
    document.title = page === 'home' ? 'CyberShield | Password Security Toolkit' : `CyberShield | ${pages.find(item => item.id === page)?.label}`
    if (navigateFocus.current) {
      window.scrollTo(0, 0)
      main.current?.querySelector('h1')?.focus({ preventScroll: true })
      navigateFocus.current = false
    }
  }, [page])
  const onAnalyze = () => { setAnalyzed(password); if (page !== 'analyzer') window.location.hash = 'analyzer' }
  const onGeneratedAnalyze = (value: string) => { setPassword(value); setAnalyzed(value); window.location.hash = 'analyzer' }
  return <div className="flex min-h-screen flex-col">
    <Header page={page}/>
    <main ref={main} className="flex flex-1 flex-col">
      {page === 'home' && <Home {...{ password, setPassword, onAnalyze }}/>}
      {page === 'analyzer' && <Analyzer {...{ password, setPassword, onAnalyze, analyzed }}/>}
      {page === 'generator' && <Generator onAnalyze={onGeneratedAnalyze}/>}
      {page === 'tips' && <Tips/>}
      {page === 'about' && <About/>}
    </main>
    <Footer/>
  </div>
}
