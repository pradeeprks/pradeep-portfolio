import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Phone, Send, Loader2 } from 'lucide-react'
import emailjs from '@emailjs/browser'

// Replace these with your own EmailJS service/template/public key.
// See: https://www.emailjs.com/docs/
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const contactLinks = [
  { icon: Mail, label: 'pradeeprks27@gmail.com', href: 'mailto:pradeeprks27@gmail.com' },
  { icon: Phone, label: '+91 86809 57217', href: 'tel:+918680957217' },
  { icon: Github, label: 'github.com/pradeeprks', href: 'https://github.com/pradeeprks' },
  { icon: Linkedin, label: 'linkedin.com/in/pradeep-s', href: 'https://www.linkedin.com/in/pradeep-s-40a322244' },
]

export default function Contact({ showToast }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (evt) => {
    evt.preventDefault()
    if (!validate()) return
    setSending(true)
    try {
      if (EMAILJS_SERVICE_ID.startsWith('YOUR_')) {
        // EmailJS not configured yet — simulate success so the UI flow is demonstrable.
        await new Promise((r) => setTimeout(r, 900))
      } else {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, EMAILJS_PUBLIC_KEY)
      }
      showToast({ type: 'success', message: 'Message sent — thank you!' })
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      showToast({ type: 'error', message: 'Something went wrong. Please try again.' })
    } finally {
      setSending(false)
    }
  }

  const field = (name, label, type = 'text') => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-1.5">
        {label}
      </label>
      <input
        id={name}
        type={type}
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className={`w-full rounded-xl border bg-white/60 dark:bg-navy-900/50 px-4 py-2.5 text-sm outline-none transition-colors ${
          errors[name] ? 'border-fail' : 'border-slate-300/60 dark:border-slate-600/60 focus:border-primary-500'
        }`}
      />
      {errors[name] && <p className="text-xs text-fail mt-1">{errors[name]}</p>}
    </div>
  )

  return (
    <section id="contact" className="py-28 max-w-6xl mx-auto px-6">
      <div className="text-center mb-14">
        <span className="tc-label">TC-06 // CONTACT.FORM</span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">Let's Work Together</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-3 max-w-lg mx-auto">
          Have an opening for a QA role, or want to talk testing? My inbox is open.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-3 glass rounded-2xl p-8 shadow-card space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            {field('name', 'Name')}
            {field('email', 'Email', 'email')}
          </div>
          {field('subject', 'Subject')}
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`w-full rounded-xl border bg-white/60 dark:bg-navy-900/50 px-4 py-2.5 text-sm outline-none transition-colors resize-none ${
                errors.message ? 'border-fail' : 'border-slate-300/60 dark:border-slate-600/60 focus:border-primary-500'
              }`}
            />
            {errors.message && <p className="text-xs text-fail mt-1">{errors.message}</p>}
          </div>
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 disabled:opacity-60 text-white px-6 py-3 text-sm font-semibold shadow-glow transition-colors"
          >
            {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            {sending ? 'Sending...' : 'Send Message'}
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2 space-y-5"
        >
          <div className="glass rounded-2xl p-6 shadow-card space-y-4">
            {contactLinks.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex items-center gap-3 text-sm hover:text-primary-600 dark:hover:text-accent-400 transition-colors"
              >
                <span className="p-2 rounded-lg bg-primary-500/10 text-primary-600 dark:text-accent-400">
                  <c.icon size={16} />
                </span>
                {c.label}
              </a>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden shadow-card h-56">
            <iframe
              title="Trichy, Tamil Nadu location map"
              src="https://www.google.com/maps?q=Tiruchirappalli,Tamil%20Nadu&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
