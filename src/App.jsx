import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyOpenSpec from './components/WhyOpenSpec'
import WhatIsOpenSpec from './components/WhatIsOpenSpec'
import Workflow from './components/Workflow'
import Advantages from './components/Advantages'
import UseCases from './components/UseCases'
import QuickStart from './components/QuickStart'
import Summary from './components/Summary'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'why', 'what', 'workflow', 'advantages','usecases', 'quickstart', 'summary']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <WhyOpenSpec />
        <WhatIsOpenSpec />
        <Workflow />
        <Advantages />
       
        <UseCases />
        <QuickStart />
        <Summary />
      </main>
      <Footer />
    </div>
  )
}

export default App
