import { useEffect, useRef, useState } from 'react';

// ✏️ Edit your testimonials here!
const TESTIMONIALS = [
  {
    quote: 'Sangat profesional dan hasil kerjanya melebihi ekspektasi. Kemampuan teknis yang kuat dipadukan dengan komunikasi yang baik membuat kolaborasi menjadi sangat menyenangkan.',
    name: 'Nama Kolega',
    role: 'Product Manager di Perusahaan X',
    avatar: '👨‍💼',
  },
  {
    quote: 'Developer yang sangat versatile. Bisa menangani proyek dari awal sampai akhir, selalu antusias belajar hal baru, dan deliverable-nya selalu tepat waktu dengan kualitas tinggi.',
    name: 'Nama Teman',
    role: 'Senior Developer di Startup Y',
    avatar: '👩‍💻',
  },
  {
    quote: 'Sangat detail dan teliti dalam menerjemahkan desain menjadi kode. Kemampuan problem-solving-nya luar biasa dan selalu bisa diandalkan dalam situasi apapun.',
    name: 'Nama Mentor',
    role: 'Tech Lead di Perusahaan Z',
    avatar: '🧑‍🏫',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    if (ref.current) {
      ref.current.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  // Auto-rotate
  useEffect(() => {
    const t = setInterval(() => setActive((prev) => (prev + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="section testimonials" id="testimonials" ref={ref}>
      <div className="section__header reveal">
        <span className="section__tag">Kata Mereka</span>
        <h2 className="section__title">Testimonials</h2>
        <p className="section__desc">Apa yang dikatakan rekan kerja dan klien tentang saya.</p>
      </div>

      <div className="testimonials__slider reveal">
        <div className="testimonial-card">
          <div className="testimonial-quote">❝</div>
          <p className="testimonial-text">{TESTIMONIALS[active].quote}</p>
          <div className="testimonial-author">
            <span className="testimonial-avatar">{TESTIMONIALS[active].avatar}</span>
            <div>
              <p className="testimonial-name">{TESTIMONIALS[active].name}</p>
              <p className="testimonial-role">{TESTIMONIALS[active].role}</p>
            </div>
          </div>
        </div>

        <div className="testimonials__dots">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`dot${i === active ? ' active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
