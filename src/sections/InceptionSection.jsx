export default function InceptionSection() {
  return (
    <section className="section-container flex items-start" id="sec-0">
      <div className="w-full">
        <h1 className="editorial-heading">Future-proof your Business with Cogneiss</h1>
        <p className="editorial-subheading ml-1 md:ml-3">
          harnessing Generative AI, Big Data, and NLP.
        </p>
        <div className="mt-6 ml-1 md:ml-3" style={{ maxWidth: 600 }}>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', lineHeight: 1.6, color: 'rgba(255, 255, 255, 0.8)', marginBottom: '1.5rem' }}>
            Cogneiss Systems provides custom digital solutions, specializing in website
            development, mobile apps, and branding strategy to bring your business idea to life.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button className="nav-button start-project-button">Schedule a call</button>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.6)', marginTop: '0.5rem' }}>
              No Obligation, 30 Min Free Call
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
