import { useState } from 'react';
import { Icon } from './icons';
import { CONTACT_PAGE } from '@/data/content';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <section className="contact-page" id="contact-page" aria-labelledby="contact-title">
      <div className="contact-inner">
        <div className="contact-banner">
          <p className="contact-eyebrow">{CONTACT_PAGE.eyebrow}</p>
          <h1 id="contact-title">{CONTACT_PAGE.title}</h1>
          <p className="contact-subtitle">{CONTACT_PAGE.subtitle}</p>
        </div>

        <div className="contact-layout">
          <div className="contact-info-col">
            <article className="contact-info-card">
              <span className="contact-info-icon">
                <Icon name="phone" />
              </span>
              <h2>Customer Hotline</h2>
              <p className="contact-strong">
                <a href="tel:+919128012005">{CONTACT_PAGE.hotline}</a>
              </p>
              <p className="contact-hours">{CONTACT_PAGE.hours}</p>
            </article>

            <article className="contact-info-card">
              <span className="contact-info-icon">
                <Icon name="mapPin" />
              </span>
              <h2>Harbour Processing Hub</h2>
              <p>{CONTACT_PAGE.address}</p>
            </article>

            <article className="contact-info-card">
              <span className="contact-info-icon">
                <Icon name="mail" />
              </span>
              <h2>Official Email</h2>
              <p>
                <a href={`mailto:${CONTACT_PAGE.email}`}>{CONTACT_PAGE.email}</a>
              </p>
            </article>

            <a
              className="contact-whatsapp-btn"
              href={CONTACT_PAGE.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="messageSquare" />
              <span>Order Directly via WhatsApp</span>
            </a>
          </div>

          <div className="contact-form-card">
            <h2>Send Us A Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-row-2">
                <label className="contact-field">
                  <span>Your Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>

                <label className="contact-field">
                  <span>Phone Number</span>
                  <input
                    type="tel"
                    required
                    placeholder="+91..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
              </div>

              <label className="contact-field">
                <span>Subject</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Inquiry about Live Mud Crabs"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </label>

              <label className="contact-field">
                <span>Message</span>
                <textarea
                  rows={5}
                  required
                  placeholder="Write your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>

              <button type="submit" className="contact-submit-btn">
                <Icon name="send" />
                <span>Submit Ticket</span>
              </button>

              {submitted && (
                <p className="contact-success" role="status">
                  Thank you! Your support ticket has been submitted. Our harbor team will reach out shortly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
