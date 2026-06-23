import { Link } from 'react-router-dom';
import logo from '../../assets/images/flyoillogo-home.png';
import './Home.css';
import HomeBackdrop from './HomeBackdrop';

const heroStats = [
  { value: '100%', label: 'Natural Extraction' },
  { value: '24h', label: 'Fast Dispatch' },
  { value: '5★', label: 'Trusted by Families' },
];

export default function Home() {
  return (
    <section id="home" className="home">
      <HomeBackdrop />
      <div className="home__inner section-inner">

        <div className="hero-brand">
          <img
            src={logo}
            alt="FlyOil Logo"
            className="hero-logo"
          />
        </div>

        <div className="home__copy">
          <p className="home__description">
            Experience the purity of traditionally extracted natural coconut oil.
            Healthy, chemical-free, and crafted for your family's wellness.
          </p>

          <div className="home__actions">
            <Link
              className="btn btn-primary"
              to="/order"
              state={{ quantity: 1 }}
            >
              Order Now
            </Link>

            <Link
              className="btn btn-secondary"
              to={{ pathname: '/', hash: '#products' }}
            >
              Explore Products
            </Link>
          </div>

          <div
            className="home__stats"
            aria-label="Brand highlights"
          >
            {heroStats.map((stat) => (
              <article
                key={stat.label}
                className="home__stat glass-card"
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}