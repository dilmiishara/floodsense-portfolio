import useReveal from '../useReveal.js'
import './Stations.css'

const stations = ['Ellagawa', 'Rathnapura', 'Putupaula']

const prototypeFlow = [
  {
    number: '01',
    title: 'Measure',
    copy: 'HC-SR04 measures distance to the water surface while DHT22 and the optical rain gauge capture local environmental conditions.',
  },
  {
    number: '02',
    title: 'Process',
    copy: 'The ESP32 collects the readings, calculates relative rainfall and prepares a structured sensor packet.',
  },
  {
    number: '03',
    title: 'Transmit',
    copy: 'The SX1278 sends the packet from the transmitter to the base station over 433 MHz LoRa.',
  },
  {
    number: '04',
    title: 'Forward',
    copy: 'The base-station design provides the internet-connected uplink for sending decoded readings to the backend.',
  },
]

const hardware = [
  {
    model: 'ESP32',
    role: 'Microcontroller',
    copy: 'Coordinates sensors, packet creation, LoRa transmission and deep-sleep power control.',
  },
  {
    model: 'SX1278',
    role: 'LoRa radio · 433 MHz',
    copy: 'Provides the long-range wireless link between the field transmitter and base station.',
  },
  {
    model: 'HC-SR04',
    role: 'Water-level distance',
    copy: 'Measures clearance between a fixed mounting point and the river surface.',
  },
  {
    model: 'DHT22',
    role: 'Temperature + humidity',
    copy: 'Captures local atmospheric conditions alongside the hydrological readings.',
  },
  {
    model: 'SN-3001-GYL-N01',
    role: 'Optical rain gauge',
    copy: 'Measures rainfall accumulation through RS485 / Modbus RTU communication.',
  },
  {
    model: 'MAX485',
    role: 'RS485 interface',
    copy: 'Converts communication between the rain gauge and the ESP32 UART connection.',
  },
]

const implementationHighlights = [
  {
    value: '10 s',
    label: 'Prototype sampling cycle',
    copy: 'The transmitter wakes, reads sensors, sends one packet and returns to deep sleep.',
  },
  {
    value: '60+ h',
    label: 'Estimated battery runtime',
    copy: 'Deep-sleep operation extends runtime on a single 1500 mAh 18650 cell.',
  },
  {
    value: 'RTC',
    label: 'Persistent rain baseline',
    copy: 'Rainfall calibration is retained across deep-sleep cycles and power interruptions.',
  },
]

function StatusIcon({ type }) {
  if (type === 'api') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 5.5h8a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3Z" />
        <path d="M9 9.5h6M9 13h4" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 17.5v3M8.5 21h7" />
      <path d="M12 13.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" />
      <path d="M7.7 6.7a7 7 0 0 0 0 9.9M16.3 6.7a7 7 0 0 1 0 9.9" />
    </svg>
  )
}

