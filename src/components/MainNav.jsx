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
        const isInThirdSection = rect.top <= 100 && rect.bottom >= 100
        setIsThirdSection(isInThirdSection)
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
        <div className="theme-toggle">
          <label className="switch-container">
            <input type="checkbox" />
            <div className="switch">
              <div className="toggle">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.88 12l-5.3 5.29a1 1 0 01-1.41-1.42L13.05 12 9.17 8.12a1 1 0 111.41-1.41l5.3 5.29a1 1 0 010 1.42z" />
                </svg>
              </div>
            </div>
          </label>
        </div>
      </div>
    </nav>
  )
}
