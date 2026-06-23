import aboutImage from '../../assets/images/aboutpage-right.png';
import Reveal from '../Reveal/Reveal';
import './About.css';

const highlights = [
  'Chemical-free production',
  'Traditional extraction methods',
  'Quality assurance',
  'Customer-focused brand',
  'Single Ingredient',
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M9.2 16.4 4.9 12.1l-1.9 1.9 6.2 6.2 12-12-1.9-1.9z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section-inner">
        <Reveal direction="up">
          <div className="section-header">
            <span className="section-kicker">About FlyOil</span>
            <h2 className="section-title">A clean, trustworthy coconut oil brand with a premium edge.</h2>
            <p className="section-lead">
              FlyOil brings together traditional extraction discipline and modern quality
              standards to create a natural oil experience families can feel good about every day.
            </p>
          </div>
        </Reveal>

        <div className="about__layout">
          <Reveal direction="left" className="about__content">
            <div className="about__card panel">
              <h3>About Us</h3>
              <p>
                FlyOil is a premium natural oil manufacturer focused on delivering coconut oil that
                is pure, chemical-free, and made with care. Our process respects traditional
                extraction methods while keeping strict quality checks at every stage.
              </p>
              <p>
                From sourcing to packaging, our team keeps customer wellness at the center of every
                decision. The result is a clean, dependable oil that blends heritage, safety, and a
                modern premium presentation.
              </p>

              <div className="about__points">
                {highlights.map((item) => (
                  <div className="about__point" key={item}>
                    <span className="about__tick">
                      <CheckIcon />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" className="about__visual">
            <div className="about__imageWrap">
              <img className="about__image" src={aboutImage} alt="Natural oil production" />
              <div className="about__badge glass-card">
                <strong>Quality assured</strong>
                <span>Traditional extraction, modern hygiene standards</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
