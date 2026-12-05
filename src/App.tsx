import ScrollBackground from './components/ScrollBackground'
import Navbar from './components/Navbar'
import Dock from './components/Dock'
import Cursor from './components/Cursor'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useScrollAnimations } from './hooks/useScrollAnimations'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Philosophy from './sections/Philosophy'
import Projects from './sections/Projects'
import Leadership from './sections/Leadership'
import Awards from './sections/Awards'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Gallery from './sections/Gallery'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  useSmoothScroll()
  useScrollAnimations()

  return (
    <>
      <ScrollBackground />
      <Cursor />
      <Navbar />
      <Dock />

      <main className="relative">
        <Hero />
        <Services />
        <Philosophy />
        <Projects />
        <Leadership />
        <Awards />
        <Skills />
        <Experience />
        <Gallery />
        <Contact />
        <Footer />
        {/* Ruang kosong 100vh: foto latar tampil penuh */}
        <div aria-hidden="true" className="h-screen" />
      </main>
    </>
  )
}
