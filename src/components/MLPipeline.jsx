import useReveal from '../useReveal.js'
import './MLPipeline.css'

const metrics = [
  { value: '0.5588m', label: 'Stage 1 RMSE', note: 'Water-level error' },
  { value: '0.9476', label: 'Stage 1 R²', note: 'Explained variance' },
  { value: '0.6663', label: 'Macro F1', note: 'Risk classification' },
]

export default function MLPipeline() {
  const [ref, visible] = useReveal()

  return (
    <section className="section model" id="model" ref={ref}>
      <div className={`section-inner reveal ${visible ? 'is-visible' : ''}`}>
        <div className="section-heading model__heading">
          <div>
            <span className="eyebrow">Prediction engine</span>
            <h2 className="section-heading__title">A two-stage model turns raw readings into a warning.</h2>
          </div>
          <p className="section-heading__copy">
            The first model predicts the future water level. The second interprets that value alongside the sequence context and classifies the expected risk.
          </p>
        </div>

        <div className="model__metrics">
          {metrics.map((metric) => (
            <article className="model__metric" key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <p>{metric.note}</p>
            </article>
          ))}
        </div>

        <div className="model__pipeline">
          <div className="model__input">
            <span className="model__input-label">Live inputs</span>
            <div className="model__input-list">
              <span>Water level</span>
              <span>Rainfall</span>
              <span>Temperature</span>
              <span>Humidity</span>
              <span>Recent sequence</span>
            </div>
          </div>

          <article className="model__stage">
            <div className="model__stage-head">
              <span>Stage 01</span>
              <i>Regression</i>
            </div>
            <div className="model__stage-graphic model__stage-graphic--trees" aria-hidden="true">
              <span /><span /><span /><span /><span /><span />
            </div>
            <h3>XGBoost Regressor</h3>
            <p>Estimates the future river level from current conditions and engineered historical features.</p>
            <div className="model__output"><span>Output</span><strong>Predicted level · metres</strong></div>
          </article>

          <div className="model__connector" aria-hidden="true"><span>forecast</span><i>→</i></div>

          <article className="model__stage model__stage--accent">
            <div className="model__stage-head">
              <span>Stage 02</span>
              <i>Classification</i>
            </div>
            <div className="model__stage-graphic model__stage-graphic--lstm" aria-hidden="true">
              <span>t−2</span><i>→</i><span>t−1</span><i>→</i><span>t</span>
            </div>
            <h3>LSTM Classifier</h3>
            <p>Uses sequence behaviour to convert the forecast into one of four operational risk states.</p>
            <div className="model__output"><span>Output</span><strong>Normal · Alert · Minor · Major</strong></div>
          </article>
        </div>

        <div className="model__decision">
          <div className="model__decision-icon" aria-hidden="true">✓</div>
          <div>
            <span>Model selection</span>
            <p>
              Tree-based classifiers were evaluated for the second stage, but the LSTM produced better generalisation across sequential station data and was selected for the final pipeline.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
