import { motion } from 'framer-motion'
import { Search, Target, Puzzle, Layers, Sparkles } from 'lucide-react'

const traits = [
  { icon: Search, title: 'Analytical Thinking', desc: 'Breaking down complex systems into testable, traceable requirements.' },
  { icon: Target, title: 'Attention to Detail', desc: 'Catching edge cases others miss, before they reach production.' },
  { icon: Puzzle, title: 'Problem Solving', desc: 'Root-causing defects, not just reporting symptoms.' },
  { icon: Layers, title: 'SDLC / STLC / Agile', desc: 'Comfortable working inside sprint cycles and release pipelines.' },
]

export default function About() {
  return (
    <section id="about" className="py-28 max-w-6xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid lg:grid-cols-5 gap-14"
      >
        <div className="lg:col-span-2">
          <span className="tc-label">TC-01 // ABOUT.ME</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">
            Quality isn't a phase.<br /> It's a mindset.
          </h2>
          <p className="mt-5 text-slate-600 dark:text-slate-300 leading-relaxed">
            I test web applications end-to-end — from writing precise test cases to executing
            manual and automated suites across the SDLC and STLC. I work comfortably with
            Agile teams, dig into API and database layers, verify behaviour across browsers,
            and keep an eye on performance basics.
          </p>
          <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
            I'm a continuous learner, currently exploring how AI-powered tools are reshaping
            testing — from smarter test generation to self-healing automation.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm font-mono text-primary-600 dark:text-accent-400">
            <Sparkles size={16} />
            <span>status: always-learning === true</span>
          </div>
        </div>

        <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
          {traits.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 shadow-card hover:-translate-y-1 transition-transform"
            >
              <t.icon className="text-primary-500 dark:text-accent-400" size={26} />
              <h3 className="font-display font-semibold mt-4">{t.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                {t.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
