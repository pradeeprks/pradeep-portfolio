import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, MapPin } from 'lucide-react'

const responsibilities = [
  'Web Application Testing',
  'API Testing',
  'Automation Framework Development',
  'Bug Reporting & Test Documentation',
  'Agile Practices',
]

export default function Experience() {
  return (
    <section id="experience" className="py-28 max-w-6xl mx-auto px-6">
      <div className="text-center mb-14">
        <span className="tc-label">TC-04 // EXPERIENCE.LOG</span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">Experience &amp; Education</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 shadow-card"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
              <Briefcase size={20} />
            </div>
            <h3 className="font-display font-semibold text-lg">Software Testing Enthusiast</h3>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            Personal projects focused on Manual and Automation Testing — building hands-on
            experience across the QA lifecycle.
          </p>
          <ul className="space-y-2.5">
            {responsibilities.map((r) => (
              <li key={r} className="flex items-center gap-2 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 dark:bg-accent-400" />
                {r}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 shadow-card"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
              <GraduationCap size={20} />
            </div>
            <h3 className="font-display font-semibold text-lg">Bachelor of Engineering</h3>
          </div>
          <p className="text-sm font-medium">Computer Science and Engineering</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Jayaram College of Engineering and Technology
          </p>
          <div className="flex items-center gap-4 mt-4 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span>2023 – 2027</span>
            <span className="flex items-center gap-1">
              <MapPin size={13} /> Trichy, Tamil Nadu
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
