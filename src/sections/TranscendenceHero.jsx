import { motion } from 'framer-motion'
import CardSwap, { Card } from '../components/CardSwap.jsx'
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

      {/* Heading - above cards */}
      <div 
        className="relative z-10"
        style={{ position: 'absolute', top: '25%', left: '10%', maxWidth: '800px' }}
      >
        <motion.h2
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="editorial-heading"
          style={{ 
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            lineHeight: '1.2',
            letterSpacing: '0.02em',
            background: 'linear-gradient(90deg, #6D5DF6 0%, #C026D3 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 700,
            textTransform: 'uppercase'
          }}
        >
          Take Your Businesses to Greater Heights With Our Web Development Services
        </motion.h2>
      </div>

      {/* CardSwap - positioned below heading */}
      <div 
        className="relative z-10"
        style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100%', height: '100%' }}
      >
        <CardSwap
          width={400}
          height={300}
          cardDistance={60}
          verticalDistance={70}
          delay={5000}
          pauseOnHover={false}
          skewAmount={6}
          easing="elastic"
        >
          <Card>
            <div style={{ padding: '24px', color: 'white', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Sparkles className="size-6 mb-4" style={{ color: '#64748B' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, background: 'linear-gradient(90deg, #6D5DF6 0%, #C026D3 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px', fontFamily: 'Space Grotesk, sans-serif' }}>Branding Strategy</h3>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: '#475569', fontFamily: 'Space Grotesk, sans-serif' }}>
                Cogneiss's strategic approach integrates market insights, user needs, and business goals to drive innovation and competitive advantage. Talk to our team for sustainable growth with impactful solutions.
              </p>
            </div>
          </Card>
          <Card>
            <div style={{ padding: '24px', color: 'white', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Sparkles className="size-6 mb-4" style={{ color: '#64748B' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, background: 'linear-gradient(90deg, #6D5DF6 0%, #C026D3 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px', fontFamily: 'Space Grotesk, sans-serif' }}>Mobile App Development</h3>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: '#475569', fontFamily: 'Space Grotesk, sans-serif' }}>
                Cogneiss excels in mobile app development by using cutting-edge technologies and agile methodologies to create high-performance, scalable, and user-friendly applications. We made fast, safe, and reliable apps for diverse platforms and devices.
              </p>
            </div>
          </Card>
          <Card>
            <div style={{ padding: '24px', color: 'white', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Sparkles className="size-6 mb-4" style={{ color: '#64748B' }} />
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, background: 'linear-gradient(90deg, #6D5DF6 0%, #C026D3 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px', fontFamily: 'Space Grotesk, sans-serif' }}>Web Development</h3>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: '#475569', fontFamily: 'Space Grotesk, sans-serif' }}>
                Cogneiss delivers bespoke web solutions, harnessing the latest web technologies and best practices to design and develop dynamic, responsive digital solutions. With us, you elevate brand presence, enhance user experience, and drive business outcomes.
              </p>
            </div>
          </Card>
        </CardSwap>
      </div>
    </section>
  )
}
