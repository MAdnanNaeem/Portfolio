import { useEffect } from 'react'
import { useTheme } from './hooks/useTheme'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import GithubActivity from './components/GithubActivity'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const [isDarkMode, setIsDarkMode] = useTheme()

  // Browsers restore scroll position across a reload by default. Combined with the
  // whileInView entrance animations used throughout the page, that made every section
  // already in view "bounce" in at once on refresh. Always start fresh at the top instead.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    // Don't fight an intentional deep link (e.g. yoursite.com/#projects) — only reset
    // when there's no hash target to honor.
    if (!window.location.hash) {
      window.scrollTo(0, 0)
    }
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <GithubActivity />
      <Services />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
