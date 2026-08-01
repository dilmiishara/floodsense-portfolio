import useReveal from '../useReveal.js'
import './MobileShowcase.css'

const mobileScreens = [
  {
    image: '/screenshots/mobile-home.jpg',
    title: 'Live station status',
    alt: 'FloodSense mobile home screen showing current station risk levels',
  },
  {
    image: '/screenshots/mobile-flood-map.jpg',
    title: 'Predicted flood map',
    alt: 'FloodSense mobile map showing predicted flood areas',
  },
  {
    image: '/screenshots/mobile-alerts.jpg',
    title: 'Flood alerts',
    alt: 'FloodSense mobile screen showing active flood alerts',
  },
  {
    image: '/screenshots/mobile-safe-locations.jpg',
    title: 'Safe locations',
    alt: 'FloodSense mobile screen showing nearby safe locations',
  },
]

export default function MobileShowcase() {
  const [ref, visible] = useReveal()

  return (
    <section className="section mobile-showcase" id="mobile" ref={ref}>
      <div className={`section-inner reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-heading">
          <div>
            <span className="eyebrow">Mobile early warning</span>
            <h2 className="section-heading__title">
              Warnings that reach communities, not only control rooms.
            </h2>
          </div>

          <p className="section-heading__copy">
            The FloodSense mobile application gives residents current station
            conditions, predicted flood areas, active warnings and nearby safe
            locations. Firebase notifications deliver urgent alerts directly to
            registered devices.
          </p>
        </div>

        <div className="mobile-showcase__phones">
          {mobileScreens.map((screen) => (
            <figure className="mobile-showcase__item" key={screen.title}>
              <div className="phone-frame">
                <span className="phone-frame__speaker" aria-hidden="true" />
                <img src={screen.image} alt={screen.alt} loading="lazy" />
              </div>
              <figcaption>{screen.title}</figcaption>
            </figure>
          ))}
        </div>

        <article className="mobile-showcase__notification">
          <div className="mobile-showcase__notification-copy">
            <span>Firebase Cloud Messaging</span>
            <h3>Immediate warnings during changing flood conditions.</h3>
            <p>
              When the prediction pipeline identifies a dangerous risk level,
              FloodSense can deliver a push notification and keep the latest
              warning available in the mobile application.
            </p>
          </div>

          <div className="mobile-showcase__notification-image">
            <img
              src="/screenshots/mobile-notification.jpg"
              alt="FloodSense flood alert notification displayed on an Android device"
              loading="lazy"
            />
          </div>
        </article>
      </div>
    </section>
  )
}
