import { useEffect, useRef, useState } from 'react';

// ✏️ Edit your contact info here!
const CONTACT_INFO = [
  {
    icon: '📧',
    label: 'Email',
    value: 'soburrr34@gmail.com',
    href: 'mailto:soburrr34@gmail.com',
  },
  {
    icon: '📱',
    label: 'WhatsApp',
    value: '+62 81318656214',
    href: 'https://wa.me/6281318656214',
  },
  {
    icon: '📍',
    label: 'Location',
    value: 'Indonesia',
    href: null,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    if (ref.current) {
      ref.current.querySelectorAll('.reveal, .reveal-right').forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ✏️ Replace this with your real form submission logic (e.g. EmailJS, Formspree)
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', form);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="section contact" id="contact" ref={ref}>
      <div className="section__header reveal">
        <span className="section__tag">Get In Touch</span>
        <h2 className="section__title">Contact Me</h2>
        <p className="section__desc">Have a project in mind? Let's work together!</p>
      </div>

      <div className="contact__wrapper">
        {/* Left: info */}
        <div className="contact__info reveal">
          {CONTACT_INFO.map(({ icon, label, value, href }) => (
            <div className="contact__item" key={label}>
              <span className="contact__item-icon">{icon}</span>
              <div>
                <p className="contact__item-label">{label}</p>
                {href ? (
                  <a className="contact__item-value" href={href} target="_blank" rel="noreferrer">{value}</a>
                ) : (
                  <p className="contact__item-value">{value}</p>
                )}
              </div>
            </div>
          ))}

          <div className="contact__socials">
            <p>Find me on</p>
            <div className="social-row">
              {/* ✏️ Replace '#' with your real links */}
              <a href="https://github.com/soburrr34" target="_blank" rel="noreferrer" className="social-icon" aria-label="GitHub">GitHub</a>
              <a href="https://www.linkedin.com/in/sobur344/" target="_blank" rel="noreferrer" className="social-icon" aria-label="LinkedIn">LinkedIn</a>
              <a href="https://www.instagram.com/shoburputra344/" target="_blank" rel="noreferrer" className="social-icon" aria-label="Instagram">Instagram</a>
            </div>
          </div>
        </div>

        {/* Right: form */}
        <form className="contact__form reveal-right" onSubmit={handleSubmit}>
          {sent && (
            <div className="form-success">
              ✅ Message sent! I'll get back to you soon.
            </div>
          )}
          <div className="form-group">
            <label htmlFor="contact-name">Full Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn--primary" style={{ width: '100%', justifyContent: 'center' }}>
            Send Message
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </div>
    </section>
  );
}
