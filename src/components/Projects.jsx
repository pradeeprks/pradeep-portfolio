import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'QA Test Management Portal',
    tag: 'Full-Stack',
    desc: 'A complete web application that lets teams manage test cases, execute test suites, generate reports, and track defects.',
    stack: ['React', 'Flask', 'MongoDB', 'JWT'],
    features: ['Dashboard', 'Authentication', 'Role Management', 'Reports & Charts', 'API Integration'],
    id: 'TC-101',
  },
  {
    title: 'Automation Testing Framework',
    tag: 'Automation',
    desc: 'A Playwright-based automation framework supporting parallel execution, reusable components, screenshots, and CI-ready reporting.',
    stack: ['Playwright', 'JavaScript', 'Node.js'],
    features: ['Cross-browser Testing', 'HTML Reports', 'Reusable Page Objects', 'Parallel Execution'],
    id: 'TC-102',
  },
  {
    title: 'API Testing Suite',
    tag: 'API',
    desc: 'A collection of API automation scripts for REST services, built and run with Postman.',
    stack: ['Postman', 'REST API', 'JSON'],
    features: ['Collection Runner', 'Environment Variables', 'Assertions', 'Automation Scripts'],
    id: 'TC-103',
  },
]

const filters = ['All', 'Full-Stack', 'Automation', 'API']

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? projects : projects.filter((p) => p.tag === filter)

  return (
    <section id="projects" className="py-28 max-w-6xl mx-auto px-6">
      <div className="text-center mb-12">
        <span className="tc-label">TC-03 // PROJECT.SUITE</span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">Featured Projects</h2>
      </div>

      <div className="flex justify-center gap-2 mb-12 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              filter === f
                ? 'bg-primary-500 text-white border-primary-500'
                : 'border-slate-300/60 dark:border-slate-600/60 hover:border-primary-500'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.article
              key={p.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -8 }}
              className="group rounded-2xl glass shadow-card p-6 flex flex-col"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-primary-500 dark:text-accent-400">{p.id}</span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-primary-500/10 text-primary-600 dark:text-accent-400">
                  {p.tag}
                </span>
              </div>
              <h3 className="font-display font-semibold text-lg mt-3 group-hover:text-primary-600 dark:group-hover:text-accent-400 transition-colors">
                {p.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed flex-1">
                {p.desc}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-200/60 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <ul className="mt-4 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                {p.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-primary-500 dark:bg-accent-400" /> {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex gap-3 pt-4 border-t border-slate-200/20">
                <a href="https://github.com/pradeeprks" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-accent-400">
                  <Github size={15} /> Code
                </a>
                <a href="https://github.com/pradeeprks" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-accent-400">
                  <ExternalLink size={15} /> Details
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
