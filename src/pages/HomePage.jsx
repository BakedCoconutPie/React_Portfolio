import React from 'react'
import Header from '../features/Header/Header.jsx'
import Hero from '../features/Hero/Hero.jsx'
import AboutSection from '../features/AboutSection/About.jsx'
import Coding from '../features/Coding/Coding.jsx'
import ContactForm from '../features/ContactForm/Contact.jsx'
import Footer from '../features/Footer/Footer.jsx'

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <Coding />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}

export default HomePage


