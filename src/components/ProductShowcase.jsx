import useReveal from '../useReveal.js'
import './ProductShowcase.css'

const screens = [
  {
    title: 'Flood prediction',
    description:
      'Visualises observed river levels, forecast values and expected flood-risk progression.',
    image: '/screenshots/prediction.png',
  },
  {
    title: 'Geospatial monitoring',
    description:
      'Displays monitoring stations, predicted flood areas and station-level risk information.',
    image: '/screenshots/map-view.png',
  },
  {
    title: 'Alert management',
    description:
      'Allows officers to review active, historical and automatically predicted alerts.',
    image: '/screenshots/alerts-management.png',
  },
]

export default function ProductShowcase() {
  const [ref, visible] = useReveal()

  return (
    <section className="section product" id="product" ref={ref}>
      <div className={`section-inner reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-heading">
          <div>
            <span className="eyebrow">Platform in action</span>
            <h2 className="section-heading__title">
              A complete interface for monitoring and responding to flood risk.
            </h2>
          </div>

          <p className="section-heading__copy">
            FloodSense gives authorities a single operational view of current
            sensor readings, machine-learning forecasts, affected areas and
            community alerts.
          </p>
        </div>

        <article className="product__featured">
          <div className="product__featured-copy">
            <span>Operations dashboard</span>
            <h3>Real-time basin-wide situational awareness.</h3>
            <p>
              The main dashboard combines station readings, risk indicators,
              safe locations, forecast information and an interactive map.
            </p>
          </div>

          <div className="product__window">
            <img
              src="/screenshots/dashboard.png"
              alt="FloodSense main monitoring dashboard"
              loading="lazy"
            />
          </div>
        </article>

        <div className="product__grid">
          {screens.map((screen) => (
            <article className="product__card" key={screen.title}>
              <div className="product__card-image">
                <img
                  src={screen.image}
                  alt={`${screen.title} interface`}
                  loading="lazy"
                />
              </div>

              <div className="product__card-copy">
                <h3>{screen.title}</h3>
                <p>{screen.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}