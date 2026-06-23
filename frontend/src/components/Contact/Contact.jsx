import { useEffect, useState } from 'react';
import Reveal from '../Reveal/Reveal';
import './Contact.css';

const contactItems = [
  {
    label: 'Phone Number',
    value: '+91 98765 43210',
    icon: PhoneIcon,
  },
  {
    label: 'Email Address',
    value: 'hello@flyoil.com',
    icon: MailIcon,
  },
  {
    label: 'Business Address',
    value: 'Tamil Nadu',
    icon: PinIcon,
  },
  {
    label: 'Working Hours',
    value: 'Mon - Sat | 9:00 AM - 7:00 PM',
    icon: ClockIcon,
  },
];

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M6.6 2.9 9 5.3c.7.7.8 1.8.2 2.6l-1.1 1.5c-.4.6-.4 1.3 0 1.9 1 1.6 2.6 3.2 4.2 4.2.6.4 1.3.4 1.9 0l1.5-1.1c.8-.6 1.9-.5 2.6.2l2.4 2.4c.8.8.8 2-.1 2.8-1.2 1.2-2.9 1.8-4.5 1.6-3.5-.4-7.2-2.4-10.3-5.5S1.1 9.1.7 5.6c-.2-1.6.4-3.3 1.6-4.5.8-.8 2-.8 2.8-.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 3.2V17h16V8.2l-8 5.3-8-5.3Zm14.3-1.2H5.7L12 11l6.3-4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm1 5v5.1l4 2.4-1 1.7-5-3V7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!status) {
      return undefined;
    }

    const timer = window.setTimeout(() => setStatus(''), 4200);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.message.trim()) {
      nextErrors.message = 'Please add a short message.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStatus('Thanks! Your message has been sent. We will reply shortly.');
      setForm({ name: '', email: '', message: '' });
      setErrors({});
    }, 1200);
  };

  return (
    <section id="contact" className="section contact">
      <div className="section-inner contact__inner">
        <Reveal direction="up">
          <div className="section-header">
            <span className="section-kicker">Contact</span>
            <h2 className="section-title">Reach out for orders, questions, or wholesale inquiries.</h2>
            <p className="section-lead">
              We keep communication simple and responsive. Tell us what you need and our team will
              guide you through product availability, delivery, or any custom requirement.
            </p>
          </div>
        </Reveal>

        <div className="contact__layout">
          <Reveal direction="left" className="contact__infoPanel">
            <div className="contact__infoGrid">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <article key={item.label} className="contact__infoCard panel">
                    <span className="contact__icon">
                      <Icon />
                    </span>
                    <div>
                      <span className="contact__label">{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>

          <Reveal direction="right" className="contact__formWrap">
            <form className="contact__form panel" onSubmit={handleSubmit} noValidate>
              <h3>Send a message</h3>
              <p>
                We&apos;re happy to help with product details, order support, or business
                partnerships.
              </p>

              <div className="contact__fields">
                <label className="contact__field">
                  <span>Name</span>
                  <input
                    className="input"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name ? <small>{errors.name}</small> : null}
                </label>

                <label className="contact__field">
                  <span>Email</span>
                  <input
                    className="input"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email ? <small>{errors.email}</small> : null}
                </label>

                <label className="contact__field contact__field--full">
                  <span>Message</span>
                  <textarea
                    className="textarea"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help"
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message ? <small>{errors.message}</small> : null}
                </label>
              </div>

              <div className="contact__actions">
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="button-spinner" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    'Submit Message'
                  )}
                </button>
              </div>
              {status ? (
                <div className="contact__status" role="status" aria-live="polite">
                  {status}
                </div>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
