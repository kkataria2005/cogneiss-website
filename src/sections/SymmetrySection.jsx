import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export default function SymmetrySection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const items = [
    { id: 1, color: "#3b82f6", label: "Project One", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800" },
    { id: 2, color: "#8b5cf6", label: "Project Two", image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800" },
    { id: 3, color: "#ec4899", label: "Project Three", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800" },
    { id: 4, color: "#f59e0b", label: "Project Four", image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800" },
    { id: 5, color: "#10b981", label: "Project Five", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800" },
  ]

  const ITEM_WIDTH = 400
  const GAP = 30
  const totalDistance = (items.length - 1) * (ITEM_WIDTH + GAP)
  const x = useTransform(scrollYProgress, [0, 1], [0, -totalDistance])

  return (
    <section id="sec-1">
      <div id="symmetry-scroll">
        <div ref={containerRef} className="scroll-container">
          <div className="sticky-wrapper">
            <motion.div className="gallery" style={{ x }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  className="gallery-item"
                  style={{
                    "--item-color": item.color,
                    "--item-image": `url(${item.image})`,
                  }}
                >
                  <div className="item-content">
                    <span className="item-number">0{item.id}</span>
                    <h2>{item.label}</h2>
                  </div>
                </div>
              ))}
            </motion.div>
            <motion.div className="gallery-heading" style={{ x }}>
              <h1>Our Recent<br />Work</h1>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        body {
          overflow-x: hidden;
        }

        #symmetry-scroll {
          height: auto;
          overflow: visible;
          position: relative;
          z-index: 1;
        }

        .scroll-container {
          height: 300vh;
          position: relative;
          z-index: 2;
        }

        .sticky-wrapper {
          position: sticky;
          top: 0;
          height: 100vh;
          width: 400px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          overflow: visible;
        }

        .gallery {
          display: flex;
          gap: 30px;
          will-change: transform;
        }

        .gallery-heading {
          position: absolute;
          left: -450px;
          top: 35%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
        }

        .gallery-heading h1 {
          font-size: clamp(24px, 4vw, 42px);
          font-weight: 400;
          color: rgba(255, 255, 255, 0.9);
          margin: 0;
          text-transform: uppercase;
          font-family: 'Syncopate', sans-serif;
          letter-spacing: 0em;
          text-align: center;
          white-space: normal;
          line-height: 1.4;
        }

        .gallery-item {
          flex-shrink: 0;
          width: 400px;
          height: 500px;
          border-radius: 12px;
          position: relative;
          overflow: hidden;
          background-image: var(--item-image);
          background-size: cover;
          background-position: center;
        }

        .gallery-item::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            transparent 60%,
            var(--item-color)
          );
          mix-blend-mode: multiply;
        }

        .item-content {
          position: absolute;
          bottom: 30px;
          left: 30px;
          z-index: 1;
        }

        .item-number {
          font-size: 14px;
          color: var(--item-color);
          font-family: "Space Grotesk", monospace;
          display: block;
          margin-bottom: 8px;
        }

        .gallery-item h2 {
          font-size: 28px;
          font-weight: 600;
          color: #ffffff;
          margin: 0;
          font-family: 'Space Grotesk', sans-serif;
        }

        @media (max-width: 600px) {
          .sticky-wrapper {
            width: 280px;
          }

          .gallery {
            gap: 15px;
          }

          .gallery-heading {
            left: -300px;
            top: 35%;
          }

          .gallery-heading h1 {
            font-size: 24px;
            letter-spacing: 0.05em;
          }

          .gallery-item {
            width: 280px;
            height: 350px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery {
            transform: none !important;
          }
          .scroll-container {
            height: auto;
          }
          .sticky-wrapper {
            position: relative;
            height: auto;
            width: 100%;
            overflow-x: auto;
            padding: 50px 0;
          }
        }
      `}</style>
    </section>
  )
}
