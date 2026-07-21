import { useEffect, useRef } from 'react';
import profileImg from '../assets/profil sobur.jpeg';

// ✏️ Edit your info here!
const ABOUT = {
  greeting: "Nice to meet you!",
  title: "About Me",
  paragraphs: [
    "I'm a passionate developer who loves building elegant, performant applications. I specialize in both front-end and back-end development, creating seamless user experiences.",
    "When I'm not coding, I'm exploring new technologies, contributing to open-source projects, or sharing my knowledge with the dev community.",
  ],
  stats: [
    { value: '9+', label: 'Projects Done' },
    { value: '1+', label: 'Years Experience' },
    { value: '3', label: 'Bidang Keahlian' },
  ],
};

export default function About() {
  const ref = useRef(null);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    );
    if (ref.current) {
      ref.current.querySelectorAll('.reveal, .reveal-right').forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="section__inner">
        <div className="about__image reveal">
          <div className="about__card-img" style={{ padding: 0, overflow: 'hidden' }}>
            <img src={profileImg} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 1 }} />
            <div className="about__glow" />
          </div>
        </div>

        <div className="about__content reveal-right">
          <span className="section__tag">{ABOUT.greeting}</span>
          <h2 className="section__title">{ABOUT.title}</h2>
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i} className="about__text">{p}</p>
          ))}

          <div className="about__stats">
            {ABOUT.stats.map(({ value, label }) => (
              <div key={label} className="stat-card">
                <span className="stat-card__value">{value}</span>
                <span className="stat-card__label">{label}</span>
              </div>
            ))}
          </div>

          {/* ✏️ Change href to your real CV/resume link */}
          <a href="#" className="btn btn--primary" download>
            Download CV
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
