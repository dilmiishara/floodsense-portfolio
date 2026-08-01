import useReveal from '../useReveal.js'
import './Team.css'

const team = [
  {
    initials: 'DI',
    name: 'Dilmi Ishara',
    focus: 'Machine Learning · IoT Hardware · Mobile · Web · Integration',
    featured: true,
    summary:
      'Worked across the complete FloodSense stack, with primary ownership of the IoT prototype and Flutter mobile application, while also contributing to machine learning, web development and research.',
    contributions: [
      {
        area: 'Machine Learning',
        detail:
          'Implemented the XGBoost Regressor for Stage 1 water-level prediction and the XGBoost Classifier for Stage 2 flood-risk classification.',
      },
      {
        area: 'IoT Hardware',
        detail:
          'Designed and built the complete IoT sensor-node prototype, including both the transmitter node and the LoRa base-station receiver.',
      },
      {
        area: 'Mobile Application',
        detail:
          'Developed the complete Flutter mobile application, including Firebase push notifications and offline data caching.',
      },
      {
        area: 'Web Portal',
        detail:
          'Developed the Map View and Add Location modules for the authority-facing web portal.',
      },
      {
        area: 'Research & Documentation',
        detail:
          'Contributed to data collection and preparation of the project thesis documentation.',
      },
    ],
  },
  {
    initials: 'ML',
    name: 'Miyuranga Lochani',
    focus: 'Machine Learning · Full-Stack Web · Research',
    summary:
      'Contributed to predictive modelling, full-stack web development and the research workflow supporting the FloodSense platform.',
    contributions: [
      {
        area: 'Machine Learning',
        detail:
          'Implemented the LSTM Regressor for Stage 1 water-level prediction and the LSTM Classifier for Stage 2 flood-risk classification.',
      },
      {
        area: 'Full-Stack Web Development',
        detail:
          'Developed the Dashboard, Prediction and Settings modules, including the frontend interfaces and supporting backend API logic.',
      },
      {
        area: 'Research & Documentation',
        detail:
          'Contributed to data collection, dataset preparation and thesis documentation.',
      },
    ],
  },
  {
    initials: 'AI',
    name: 'Amandi Ishara',
    focus: 'Machine Learning · Full-Stack Web · Research',
    summary:
      'Worked on ensemble machine-learning models, core administrative web modules and the preparation of research data and documentation.',
    contributions: [
      {
        area: 'Machine Learning',
        detail:
          'Developed the Random Forest Regressor for future water-level prediction and the Random Forest Classifier for flood-risk classification.',
      },
      {
        area: 'Full-Stack Web Development',
        detail:
          'Developed User Management, secure Authentication, Reports and Alerts modules across both frontend and backend functionality.',
      },
      {
        area: 'Research & Documentation',
        detail:
          'Collected and prepared the dataset, cleaned data for model training and contributed to the project thesis documentation.',
      },
    ],
  },
]

const supervisors = [
  ['Dr. Rohan Samarasinghe', 'Internal supervisor'],
  ['Mr. P.H.S.S. Wijayarathna', 'External supervisor'],
]

export default function Team() {
  const [ref, visible] = useReveal()

  return (
    <section className="section team" id="team" ref={ref}>
      <div className={`section-inner reveal ${visible ? 'is-visible' : ''}`}>
        <div className="team__intro">
          <div>
            <span className="eyebrow">Project contributions</span>
            <h2>Clear ownership across every part of FloodSense.</h2>
            <p className="team__intro-copy">
              The project combined machine learning, IoT hardware, cloud-backed
              web development, a Flutter mobile application and research. The
              contribution breakdown below shows the specific responsibilities
              completed by each team member.
            </p>
          </div>

          <div className="team__institution">
            <span>Academic institution</span>
            <strong>Faculty of Technology</strong>
            <p>University of Colombo</p>
          </div>
        </div>

        <div className="team__grid">
          {team.map((member, index) => (
            <article
              className={`team__member ${member.featured ? 'team__member--featured' : ''}`}
              key={member.name}
            >
              <div className="team__profile">
                <div className="team__member-head">
                  <div className="team__avatar">{member.initials}</div>
                  <span className="team__member-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="team__identity">
                  <h3>{member.name}</h3>
                  <strong>{member.focus}</strong>
                  <p>{member.summary}</p>
                </div>
              </div>

              <div className="team__contributions">
                {member.contributions.map((item, itemIndex) => (
                  <div className="team__contribution" key={item.area}>
                    <span>{String(itemIndex + 1).padStart(2, '0')}</span>
                    <div>
                      <h4>{item.area}</h4>
                      <p>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="team__supervision">
          <span className="team__supervision-label">Project supervision</span>

          <div className="team__supervisors">
            {supervisors.map(([name, role]) => (
              <div key={name}>
                <strong>{name}</strong>
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
