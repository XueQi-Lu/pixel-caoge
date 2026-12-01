import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Loadout } from './components/Loadout'
import { Projects } from './components/Projects'
import { TopBar } from './components/TopBar'

export default function App() {
  return (
    <>
      <div className="scanlines pointer-events-none fixed inset-0 z-[60]" aria-hidden="true" />
      <div className="vignette pointer-events-none fixed inset-0 z-[59]" aria-hidden="true" />
      <TopBar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Loadout />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
