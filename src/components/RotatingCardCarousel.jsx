const CARDS = [
  { index: 0, colorCard: '142, 249, 252' },
  { index: 1, colorCard: '142, 252, 204' },
  { index: 2, colorCard: '142, 252, 157' },
  { index: 3, colorCard: '215, 252, 142' },
  { index: 4, colorCard: '252, 252, 142' },
]

export default function RotatingCardCarousel() {
  return (
    <div className="wrapper">
      <div className="inner" style={{ '--quantity': 5 }}>
        {CARDS.map((card) => (
          <div
            key={card.index}
            className="card"
            style={{ '--index': card.index, '--color-card': card.colorCard }}
          >
            <div className="img">
              <img src="/image/card-image.jpg" alt="Card image" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