export default function Stations() {
  const [ref, visible] = useReveal()

  return (
    <section className="section network" id="network" ref={ref}>
      <div className={`section-inner network__inner reveal ${visible ? 'is-visible' : ''}`}>
        <header className="section-heading network__heading">
          <div>
            <span className="eyebrow">Data acquisition &amp; IoT prototype</span>
            <h2 className="section-heading__title">
              Current station data and a prototype for higher-frequency sensing.
            </h2>
          </div>

          <p className="section-heading__copy">
            FloodSense currently presents the latest available readings from three official gauging stations. A separate LoRa-based hardware prototype demonstrates how future deployments could collect local conditions more frequently.
          </p>
        </header>

        <div className="network__status-board">
          <article className="network__status-card network__status-card--current">
            <div className="network__status-card-head">
              <span className="network__status-icon"><StatusIcon type="api" /></span>
              <span className="network__status-badge network__status-badge--live">Current application source</span>
            </div>

            <h3>Irrigation Department station data</h3>
            <p>
              The web portal and mobile application display the latest available water-level status for the three Kalu Ganga gauging stations. The source readings currently update once per day rather than continuously.
            </p>

            <div className="network__source-meta" aria-label="Current station data details">
              <div>
                <span>Source</span>
                <strong>Public API</strong>
              </div>
              <div>
                <span>Update cadence</span>
                <strong>Once daily</strong>
              </div>
              <div>
                <span>Available through</span>
                <strong>Web + mobile</strong>
              </div>
            </div>

            <div className="network__station-list" aria-label="Monitored gauging stations">
              {stations.map((station, index) => (
                <div className="network__station-row" key={station}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{station}</strong>
                  <small>Official gauging station</small>
                </div>
              ))}
            </div>
          </article>

          <article className="network__status-card network__status-card--prototype">
            <div className="network__status-card-head">
              <span className="network__status-icon"><StatusIcon type="sensor" /></span>
              <span className="network__status-badge network__status-badge--prototype">Validated prototype</span>
            </div>

            <h3>LoRa environmental sensor node</h3>
            <p>
              The IoT hardware is a proof-of-concept transmitter and receiver system. It has been tested as a prototype, but it is not installed as the live data source at Ellagawa, Rathnapura or Putupaula.
            </p>

            <div className="network__prototype-summary">
              <div>
                <span>Measures</span>
                <strong>Water distance, rainfall, temperature and humidity</strong>
              </div>
              <div>
                <span>Radio link</span>
                <strong>SX1278 LoRa at 433 MHz</strong>
              </div>
              <div>
                <span>Architecture</span>
                <strong>Field transmitter + base-station receiver</strong>
              </div>
            </div>

            <div className="network__prototype-note">
              <span aria-hidden="true">i</span>
              <p>Future work is to deploy and evaluate the prototype at official gauging locations over a full monsoon period.</p>
            </div>
          </article>
        </div>

        <article className="network__architecture-card">
          <div className="network__architecture-copy">
            <span className="network__kicker">Prototype architecture</span>
            <h3>Two-node sensing and communication design.</h3>
            <p>
              A transmitter at the monitoring location combines the sensors with an ESP32 and SX1278 radio. LoRa carries the packet to a base station, where the receiver decodes it and provides the uplink path toward the backend.
            </p>
          </div>

          <figure className="network__architecture-figure">
            <img
              src="/screenshots/iot-prototype-architecture.png"
              alt="FloodSense prototype architecture showing the transmitter node, LoRa link and base-station receiver"
              loading="lazy"
            />
            <figcaption>FloodSense transmitter and base-station prototype architecture</figcaption>
          </figure>
        </article>

        <div className="network__flow-section">
          <div className="network__subheading">
            <span className="network__kicker">Data path</span>
            <h3>How one prototype reading moves through the system.</h3>
          </div>

          <div className="network__flow-grid">
            {prototypeFlow.map((step) => (
              <article className="network__flow-step" key={step.number}>
                <span className="network__flow-number">{step.number}</span>
                <h4>{step.title}</h4>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="network__hardware-section">
          <div className="network__subheading network__subheading--hardware">
            <div>
              <span className="network__kicker">Hardware stack</span>
              <h3>Components integrated into the prototype.</h3>
            </div>
            <p>Each component has a specific sensing, processing or communication responsibility.</p>
          </div>

          <div className="network__hardware-grid">
            {hardware.map((item) => (
              <article className="network__hardware-item" key={item.model}>
                <div className="network__hardware-item-top">
                  <span>{item.model}</span>
                  <small>{item.role}</small>
                </div>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="network__implementation-grid">
          {implementationHighlights.map((item) => (
            <article className="network__implementation-card" key={item.label}>
              <strong>{item.value}</strong>
              <div>
                <h4>{item.label}</h4>
                <p>{item.copy}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="network__prototype-gallery">
          <figure className="network__gallery-featured">
            <img
              src="/screenshots/iot-rain-gauge.jpg"
              alt="Optical rain gauge used in the FloodSense prototype"
              loading="lazy"
            />
            <figcaption>
              <span>Environmental input</span>
              <strong>SN-3001-GYL-N01 optical rain gauge</strong>
            </figcaption>
          </figure>

          <div className="network__gallery-stack">
            <figure>
              <img
                src="/screenshots/iot-transmitter.png"
                alt="Internal electronics of the FloodSense prototype transmitter"
                loading="lazy"
              />
              <figcaption>Prototype transmitter electronics</figcaption>
            </figure>

            <figure>
              <img
                src="/screenshots/iot-receiver.png"
                alt="FloodSense prototype LoRa base-station receiver"
                loading="lazy"
              />
              <figcaption>LoRa base-station receiver</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
