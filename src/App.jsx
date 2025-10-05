import './App.css'
import './styles/global.css'
import HomePage from './pages/HomePage.jsx'
import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useLayoutEffect(() => {
    gsap.utils.toArray('.gsap-fade-up').forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 50 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    gsap.utils.toArray('.gsap-parallax-title').forEach((title) => {
      const section = title.closest('.gsap-section') || title
      gsap.to(title, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    })

    // Invert header colors when Coding section is in view
    ScrollTrigger.create({
      trigger: '#coding',
      start: 'top center',
      endTrigger: 'body',
      end: 'bottom bottom',
      toggleClass: { targets: '.header', className: 'invert' },
    })
  }, [])

  return <HomePage />
}

export default App
