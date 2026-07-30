export default function InceptionSection() {
  return (
    <section className="section-container flex items-center justify-center" id="sec-0">
      <div className="w-full text-center">
        <h1 className="editorial-heading">Future-proof your Business with Cogneiss</h1>
        <p className="editorial-subheading">
          harnessing Generative AI, Big Data, and NLP.
        </p>
        <div className="mt-6" style={{ maxWidth: 600, margin: '24px auto 0' }}>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', lineHeight: 1.6, color: 'rgba(255, 255, 255, 0.8)', marginBottom: '1.5rem' }}>
            Cogneiss Systems provides custom digital solutions, specializing in website
            development, mobile apps, and branding strategy to bring your business idea to life.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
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
