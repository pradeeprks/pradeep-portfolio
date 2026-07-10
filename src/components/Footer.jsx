import { Github, Linkedin, TerminalSquare } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/10 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-2 font-display font-semibold">
          <TerminalSquare className="text-primary-500 dark:text-accent-400" size={18} />
          Pradeep S
          <span className="text-slate-400 font-normal text-sm ml-2">Software Testing Engineer</span>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/pradeeprks" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-primary-600 dark:hover:text-accent-400">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/pradeep-s-40a322244" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-primary-600 dark:hover:text-accent-400">
            <Linkedin size={18} />
          </a>
        </div>

        <p className="text-xs text-slate-500 font-mono">© {new Date().getFullYear()} Pradeep S. All tests passed.</p>
      </div>
    </footer>
  )
}
