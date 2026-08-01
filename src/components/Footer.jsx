import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__mark" aria-hidden="true"><i /><i /><i /></span>
            <span>FloodSense</span>
          </div>
          <a href="#top" className="footer__back">Back to top <span>↑</span></a>
        </div>

        <div className="footer__main">
          <h2>Technology that helps communities act earlier.</h2>
          <p>IoT sensing, machine-learning forecasts and real-time flood alerts for the Kalu Ganga basin.</p>
        </div>

        <div className="footer__bottom">
          <span>Final-year project · 2026</span>
          <span>Faculty of Technology, University of Colombo</span>
        </div>
      </div>
    </footer>
  )
}
