import { motion } from 'framer-motion'
import {
  ClipboardCheck, Bot, Plug, RotateCcw, CheckCircle2, Globe, FileText, Bug, Gauge,
  Award, Rocket, Brain, Puzzle,
} from 'lucide-react'

const services = [
  { icon: ClipboardCheck, title: 'Manual Testing', desc: 'Thorough exploratory and scripted test execution.' },
  { icon: Bot, title: 'Automation Testing', desc: 'Playwright & Selenium suites for repeatable coverage.' },
  { icon: Plug, title: 'API Testing', desc: 'Contract, functional and negative testing with Postman.' },
  { icon: RotateCcw, title: 'Regression Testing', desc: 'Guarding existing functionality across releases.' },
  { icon: CheckCircle2, title: 'Functional Testing', desc: 'Validating features against requirements.' },
  { icon: Globe, title: 'Web Testing', desc: 'Cross-browser and responsive UI verification.' },
  { icon: FileText, title: 'QA Documentation', desc: 'Clear test plans, cases, and traceability matrices.' },
  { icon: Bug, title: 'Bug Reporting', desc: 'Actionable, reproducible defect reports.' },
  { icon: Gauge, title: 'Performance Testing', desc: 'Baseline load checks with JMeter.' },
]

const achievements = [
  { icon: Rocket, text: 'Built multiple end-to-end testing projects' },
  { icon: Brain, text: 'Strong grasp of core software testing concepts' },
  { icon: Bot, text: 'Hands-on experience with Playwright automation' },
  { icon: Puzzle, text: 'Fast learner and dedicated problem solver' },
  { icon: Award, text: 'Completed several self-driven learning projects' },
]

export default function Services() {
  return (
    <>
      <section id="services" className="py-28 bg-slate-50/70 dark:bg-navy-800/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="tc-label">TC-05 // SERVICES.OFFERED</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">What I Do</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 shadow-card"
              >
                <s.icon className="text-primary-500 dark:text-accent-400" size={24} />
                <h3 className="font-display font-semibold mt-3">{s.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="tc-label">TC-05B // ACHIEVEMENTS</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">Achievements</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((a, i) => (
            <motion.div
              key={a.text}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex items-center gap-3 glass rounded-xl p-4"
            >
              <a.icon className="text-primary-500 dark:text-accent-400 shrink-0" size={20} />
              <span className="text-sm">{a.text}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
