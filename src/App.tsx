import {
  Navbar,
  Hero,
  About,
  Experience,
  Projects,
  Skills,
  Education,
  Contact,
  Footer,
} from './components/Portfolio'
import './index.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
