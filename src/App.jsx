import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useTheme } from './hooks/useTheme.js'
import Loader from './components/Loader.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import NotFound from './components/NotFound.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import Toast from './components/Toast.jsx'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)

  const showToast = (t) => {
    setToast(t)
    setTimeout(() => setToast(null), 3500)
  }

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <ScrollProgress />
      <CustomCursor />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Routes>
          <Route path="/" element={<Home showToast={showToast} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
      <Toast toast={toast} />
    </>
  )
}
