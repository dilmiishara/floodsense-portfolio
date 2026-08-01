import './Hero.css'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero__noise" aria-hidden="true" />
      <div className="hero__orb hero__orb--one" aria-hidden="true" />
      <div className="hero__orb hero__orb--two" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            IoT + Machine Learning · Project showcase
          </div>

          <h1 className="hero__title">
            Predicting floods
            <span>before they become disasters.</span>
          </h1>

          <p className="hero__lead">
            FloodSense is an end-to-end early-warning platform that transforms
            live river and weather data into flood-risk forecasts for communities
            across Sri Lanka&apos;s Kalu Ganga basin.
          </p>

          <div className="hero__actions">
            <a className="hero__button hero__button--primary" href="#overview">
              Explore the project
              <span aria-hidden="true">↓</span>
            </a>

            <a className="hero__button hero__button--secondary" href="#architecture">
              View architecture
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero__meta">
            <div>
              <span className="hero__meta-value">03</span>
              <span className="hero__meta-label">River stations</span>
            </div>

            <div>
              <span className="hero__meta-value">0.9476</span>
              <span className="hero__meta-label">Regression R²</span>
            </div>

            <div>
              <span className="hero__meta-value">02</span>
              <span className="hero__meta-label">User platforms</span>
            </div>
          </div>
        </div>

        <div
          className="hero__visual"
          aria-label="FloodSense web dashboard and mobile application previews"
        >
          <div className="hero-product">
            <div className="hero-browser">
              <div className="hero-browser__topbar">
                <div className="hero-browser__dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>

                <span className="hero-browser__address">
                  floodsense.app/dashboard
                </span>

                <span className="hero-browser__status">
                  <i /> Live
                </span>
              </div>

              <div className="hero-browser__screen">
                <img
                  src="/screenshots/dashboard.png"
                  alt="FloodSense web dashboard showing live monitoring stations and flood-risk information"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </div>

            <div className="hero-phone" aria-label="FloodSense mobile application preview">
              <div className="hero-phone__speaker" aria-hidden="true" />
              <div className="hero-phone__screen">
                <img
                  src="/screenshots/mobile-home.jpg"
                  alt="FloodSense mobile application home screen showing station risk levels"
                  loading="eager"
                />
              </div>
              <div className="hero-phone__home" aria-hidden="true" />
            </div>

            <div className="hero-product__label hero-product__label--web">
              <span>01</span>
              <div>
                <strong>Authority web portal</strong>
                <small>Monitoring and decision support</small>
              </div>
            </div>

            <div className="hero-product__label hero-product__label--mobile">
              <span>02</span>
              <div>
                <strong>Community mobile app</strong>
                <small>Alerts and safe locations</small>
              </div>
            </div>
          </div>

          <div className="hero__floating hero__floating--alert">
            <span className="hero__floating-icon">!</span>
            <div>
              <strong>Early warning delivered</strong>
              <span>Web portal + mobile notification</span>
            </div>
          </div>

          <div className="hero__floating hero__floating--signal">
            <span className="hero__signal-bars">
              <i />
              <i />
              <i />
            </span>
            <div>
              <strong>LoRa sensor network</strong>
              <span>3 of 3 stations connected</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__footer">
        <span>Faculty of Technology · University of Colombo</span>
        <span className="hero__scroll">
          <i /> Scroll to explore
        </span>
      </div>
    </header>
  )
}
