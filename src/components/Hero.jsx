import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, FolderGit2, Mail, Bug, Boxes, Workflow, ShieldCheck } from 'lucide-react'

const roles = ['Manual Testing', 'Automation Testing', 'API Testing', 'Web Testing']

const consoleLines = [
  { text: 'npx run-suite --env=production', type: 'cmd' },
  { text: 'login.spec.js ............ PASS', type: 'pass' },
  { text: 'checkout-api.spec.js ..... PASS', type: 'pass' },
  { text: 'regression-suite.spec.js . PASS', type: 'pass' },
  { text: 'cross-browser.spec.js .... PASS', type: 'pass' },
  { text: '4 passed, 0 failed  (2.4s)', type: 'summary' },
]

function TestConsole() {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (shown >= consoleLines.length) return
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 500 : 550)
    return () => clearTimeout(t)
  }, [shown])

  return (
    <div className="relative rounded-2xl glass shadow-card p-5 font-mono text-[13px] leading-7 w-full max-w-md">
      <div className="flex gap-1.5 mb-3">
        <span className="w-3 h-3 rounded-full bg-fail/70" />
        <span className="w-3 h-3 rounded-full bg-amber-400/70" />
        <span className="w-3 h-3 rounded-full bg-pass/70" />
        <span className="ml-3 text-slate-400 text-xs">test-runner — zsh</span>
      </div>
      <div className="min-h-[168px]">
        {consoleLines.slice(0, shown).map((l, i) => (
          <div
            key={i}
            className={
              l.type === 'cmd'
                ? 'text-accent-400'
                : l.type === 'pass'
                ? 'text-pass'
                : 'text-slate-300 font-semibold pt-1'
            }
          >
            {l.type === 'cmd' ? `$ ${l.text}` : l.text}
          </div>
        ))}
        {shown < consoleLines.length && <span className="terminal-caret text-accent-400" />}
      </div>
    </div>
  )
}

const floatingIcons = [
  { Icon: Bug, className: 'top-4 -left-6 text-fail/70', delay: 0 },
  { Icon: ShieldCheck, className: 'bottom-10 -right-6 text-pass/70', delay: 1.2 },
  { Icon: Boxes, className: 'top-1/2 -right-10 text-primary-400/70', delay: 0.6 },
  { Icon: Workflow, className: 'bottom-0 left-8 text-accent-400/70', delay: 1.8 },
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [display, setDisplay] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    const speed = deleting ? 40 : 80
    const t = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, display.length + 1))
        if (display.length + 1 === current.length) setTimeout(() => setDeleting(true), 1200)
      } else {
        setDisplay(current.slice(0, display.length - 1))
        if (display.length === 0) {
          setDeleting(false)
          setRoleIndex((i) => (i + 1) % roles.length)
        }
      }
    }, speed)
    return () => clearTimeout(t)
  }, [display, deleting, roleIndex])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-grid"
    >
      {/* gradient blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-500/30 blur-[100px] animate-float" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-accent-400/20 blur-[110px] animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center w-full relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="tc-label">TC-00 // HERO.INIT</span>
          <h2 className="mt-4 text-lg text-slate-500 dark:text-slate-400">Hello, I'm</h2>
          <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-tight">
            Pradeep <span className="text-primary-500 dark:text-accent-400">S</span>
          </h1>
          <div className="mt-3 h-9 font-display text-2xl sm:text-3xl font-semibold text-slate-700 dark:text-slate-200">
            {display}
            <span className="terminal-caret" />
          </div>

          <p className="mt-6 text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
            I am a passionate Software Testing Engineer with strong knowledge of Manual
            Testing, Automation Testing, API Testing, and modern web technologies. I enjoy
            ensuring software quality through efficient testing strategies, automation
            frameworks, and continuous learning.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/resume-pradeep-s.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 text-sm font-semibold shadow-glow transition-colors"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-primary-500 text-primary-600 dark:text-accent-400 dark:border-accent-400 px-6 py-3 text-sm font-semibold hover:bg-primary-500/10 transition-colors"
            >
              <FolderGit2 size={16} /> View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-accent-400 transition-colors"
            >
              <Mail size={16} /> Hire Me
            </a>
          </div>

          <div className="mt-10 flex gap-8 font-mono text-sm">
            <div>
              <div className="text-2xl font-bold text-primary-600 dark:text-accent-400">3+</div>
              <div className="text-slate-500 text-xs">Testing Projects</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary-600 dark:text-accent-400">15+</div>
              <div className="text-slate-500 text-xs">QA Tools &amp; Skills</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary-600 dark:text-accent-400">100%</div>
              <div className="text-slate-500 text-xs">Test Coverage Mindset</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative">
            {floatingIcons.map(({ Icon, className, delay }, i) => (
              <motion.div
                key={i}
                className={`absolute ${className} hidden sm:block`}
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay }}
              >
                <Icon size={30} />
              </motion.div>
            ))}
            <TestConsole />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
