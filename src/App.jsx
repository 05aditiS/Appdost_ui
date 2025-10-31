import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Achievements from './components/Achivements'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Processes from './components/Processes'
import Osproject from './components/OSproject'
const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Achievements />
      <About />
      <Contact />
      <Services />
      <Processes />
      <Osproject/>
      {/* <CTA /> */}
      <Footer/>
      
    </div>
  )
}

export default App



