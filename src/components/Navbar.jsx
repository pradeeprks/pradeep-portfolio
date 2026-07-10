import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X, TerminalSquare } from 'lucide-react'

const links = [
  { label: 'About', href: '#about', id: 'TC-01' },
  { label: 'Skills', href: '#skills', id: 'TC-02' },
  { label: 'Projects', href: '#projects', id: 'TC-03' },
  { label: 'Experience', href: '#experience', id: 'TC-04' },
  { label: 'Services', href: '#services', id: 'TC-05' },
  { label: 'Contact', href: '#contact', id: 'TC-06' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 glass shadow-card' : 'py-5 bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-display font-semibold text-lg">
          <TerminalSquare className="text-primary-500 dark:text-accent-400" size={22} />
          <span>
            Pradeep<span className="text-primary-500 dark:text-accent-400">.qa</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7 font-medium text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-accent-400 transition-colors"
              >
                <span className="font-mono text-[10px] text-primary-400 dark:text-accent-400/70 opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all">
                  {l.id}
                </span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="p-2 rounded-full border border-slate-300/60 dark:border-slate-600/60 hover:border-primary-500 dark:hover:border-accent-400 transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href="/resume-pradeep-s.pdf"
            download
            className="hidden sm:inline-flex items-center rounded-full bg-primary-500 text-white text-sm font-medium px-4 py-2 hover:bg-primary-600 transition-colors shadow-glow"
          >
            Resume
          </a>
          <button
            className="md:hidden p-2"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden glass mt-3 mx-4 rounded-2xl"
          >
            {links.map((l) => (
              <li key={l.href} className="border-b border-slate-200/10 last:border-none">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 px-5 py-3.5 text-sm font-medium"
                >
                  <span className="font-mono text-[10px] text-primary-500 dark:text-accent-400">{l.id}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
