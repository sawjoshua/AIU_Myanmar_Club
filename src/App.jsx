import { useEffect, useState } from 'react'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Culture from './components/Culture.jsx'
import Activities from './components/Activities.jsx'
import Join from './components/Join.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import SiteFooter from './components/SiteFooter.jsx'

// Selects the page from the URL hash and passes the chosen language into each page component.
function App() {
  const [route, setRoute] = useState(window.location.hash || '#home')
  const [language, setLanguage] = useState(
    () => window.localStorage.getItem('site-language') === 'my' ? 'my' : 'en',
  )

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#home')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const handleLanguageChange = (nextLanguage) => {
    window.localStorage.setItem('site-language', nextLanguage)
    setLanguage(nextLanguage)
  }

  const pages = {
    '#home': <Home language={language} />,
    '#about': <About language={language} />,
    '#culture': <Culture language={language} />,
    '#activities': <Activities language={language} />,
    '#join': <Join language={language} />,
    '#contact': <Join language={language} contactRoute />,
  }

  return (
    <div className="min-h-screen bg-stone-50 text-slate-950">
      <SiteHeader language={language} onLanguageChange={handleLanguageChange} />
      {pages[route] || <Home language={language} />}
      <SiteFooter language={language} />
    </div>
  )
}

export default App
