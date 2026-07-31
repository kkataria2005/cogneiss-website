import { useState } from 'react'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log('Subscribed:', email)
    setEmail('')
  }

  return (
    <footer style={{
      backgroundColor: '#0F172A',
      color: '#FFFFFF',
      padding: '80px 40px 40px 40px',
      width: '100%'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '60px',
        marginBottom: '60px'
      }}>
        {/* Brand Section */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
          <img
            src="https://cogneiss.com/wp-content/uploads/2023/05/Cogneiss-Logo-02-1.png"
            alt="Cogneiss Logo"
            style={{
              height: '50px',
              marginBottom: '20px',
              objectFit: 'contain',
              alignSelf: 'flex-start'
            }}
          />
          <p style={{
            fontSize: '0.95rem',
            lineHeight: 1.6,
            color: '#94A3B8',
            marginBottom: '24px',
            fontFamily: 'Space Grotesk, sans-serif',
            textAlign: 'left'
          }}>
            Transforming ideas into digital experiences through innovative design and cutting-edge technology.
          </p>
          <div style={{
            display: 'flex',
            gap: '16px'
          }}>
            <a href="#" style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(109, 93, 246, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6D5DF6',
              transition: 'all 0.3s ease',
              textDecoration: 'none'
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="#" style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(109, 93, 246, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6D5DF6',
              transition: 'all 0.3s ease',
              textDecoration: 'none'
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(109, 93, 246, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6D5DF6',
              transition: 'all 0.3s ease',
              textDecoration: 'none'
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            <a href="#" style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(109, 93, 246, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6D5DF6',
              transition: 'all 0.3s ease',
              textDecoration: 'none'
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{
            fontSize: '1.1rem',
            fontWeight: 600,
            marginBottom: '24px',
            fontFamily: 'Space Grotesk, sans-serif',
            color: '#FFFFFF'
          }}>
            Quick Links
          </h4>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <li>
              <a href="#" style={{
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.3s ease'
              }}>
                Home
              </a>
            </li>
            <li>
              <a href="#" style={{
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.3s ease'
              }}>
                About Us
              </a>
            </li>
            <li>
              <a href="#" style={{
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.3s ease'
              }}>
                Services
              </a>
            </li>
            <li>
              <a href="#" style={{
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.3s ease'
              }}>
                Portfolio
              </a>
            </li>
            <li>
              <a href="#" style={{
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.3s ease'
              }}>
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 style={{
            fontSize: '1.1rem',
            fontWeight: 600,
            marginBottom: '24px',
            fontFamily: 'Space Grotesk, sans-serif',
            color: '#FFFFFF'
          }}>
            Services
          </h4>
          <ul style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <li>
              <a href="#" style={{
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.3s ease'
              }}>
                Web Development
              </a>
            </li>
            <li>
              <a href="#" style={{
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.3s ease'
              }}>
                Mobile Apps
              </a>
            </li>
            <li>
              <a href="#" style={{
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.3s ease'
              }}>
                UI/UX Design
              </a>
            </li>
            <li>
              <a href="#" style={{
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.3s ease'
              }}>
                Digital Strategy
              </a>
            </li>
            <li>
              <a href="#" style={{
                color: '#94A3B8',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                transition: 'color 0.3s ease'
              }}>
                Brand Identity
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 style={{
            fontSize: '1.1rem',
            fontWeight: 600,
            marginBottom: '24px',
            fontFamily: 'Space Grotesk, sans-serif',
            color: '#FFFFFF'
          }}>
            Stay Updated
          </h4>
          <p style={{
            fontSize: '0.9rem',
            lineHeight: 1.6,
            color: '#94A3B8',
            marginBottom: '20px',
            fontFamily: 'Space Grotesk, sans-serif'
          }}>
            Subscribe to our newsletter for the latest updates and insights.
          </p>
          <form onSubmit={handleSubmit} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                padding: '12px 16px',
                borderRadius: '8px',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#FFFFFF',
                fontSize: '0.95rem',
                fontFamily: 'Space Grotesk, sans-serif',
                outline: 'none',
                transition: 'border-color 0.3s ease'
              }}
            />
            <button
              type="submit"
              className="nav-button start-project-button"
              style={{
                fontFamily: 'Syncopate, sans-serif',
                fontSize: '9px',
                fontWeight: 700,
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                padding: '10px 24px',
                background: 'linear-gradient(135deg, #4e9eff, #7a5cff)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                textDecoration: 'none',
                display: 'inline-block',
                height: '40px'
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        paddingTop: '40px',
        borderTop: '1px solid rgba(148, 163, 184, 0.2)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <p style={{
          fontSize: '0.9rem',
          color: '#94A3B8',
          fontFamily: 'Space Grotesk, sans-serif',
          margin: 0
        }}>
          © 2024 Cogneiss. All rights reserved.
        </p>
        <div style={{
          display: 'flex',
          gap: '24px'
        }}>
          <a href="#" style={{
            color: '#94A3B8',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontFamily: 'Space Grotesk, sans-serif',
            transition: 'color 0.3s ease'
          }}>
            Privacy Policy
          </a>
          <a href="#" style={{
            color: '#94A3B8',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontFamily: 'Space Grotesk, sans-serif',
            transition: 'color 0.3s ease'
          }}>
            Terms of Service
          </a>
          <a href="#" style={{
            color: '#94A3B8',
            textDecoration: 'none',
            fontSize: '0.9rem',
            fontFamily: 'Space Grotesk, sans-serif',
            transition: 'color 0.3s ease'
          }}>
            Cookies
          </a>
        </div>
      </div>
    </footer>
  )
}
