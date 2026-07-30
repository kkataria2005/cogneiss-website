import { useMainNavMobileMenu } from '../hooks/useMainNavMobileMenu.js'
import { useState, useEffect } from 'react'

export default function MainNav() {
  const { isOpen, toggle, containerRef } = useMainNavMobileMenu()
  const [isThirdSection, setIsThirdSection] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const thirdSection = document.getElementById('sec-3')
      if (thirdSection) {
        const rect = thirdSection.getBoundingClientRect()
        const isInOrPastThirdSection = rect.top <= 100
        setIsThirdSection(isInOrPastThirdSection)
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav 
      className={`nav-bar ${isThirdSection ? 'nav-bar-white' : ''}`} 
      ref={containerRef}
      style={isThirdSection ? { background: '#FFFFFF', borderBottom: '1px solid rgba(0, 0, 0, 0.1)' } : {}}
    >
      <div className="nav-logo">
        <img
          src="https://cogneiss.com/wp-content/uploads/2023/05/Cogneiss-Logo-02-1.png"
          alt="Cogneiss Logo"
          className="nav-logo-img"
        />
      </div>
      <div className="mobile-menu-toggle" onClick={toggle}>
        <span style={isThirdSection ? { background: '#0F172A' } : {}} />
        <span style={isThirdSection ? { background: '#0F172A' } : {}} />
        <span style={isThirdSection ? { background: '#0F172A' } : {}} />
      </div>
      <div className={`nav-links${isOpen ? ' active' : ''}`}>
        <a href="#home" className="nav-link active" style={isThirdSection ? { color: '#0F172A' } : {}}>Home</a>
        <a href="#portfolio" className="nav-link" style={isThirdSection ? { color: '#0F172A' } : {}}>Portfolio</a>
        <a href="#services" className="nav-link" style={isThirdSection ? { color: '#0F172A' } : {}}>Services</a>
        <a href="#blog" className="nav-link" style={isThirdSection ? { color: '#0F172A' } : {}}>Blog</a>
        <a href="#technologies" className="nav-link" style={isThirdSection ? { color: '#0F172A' } : {}}>Technologies</a>
        <a href="#about" className="nav-link" style={isThirdSection ? { color: '#0F172A' } : {}}>About</a>
        <a href="#contact" className="nav-link" style={isThirdSection ? { color: '#0F172A' } : {}}>Contact</a>
        <button className="nav-button start-project-button">Start Your Project</button>
      </div>
    </nav>
  )
}
