import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { personalExperiences } from './data/resume'

export default function App() {
  return (
    <div className="px-9 pb-20 sm:px-28 md:pb-0 lg:px-20">
      <Navbar />
      <Hero />
      <Experience />
      <Experience
        id="personal"
        kicker="Side projects"
        title="Side Projects"
        data={personalExperiences}
        company={null}
      />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}
