import RotatingCardCarousel from '../components/RotatingCardCarousel.jsx'

export default function SymmetrySection() {
  return (
    <section className="section-container flex items-center justify-center" id="sec-1">
      <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-0 px-6 sm:px-10 lg:px-20">
        <div className="text-center lg:text-left">
          <h2
            className="editorial-heading"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 700,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
            }}
          >
            Our Recent Work
          </h2>
          <button className="nav-button start-project-button" style={{ marginTop: '2rem' }}>
            Arrange a free strategy session
          </button>
        </div>
        <RotatingCardCarousel />
      </div>
    </section>
  )
}
