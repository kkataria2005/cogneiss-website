import { motion, useState } from 'react'
import DisplayCards from '../components/ui/display-cards.jsx'
import { Sparkles } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({ 
    opacity: 1, 
    y: 0, 
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  })
}

export default function TranscendenceHero() {
  const [activeCard, setActiveCard] = useState(0)

  const getCardClassName = (index) => {
    const baseClasses = "[grid-area:stack] before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0 cursor-pointer"
    
    if (index === activeCard) {
      return `${baseClasses} hover:-translate-y-10`
    }
    
    const positions = [
      { x: 8, y: 8, hover: '-translate-y-1' },
      { x: 16, y: 16, hover: 'translate-y-10' }
    ]
    
    const posIndex = index > activeCard ? index - 1 : index
    const pos = positions[posIndex] || positions[0]
    
    return `${baseClasses} translate-x-${pos.x} translate-y-${pos.y} hover:${pos.hover}`
  }

  const handleCardClick = (index) => {
    setActiveCard(index)
  }

  const cards = [
    {
      icon: <Sparkles className="size-4 text-blue-300" />,
      title: "Branding Strategy",
      description: "Cogneiss's strategic approach integrates market insights, user needs, and business goals to drive innovation and competitive advantage. Talk to our team for sustainable growth with impactful solutions.",
      date: "Learn more",
      iconClassName: "text-blue-500",
      titleClassName: "text-blue-500",
      className: getCardClassName(0),
      onClick: () => handleCardClick(0),
    },
    {
      icon: <Sparkles className="size-4 text-blue-300" />,
      title: "Mobile App Development",
      description: "Cogneiss excels in mobile app development by using cutting-edge technologies and agile methodologies to create high-performance, scalable, and user-friendly applications. We made fast, safe, and reliable apps for diverse platforms and devices.",
      date: "",
      iconClassName: "text-blue-500",
      titleClassName: "text-blue-500",
      className: getCardClassName(1),
      onClick: () => handleCardClick(1),
    },
    {
      icon: <Sparkles className="size-4 text-blue-300" />,
      title: "Web Development",
      description: "Cogneiss delivers bespoke web solutions, harnessing the latest web technologies and best practices to design and develop dynamic, responsive digital solutions. With us, you elevate brand presence, enhance user experience, and drive business outcomes.",
      date: "",
      iconClassName: "text-blue-500",
      titleClassName: "text-blue-500",
      className: getCardClassName(2),
      onClick: () => handleCardClick(2),
    },
  ]

  return (
    <section 
      className="section-container relative w-full min-h-screen overflow-hidden" 
      id="sec-3"
      style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)', background: '#FFFFFF' }}
    >
      {/* Background Video - contained within section with blur */}
      <div className="absolute inset-0 overflow-hidden" style={{ zIndex: 0 }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'blur(4px)' }}
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260518_003132_8b7edcb6-c64d-4a52-a9ca-879942e122ad.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Display Cards - positioned in specific area */}
      <div 
        className="relative z-10"
        style={{ position: 'absolute', top: '35%', left: '10%', transform: 'translateY(-50%)' }}
      >
        <DisplayCards cards={cards} />
      </div>

      {/* Heading */}
      <div 
        className="relative z-10"
        style={{ position: 'absolute', top: '15%', left: '10%', maxWidth: '600px' }}
      >
        <motion.h1
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{ 
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            lineHeight: '1.1',
            letterSpacing: '-0.02em',
            color: '#192837',
            fontWeight: 'bold'
          }}
        >
          STOP THE SCROLL START TO ENGAGE
        </motion.h1>
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          style={{ 
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            lineHeight: '1.1',
            letterSpacing: '-0.02em',
            color: '#192837',
            fontWeight: 'bold',
            marginTop: '1rem'
          }}
        >
          Take Your
          <br />
          Businesses
          <br />
          to Greater Heights With Our Web Development Services
        </motion.h2>
      </div>
    </section>
  )
}
