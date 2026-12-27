import { ClosingCta } from './components/ClosingCta'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Packages } from './components/Packages'
import { Portfolio } from './components/Portfolio'
import { Process } from './components/Process'
import { Why } from './components/Why'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#konten">
        Loncat ke konten
      </a>
      <Header />
      <main id="konten">
        <Hero />
        <Why />
        <Packages />
        <Portfolio />
        <Process />
        <ClosingCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
