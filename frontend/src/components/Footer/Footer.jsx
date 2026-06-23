import { Link } from 'react-router-dom';
import BrandMark from '../BrandMark/BrandMark';
import './Footer.css';

const quickLinks = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Products', hash: '#products' },
  { label: 'Reviews', hash: '#reviews' },
  { label: 'Contact', hash: '#contact' },
];

const contactLines = [
  'Phone: +91 76958 83647',
  'Email: hello@flyoil.com',
  'Address: Tamil Nadu',
];

function SocialIcon({ type }) {
  const icons = {
    facebook: (
      <path d="M14 8.6V7.2c0-.7.5-1.1 1-1.1h1.7V2h-2.4C10.8 2 9 3.8 9 6.6v2H6.5V12H9v10h4.4V12h3.1l.5-3.4z" />
    ),
    instagram: (
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm5 2.2A5.8 5.8 0 1 1 6.2 12 5.81 5.81 0 0 1 12 6.2Zm0 2a3.8 3.8 0 1 0 3.8 3.8A3.8 3.8 0 0 0 12 8.2Zm5.8-3.8a1.2 1.2 0 1 1-1.2 1.2 1.2 1.2 0 0 1 1.2-1.2Z" />
    ),
    whatsapp: (
      <path d="M12 2A10 10 0 0 0 3.3 17l-1 5.2 5-1A10 10 0 1 0 12 2Zm0 2a8 8 0 0 1 6.9 12.1 8 8 0 0 1-10.5 2.7l-.5-.3-3 0.6.6-3-.3-.5A8 8 0 0 1 12 4Zm-3.2 4.1c.2 0 .4 0 .6.4l1 1.8c.1.3.1.5 0 .7l-.6.8c.3.7 1.1 1.7 2.1 2.2l.8-.6c.2-.1.4-.2.7 0l1.8 1c.3.2.3.4.3.6 0 1.1-1 2-2.1 2-2.4 0-6.3-3.8-6.3-6.3 0-1.1.9-2.1 2-2.1z" />
    ),
    youtube: (
      <path d="M21.7 7.2a3 3 0 0 0-2.1-2.1C18 4.7 12 4.7 12 4.7s-6 0-7.6.4A3 3 0 0 0 2.3 7.2 31.2 31.2 0 0 0 2 12a31.2 31.2 0 0 0 .3 4.8 3 3 0 0 0 2.1 2.1c1.6.4 7.6.4 7.6.4s6 0 7.6-.4a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 22 12a31.2 31.2 0 0 0-.3-4.8Zm-12.1 8.2V8.6l5.2 3.4-5.2 3.4Z" />
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {icons[type]}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-inner">
        <div className="footer__grid">
          <div className="footer__brandCol">
            <Link className="footer__brand" to={{ pathname: '/', hash: '#home' }}>
              <BrandMark />
              <span>
                <strong>FlyOil</strong>
                <small>Pure Natural Coconut Oil</small>
              </span>
            </Link>
            <p>
              FlyOil crafts naturally extracted coconut oil with a premium presentation and a
              customer-first approach to quality, purity, and everyday wellness.
            </p>
          </div>

          <div className="footer__col">
            <h3>Quick Links</h3>
            <div className="footer__links">
              {quickLinks.map((item) => (
                <Link key={item.label} to={{ pathname: '/', hash: item.hash }}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h3>Contact Details</h3>
            <ul className="footer__contact">
              {contactLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3>Social Icons</h3>
            <div className="footer__socials">
              <a className="social-link" href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <SocialIcon type="facebook" />
              </a>
              <a className="social-link" href="https://www.instagram.com/fly_oil?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <SocialIcon type="instagram" />
              </a>
              <a className="social-link" href="https://wa.me/917695883647" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <SocialIcon type="whatsapp" />
              </a>
              <a className="social-link" href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                <SocialIcon type="youtube" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          Copyright © 2026 FlyOil. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
