import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function useScrollTimeline({ scrollWrapperRef, particleFieldRef }) {
  useEffect(() => {
    if (!scrollWrapperRef.current) return

    const lenis = new Lenis({
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenis.on('scroll', ScrollTrigger.update)

    function raf(time) {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollWrapperRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8,
        onUpdate: (self) => {
          if (particleFieldRef.current) {
            particleFieldRef.current.setMorph(self.progress * 3)
          }
        },
      },
    })
    masterTl.to({}, { duration: 1 })

    const sections = gsap.utils.toArray('.section-container', scrollWrapperRef.current)
    const sectionTriggers = []

    sections.forEach((section) => {
      const heading = section.querySelector('.editorial-heading')
      const sub = section.querySelector('.editorial-subheading')

      if (heading) {
        sectionTriggers.push(
          gsap.to(heading, {
            scrollTrigger: { trigger: section, start: 'top 80%', end: 'top 20%', scrub: 0.6 },
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            scale: 1,
            letterSpacing: '0.2em',
            duration: 2,
            ease: 'expo.out',
          })
        )
      }

      if (sub) {
        sectionTriggers.push(
          gsap.to(sub, {
            scrollTrigger: { trigger: section, start: 'top 60%', end: 'top 5%', scrub: 0.5 },
            opacity: 1,
            y: 0,
            duration: 1.8,
            ease: 'expo.out',
          })
        )
      }

      // Skip pinning for sec-1 since it has its own horizontal scroll animation
      // Skip pinning for sec-4 since it has wrapper animation
      if (section.id === 'sec-1') {
        sectionTriggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: 'top top',
            end: '+=300%',
            pin: true,
            pinSpacing: true,
          })
        )
      } else if (section.id === 'sec-4') {
        sectionTriggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: 'top top',
            end: '+=100%',
            pin: true,
            pinSpacing: true,
          })
        )
      } else {
        sectionTriggers.push(
          ScrollTrigger.create({
            trigger: section,
            start: 'top top',
            end: '+=100%',
            pin: true,
            pinSpacing: true,
          })
        )
      }
    })

    const scannerTween = gsap.to('#scanner', {
      y: window.innerHeight,
      duration: 5,
      repeat: -1,
      ease: 'linear',
    })

    const darkThemeLabels = document.querySelectorAll('.branding, .scroll-indicator')
    let darkThemeLabelsTween = null
    if (darkThemeLabels.length) {
      darkThemeLabelsTween = gsap.to(darkThemeLabels, {
        scrollTrigger: {
          trigger: '#sec-3',
          start: 'top bottom',
          end: 'top center',
          scrub: 0.5,
        },
        opacity: 0,
      })
    }

    const whiteOverlay = document.getElementById('white-reveal-overlay')
    let whiteOverlayTween = null
    if (whiteOverlay) {
      whiteOverlayTween = gsap.to(whiteOverlay, {
        scrollTrigger: {
          trigger: '#sec-3',
          start: 'top bottom',
          end: 'top top',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
        translateY: '0%',
        ease: 'power2.inOut',
      })
    }

    // Smooth transition between section 2 and 3
    const symmetrySection = document.querySelector('#sec-1')
    const transcendenceSection = document.querySelector('#sec-3')
    let sectionTransitionTween = null
    if (symmetrySection && transcendenceSection) {
      sectionTransitionTween = gsap.to(symmetrySection, {
        scrollTrigger: {
          trigger: transcendenceSection,
          start: 'top bottom',
          end: 'top center',
          scrub: 0.5,
        },
        opacity: 0,
        scale: 0.95,
        filter: 'blur(10px)',
        ease: 'power2.inOut',
      })
    }

    // Wrapper animation for transition from sec-3 to sec-4
    const spotlightSection = document.querySelector('#sec-4')
    const spotlightOuterWrapper = document.querySelector('#sec-4 .wrapper-outer')
    const spotlightInnerWrapper = document.querySelector('#sec-4 .wrapper-inner')
    let spotlightWrapperTween = null

    if (spotlightOuterWrapper && spotlightInnerWrapper) {
      gsap.set(spotlightOuterWrapper, { yPercent: 100 })
      gsap.set(spotlightInnerWrapper, { yPercent: -100 })

      spotlightWrapperTween = gsap.timeline({
        scrollTrigger: {
          trigger: '#sec-3',
          start: 'bottom top',
          end: 'bottom top+=100%',
          scrub: true,
        },
      })

      spotlightWrapperTween
        .to(spotlightOuterWrapper, { yPercent: 0, duration: 1.25, ease: 'power1.inOut' }, 0)
        .to(spotlightInnerWrapper, { yPercent: 0, duration: 1.25, ease: 'power1.inOut' }, 0)
    }

    const navButton = document.querySelector('.start-project-button')
    let navButtonTrigger = null
    if (navButton) {
      navButtonTrigger = gsap.to(navButton, {
        scrollTrigger: {
          trigger: '#sec-3',
          start: 'top 50%',
          end: 'top 20%',
          scrub: 0.5,
          onEnter: () => {
            navButton.style.background = '#050505'
            navButton.style.color = '#ffffff'
          },
          onLeave: () => {
            navButton.style.background = 'linear-gradient(135deg, var(--accent), #7a5cff)'
            navButton.style.color = '#ffffff'
          },
          onEnterBack: () => {
            navButton.style.background = '#050509'
            navButton.style.color = '#ffffff'
          },
          onLeaveBack: () => {
            navButton.style.background = 'linear-gradient(135deg, var(--accent), #7a5cff)'
            navButton.style.color = '#ffffff'
          },
        },
        ease: 'power2.inOut',
      })
    }

    let cameraOrbitTween = null
    if (particleFieldRef.current && particleFieldRef.current.camera) {
      cameraOrbitTween = gsap.to(particleFieldRef.current.camera.position, {
        scrollTrigger: {
          trigger: scrollWrapperRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
        x: 5,
        z: 12,
        y: 3,
      })
    }

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      masterTl.scrollTrigger?.kill()
      masterTl.kill()
      sectionTriggers.forEach((t) => (t.scrollTrigger ? t.scrollTrigger.kill() : t.kill()))
      scannerTween.scrollTrigger?.kill()
      scannerTween.kill()
      if (darkThemeLabelsTween) {
        darkThemeLabelsTween.scrollTrigger?.kill()
        darkThemeLabelsTween.kill()
      }
      if (whiteOverlayTween) {
        whiteOverlayTween.scrollTrigger?.kill()
        whiteOverlayTween.kill()
      }
      if (sectionTransitionTween) {
        sectionTransitionTween.scrollTrigger?.kill()
        sectionTransitionTween.kill()
      }
      if (spotlightWrapperTween) {
        spotlightWrapperTween.scrollTrigger?.kill()
        spotlightWrapperTween.kill()
      }
      if (navButtonTrigger) {
        navButtonTrigger.scrollTrigger?.kill()
        navButtonTrigger.kill()
      }
      if (cameraOrbitTween) {
        cameraOrbitTween.scrollTrigger?.kill()
        cameraOrbitTween.kill()
      }
    }
  }, [scrollWrapperRef, particleFieldRef])
}
