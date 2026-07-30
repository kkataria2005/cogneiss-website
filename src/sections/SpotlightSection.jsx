import SpotlightCard from '../components/SpotlightCard';
import GradientText from '../components/GradientText';
import LogoLoop from '../components/LogoLoop';
import RotatingText from '../components/RotatingText';

export default function SpotlightSection() {
  const industryLogos = [
    { 
      node: (
        <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: 600, color: '#0F172A', fontFamily: 'Space Grotesk, sans-serif' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
          Fintech
        </span>
      ), 
      title: "Fintech" 
    },
    { 
      node: (
        <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: 600, color: '#0F172A', fontFamily: 'Space Grotesk, sans-serif' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
          </svg>
          Healthcare
        </span>
      ), 
      title: "Healthcare" 
    },
    { 
      node: (
        <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: 600, color: '#0F172A', fontFamily: 'Space Grotesk, sans-serif' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          E-commerce
        </span>
      ), 
      title: "E-commerce" 
    },
    { 
      node: (
        <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: 600, color: '#0F172A', fontFamily: 'Space Grotesk, sans-serif' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
          </svg>
          SaaS
        </span>
      ), 
      title: "SaaS" 
    },
    { 
      node: (
        <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: 600, color: '#0F172A', fontFamily: 'Space Grotesk, sans-serif' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
          </svg>
          Education
        </span>
      ), 
      title: "Education" 
    },
    { 
      node: (
        <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: 600, color: '#0F172A', fontFamily: 'Space Grotesk, sans-serif' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3v18h18"></path>
            <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path>
          </svg>
          Retail
        </span>
      ), 
      title: "Retail" 
    },
    { 
      node: (
        <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: 600, color: '#0F172A', fontFamily: 'Space Grotesk, sans-serif' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
            <line x1="12" y1="17" x2="12" y2="21"></line>
          </svg>
          Technology
        </span>
      ), 
      title: "Technology" 
    },
    { 
      node: (
        <span style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: 600, color: '#0F172A', fontFamily: 'Space Grotesk, sans-serif' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
            <path d="M17 18h1"></path>
            <path d="M12 18h1"></path>
            <path d="M7 18h1"></path>
          </svg>
          Manufacturing
        </span>
      ), 
      title: "Manufacturing" 
    },
  ];

  return (
    <section id="sec-4" style={{
      minHeight: '100vh',
      width: '100%',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0
        }}
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_131516_eca35265-ea66-4fbd-8d52-22aae6e1a503.mp4"
          type="video/mp4"
        />
      </video>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        zIndex: 1
      }} />
      <div className="wrapper-outer" style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        zIndex: 2
      }}>
        <div className="wrapper-inner" style={{
          width: '100%',
          height: '100%',
          overflow: 'hidden'
        }}>
          <div style={{
            minHeight: '100vh',
            paddingTop: '200px',
            paddingBottom: '100px',
            paddingLeft: '20px',
            paddingRight: '20px',
            backgroundColor: 'transparent',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'center'
          }}>
            <GradientText
              colors={['#6D5DF6', '#C026D3']}
              animationSpeed={3}
              style={{
                fontSize: 'clamp(32px, 5vw, 56px)',
                fontWeight: 700,
                margin: '0 0 30px 0',
                textTransform: 'uppercase',
                fontFamily: 'Syncopate, sans-serif',
                letterSpacing: '0.05em',
                textAlign: 'center'
              }}
            >
              Process we follow
            </GradientText>
            <p style={{
              fontSize: '1rem',
              lineHeight: 1.6,
              color: '#64748B',
              fontFamily: 'Space Grotesk, sans-serif',
              textAlign: 'center',
              maxWidth: '800px',
              margin: '0 auto 60px auto',
              fontWeight: 400
            }}>
              Our proven methodology ensures successful project delivery through a structured approach that combines creativity with strategic thinking.
            </p>
            <div style={{
              display: 'flex',
              gap: '60px',
              flexWrap: 'nowrap',
              justifyContent: 'center',
              maxWidth: '1400px',
              width: '100%',
              marginTop: '60px',
              padding: '0 40px'
            }}>
              <SpotlightCard
                className="service-card"
                spotlightColor="rgba(109, 93, 246, 0.3)"
                style={{ flex: '1 1 350px', maxWidth: '450px', minHeight: '300px' }}
              >
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: '#0F172A',
                  margin: '0 0 20px 0',
                  fontFamily: 'Space Grotesk, sans-serif'
                }}>
                  Discovery
                </h3>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: '0 0 10px 0',
                  fontWeight: 400
                }}>
                  • Research & Analysis
                </h4>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: '0 0 10px 0',
                  fontWeight: 400
                }}>
                  • User Interviews
                </h4>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: '0 0 10px 0',
                  fontWeight: 400
                }}>
                  • Competitor Analysis
                </h4>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: 0,
                  fontWeight: 400
                }}>
                  • Market Research
                </h4>
              </SpotlightCard>

              <SpotlightCard
                className="service-card"
                spotlightColor="rgba(192, 38, 211, 0.3)"
                style={{ flex: '1 1 350px', maxWidth: '450px', minHeight: '300px' }}
              >
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: '#0F172A',
                  margin: '0 0 20px 0',
                  fontFamily: 'Space Grotesk, sans-serif'
                }}>
                  Strategy
                </h3>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: '0 0 10px 0',
                  fontWeight: 400
                }}>
                  • Goal Setting
                </h4>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: '0 0 10px 0',
                  fontWeight: 400
                }}>
                  • Roadmap Planning
                </h4>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: '0 0 10px 0',
                  fontWeight: 400
                }}>
                  • Resource Allocation
                </h4>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: 0,
                  fontWeight: 400
                }}>
                  • Risk Assessment
                </h4>
              </SpotlightCard>

              <SpotlightCard
                className="service-card"
                spotlightColor="rgba(16, 185, 129, 0.3)"
                style={{ flex: '1 1 350px', maxWidth: '450px', minHeight: '300px' }}
              >
                <h3 style={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: '#0F172A',
                  margin: '0 0 20px 0',
                  fontFamily: 'Space Grotesk, sans-serif'
                }}>
                  Execution
                </h3>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: '0 0 10px 0',
                  fontWeight: 400
                }}>
                  • Development
                </h4>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: '0 0 10px 0',
                  fontWeight: 400
                }}>
                  • Testing & QA
                </h4>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: '0 0 10px 0',
                  fontWeight: 400
                }}>
                  • Deployment
                </h4>
                <h4 style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  color: '#475569',
                  fontFamily: 'Space Grotesk, sans-serif',
                  margin: 0,
                  fontWeight: 400
                }}>
                  • Post-Launch Support
                </h4>
              </SpotlightCard>
            </div>
            <h2 style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 700,
              background: 'linear-gradient(90deg, #6D5DF6, #C026D3)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              margin: '80px 0 40px 0',
              textTransform: 'uppercase',
              fontFamily: 'Syncopate, sans-serif',
              letterSpacing: '0.05em',
              textAlign: 'center'
            }}>
              Industries we work with
            </h2>
            <div style={{ width: '100%', marginTop: '40px' }}>
              <LogoLoop
                logos={industryLogos}
                speed={80}
                direction="left"
                logoHeight={48}
                gap={60}
                hoverSpeed={0}
                scaleOnHover
                fadeOut
                fadeOutColor="#FFFFFF"
                ariaLabel="Industry logos"
              />
            </div>
            <div style={{ marginTop: '120px', textAlign: 'center' }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 500,
                color: '#64748B',
                fontFamily: 'Space Grotesk, sans-serif',
                marginBottom: '20px'
              }}>
                We specialize in
              </h3>
              <RotatingText
                texts={['Web Development', 'Mobile Apps', 'UI/UX Design', 'Digital Strategy']}
                mainClassName="rotating-text"
                staggerFrom={"first"}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-120%", opacity: 0 }}
                staggerDuration={0.05}
                splitLevelClassName="overflow-hidden"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={2500}
                elementLevelClassName="rotating-char"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
