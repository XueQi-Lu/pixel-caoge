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
      <a href="#main" className="skip-link">
        跳到主内容
      </a>
      <TopBar />
      <main id="main" tabIndex={-1} className="pt-16 outline-none">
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
