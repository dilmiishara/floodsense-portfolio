import useReveal from '../useReveal.js'
import './Problem.css'

const painPoints = [
  {
    title: 'Fragmented monitoring',
    copy: 'Station readings and weather information are difficult to interpret as one basin-wide picture.',
  },
  {
    title: 'Reactive decisions',
    copy: 'A current water-level reading does not provide enough lead time for early protective action.',
  },
  {
    title: 'Delayed communication',
    copy: 'Warnings lose value when authorities and communities receive them through disconnected channels.',
  },
]

const workflow = [
  {
    number: '01',
    icon: 'sensor',
    eyebrow: 'Observe',
    title: 'Sense the river continuously',
    copy: 'Distributed nodes collect water level, rainfall, temperature and humidity data from monitoring locations.',
    output: 'Live environmental data',
  },
  {
    number: '02',
    icon: 'prediction',
    eyebrow: 'Interpret',
    title: 'Predict what happens next',
    copy: 'XGBoost forecasts water level while the LSTM model translates the forecast into a flood-risk category.',
    output: '12-hour risk outlook',
  },
  {
    number: '03',
    icon: 'alert',
    eyebrow: 'Respond',
    title: 'Deliver actionable warnings',
    copy: 'The web portal supports decision-makers while the mobile application sends alerts and safe-location guidance.',
    output: 'Web and mobile delivery',
  },
]

const layers = [
  {
    label: 'Field layer',
    title: 'ESP32 + LoRa sensing',
    copy: 'Low-power sensor nodes communicate from remote riverbank locations without depending on local Wi-Fi.',
  },
  {
    label: 'Intelligence layer',
    title: 'XGBoost + LSTM pipeline',
    copy: 'A two-stage model turns environmental observations into predicted water levels and risk classes.',
  },
  {
    label: 'Experience layer',
    title: 'React + Flutter clients',
    copy: 'Different interfaces give authorities operational visibility and residents clear, timely warnings.',
  },
]

const scope = [
  'Embedded systems',
  'LoRa communication',
  'Machine learning',
  'Cloud backend',
  'Web portal',
  'Mobile alerts',
]

function OverviewIcon({ type }) {
  if (type === 'sensor') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 17.5v3" />
        <path d="M8.5 21h7" />
        <path d="M12 13.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
        <path d="M7.7 6.7a7 7 0 0 0 0 9.9" />
        <path d="M16.3 6.7a7 7 0 0 1 0 9.9" />
        <path d="M5 4a10.5 10.5 0 0 0 0 15" />
        <path d="M19 4a10.5 10.5 0 0 1 0 15" />
      </svg>
    )
  }

  if (type === 'prediction') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 18.5V5.5" />
        <path d="M4 18.5h16" />
        <path d="m7 15 3.25-3.25 2.7 2.1L18 8.5" />
        <path d="M15.5 8.5H18V11" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 8.5h18C21 16 18 16 18 9Z" />
      <path d="M9.5 20.5h5" />
      <path d="M12 5.5v4" />
      <path d="M12 13h.01" />
    </svg>
  )
}

export default function Problem() {
  const [ref, visible] = useReveal()

  return (
    <section className="section overview" id="overview" ref={ref}>
      <div className={`section-inner overview__inner reveal ${visible ? 'is-visible' : ''}`}>
        <header className="overview__intro">
          <div className="overview__intro-main">
            <span className="eyebrow">Project overview</span>
            <h2>One connected path from river data to early warning.</h2>
          </div>

          <div className="overview__intro-copy">
            <span className="overview__intro-index">01 / 05</span>
            <p>
              FloodSense connects field sensing, predictive modelling and multi-channel communication so raw measurements become information people can act on.
            </p>
          </div>
        </header>

        <div className="overview__board">
          <article className="overview__challenge">
            <div className="overview__panel-label">
              <span>The challenge</span>
              <strong>Why it matters</strong>
            </div>

            <div className="overview__challenge-copy">
              <span className="overview__challenge-mark" aria-hidden="true">!</span>
              <h3>Flood risk develops faster than disconnected information can travel.</h3>
              <p>
                Communities need more than a snapshot of current river conditions. They need a reliable view of the basin, an estimate of what comes next and a warning delivered early enough to respond.
              </p>
            </div>

            <ul className="overview__pain-list">
              {painPoints.map((point, index) => (
                <li key={point.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{point.title}</strong>
                    <p>{point.copy}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="overview__solution">
            <div className="overview__solution-head">
              <div>
                <span className="overview__panel-label overview__panel-label--light">
                  The FloodSense response
                </span>
                <h3>Sense. Predict. Warn.</h3>
              </div>

              <p>
                A simple three-stage flow keeps the system understandable from sensor reading to community alert.
              </p>
            </div>

            <div className="overview__workflow" aria-label="FloodSense system workflow">
              {workflow.map((step) => (
                <article className="overview__workflow-step" key={step.number}>
                  <div className="overview__workflow-top">
                    <span className="overview__workflow-number">{step.number}</span>
                    <span className="overview__workflow-icon">
                      <OverviewIcon type={step.icon} />
                    </span>
                  </div>

                  <span className="overview__workflow-eyebrow">{step.eyebrow}</span>
                  <h4>{step.title}</h4>
                  <p>{step.copy}</p>
                  <span className="overview__workflow-output">{step.output}</span>
                </article>
              ))}
            </div>

            <div className="overview__outcome">
              <span className="overview__outcome-icon" aria-hidden="true">✓</span>
              <div>
                <strong>Designed outcome</strong>
                <p>
                  Earlier, station-specific decisions for authorities and clearer warnings for communities across the Kalu Ganga basin.
                </p>
              </div>
            </div>
          </article>
        </div>

        <div className="overview__layers" aria-label="FloodSense system layers">
          <div className="overview__layers-heading">
            <span>System layers</span>
            <p>Each layer has one clear responsibility.</p>
          </div>

          <div className="overview__layers-grid">
            {layers.map((layer, index) => (
              <article className="overview__layer-card" key={layer.label}>
                <div className="overview__layer-top">
                  <span>{layer.label}</span>
                  <i>{String(index + 1).padStart(2, '0')}</i>
                </div>
                <h3>{layer.title}</h3>
                <p>{layer.copy}</p>
              </article>
            ))}
          </div>
        </div>

        <footer className="overview__scope">
          <span>Project scope</span>
          <div className="overview__scope-list">
            {scope.map((item) => (
              <strong key={item}>{item}</strong>
            ))}
          </div>
        </footer>
      </div>
    </section>
  )
}
