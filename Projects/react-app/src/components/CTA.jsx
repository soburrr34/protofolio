// ✏️ Edit your email here!
const EMAIL = 'youremail@gmail.com';

export default function CTA() {
  return (
    <section className="cta-section" id="cta">
      <div className="cta-glow" />
      <div className="cta__content">
        <p className="cta__pre">Punya ide proyek?</p>
        <h2 className="cta__title">Mari berkarya bersama saya.</h2>
        <a
          href={`mailto:${EMAIL}?subject=Let's Work Together`}
          className="btn btn--primary cta__btn"
          id="cta-contact-btn"
        >
          Hubungi Saya
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12.9 19.72 19.72 0 0 1 1.92 4.27 2 2 0 0 1 3.89 2h3a2 2 0 0 1 2 1.72c.127.96.36 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>
      </div>
    </section>
  );
}
