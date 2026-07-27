export default function DecorativeOverlays() {
  return (
    <>
      <div className="noise-overlay" />
      <div className="editorial-grid-line grid-v" style={{ left: '10%' }} />
      <div className="editorial-grid-line grid-v" style={{ left: '90%' }} />
      <div className="editorial-grid-line grid-h" style={{ top: '15%' }} />
      <div className="editorial-grid-line grid-h" style={{ top: '85%' }} />
      <div className="scan-line" id="scanner" />
      <div id="vignette" />
      <div className="branding">
        <span className="opacity-40 mr-2">[</span>
        QUANTUM_FLUX // SERIAL_003
        <span className="opacity-40 ml-2">]</span>
      </div>
      <div className="scroll-indicator">SEQUENCE_NAVIGATE</div>
    </>
  )
}
