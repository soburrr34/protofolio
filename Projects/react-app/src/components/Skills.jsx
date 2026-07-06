import { useEffect, useRef } from 'react';

// ✏️ Edit your skills here!
const SKILL_CATEGORIES = [
  {
    category: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React / Vue.js', level: 85 },
      { name: 'HTML & CSS', level: 95 },
      { name: 'JavaScript', level: 88 },
      { name: 'Flutter', level: 80 },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Laravel / PHP', level: 90 },
      { name: 'Python / FastAPI', level: 75 },
      { name: 'PostgreSQL / MySQL', level: 82 },
      { name: 'REST API', level: 88 },
    ],
  },
  {
    category: 'DevOps & Tools',
    icon: '🛠️',
    skills: [
      { name: 'Docker', level: 78 },
      { name: 'Git / GitHub', level: 92 },
      { name: 'Linux / Bash', level: 70 },
      { name: 'Kubernetes', level: 60 },
    ],
  },
];

function SkillBar({ name, level }) {
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.width = `${level}%`;
          }
        });
      },
      { threshold: 0.5 }
    );
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div className="skill-bar">
      <div className="skill-bar__header">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <div className="skill-bar__track">
        <div className="skill-bar__fill" ref={barRef} style={{ width: 0 }} />
      </div>
    </div>
  );
}

export default function Skills() {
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

  return (
    <section className="section skills" id="skills" ref={ref}>
      <div className="section__header reveal">
        <span className="section__tag">What I Know</span>
        <h2 className="section__title">My Skills</h2>
        <p className="section__desc">Technologies and tools I use to craft digital experiences.</p>
      </div>

      <div className="skills__grid">
        {SKILL_CATEGORIES.map(({ category, icon, skills }) => (
          <div className="skills__card reveal" key={category}>
            <div className="skills__card-header">
              <span className="skills__icon">{icon}</span>
              <h3>{category}</h3>
            </div>
            <div className="skills__bars">
              {skills.map((s) => (
                <SkillBar key={s.name} {...s} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
