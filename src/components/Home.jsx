import Hero from './Hero.jsx'
import About from './About.jsx'
import Skills from './Skills.jsx'
import Projects from './Projects.jsx'
import Experience from './Experience.jsx'
import Services from './Services.jsx'
import Contact from './Contact.jsx'

export default function Home({ showToast }) {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <Contact showToast={showToast} />
    </>
  )
}
