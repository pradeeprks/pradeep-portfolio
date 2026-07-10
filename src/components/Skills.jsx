import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const categories = {
  Testing: [
    ['Manual Testing', 95],
    ['Automation Testing', 85],
    ['Playwright', 85],
    ['Selenium', 78],
    ['API Testing (Postman)', 88],
    ['Regression Testing', 90],
    ['Test Case Design', 92],
    ['Defect Lifecycle', 88],
  ],
  Programming: [
    ['Python', 82],
    ['JavaScript', 80],
    ['TypeScript', 65],
  ],
  Frontend: [
    ['React.js', 78],
    ['HTML5 / CSS3', 88],
    ['Bootstrap', 75],
    ['Responsive Design', 85],
  ],
  'Backend / DB': [
    ['Flask', 70],
    ['Node.js', 65],
    ['MongoDB', 72],
  ],
  Tools: [
    ['Git & GitHub', 88],
    ['Jira', 80],
    ['Chrome DevTools', 85],
    ['Linux', 70],
  ],
}

const tabs = Object.keys(categories)

function Bar({ name, value, delay }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="font-medium">{name}</span>
        <span className="font-mono text-primary-500 dark:text-accent-400">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200/70 dark:bg-slate-700/50 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-400"
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState(tabs[0])

  return (
    <section id="skills" className="py-28 bg-slate-50/70 dark:bg-navy-800/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="tc-label">TC-02 // SKILL.MATRIX</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">Skills &amp; Tools</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                active === tab
                  ? 'bg-primary-500 text-white border-primary-500 shadow-glow'
                  : 'border-slate-300/60 dark:border-slate-600/60 text-slate-600 dark:text-slate-300 hover:border-primary-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid sm:grid-cols-2 gap-x-12 gap-y-6 glass rounded-2xl p-8 shadow-card"
          >
            {categories[active].map(([name, value], i) => (
              <Bar key={name} name={name} value={value} delay={i * 0.05} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
