import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Motion from './sections/Motion'
import Gallery from './sections/Gallery'
import Skills from './sections/Skills'
import Contact from './sections/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Motion />
        <Gallery />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}