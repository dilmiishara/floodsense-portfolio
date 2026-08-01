import useReveal from '../useReveal.js'
import './Architecture.css'

const layers = [
  {
    id: '01',
    label: 'Sense',
    title: 'Field sensor nodes',
    copy: 'ESP32-based stations collect water-level and environmental readings at the river.',
    tags: ['ESP32', 'HC-SR04', 'DHT22', 'Rain sensor'],
  },
  {
    id: '02',
    label: 'Transmit',
    title: 'Long-range network',
    copy: 'LoRa links move sensor packets from distributed stations to a central gateway.',
    tags: ['SX1278', 'LoRa', 'Gateway', 'Modbus RTU'],
  },
  {
    id: '03',
    label: 'Process',
    title: 'Cloud intelligence',
    copy: 'Backend services store the data, execute scheduled forecasts and expose secure APIs.',
    tags: ['FastAPI', 'Laravel', 'Supabase', 'Cloud Run'],
  },
  {
    id: '04',
    label: 'Respond',
    title: 'User applications',
    copy: 'Web and mobile interfaces visualise live conditions and deliver push notifications.',
    tags: ['React', 'Flutter', 'Firebase', 'Alerts'],
  },
]

export default function Architecture() {
  const [ref, visible] = useReveal()

  return (
    <section className="section architecture" id="architecture" ref={ref}>
      <div className={`section-inner reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-heading architecture__heading">
          <div>
            <span className="eyebrow">System architecture</span>
            <h2 className="section-heading__title">Built as one connected data journey.</h2>
          </div>
          <p className="section-heading__copy">
            The platform links embedded hardware, wireless communication, cloud services and user applications into a single operational workflow.
          </p>
        </div>

        <div className="architecture__flow">
          {layers.map((layer, index) => (
            <div className="architecture__row" key={layer.id}>
              <div className="architecture__index">
                <span>{layer.id}</span>
                {index < layers.length - 1 && <i aria-hidden="true" />}
              </div>
              <div className="architecture__card">
                <div className="architecture__card-title">
                  <span>{layer.label}</span>
                  <h3>{layer.title}</h3>
                </div>
                <p>{layer.copy}</p>
                <div className="architecture__tags">
                  {layer.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
