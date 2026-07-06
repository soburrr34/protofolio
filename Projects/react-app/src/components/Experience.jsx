import { useEffect, useRef } from 'react';

// ✏️ Edit your experience & education here!
const EXPERIENCES = [
  {
    role: 'Full Stack Developer',
    company: 'Company Name',
    period: 'Jan 2024 - Present',
    location: 'Indonesia · Full-time',
    type: 'work',
    contributions: [
      'Developed and maintained scalable web applications using Laravel and Vue.js.',
      'Collaborated with cross-functional teams to deliver product features on time.',
      'Implemented RESTful APIs and integrated third-party services.',
    ],
  },
  {
    role: 'Flutter Developer Intern',
    company: 'Startup Name',
    period: 'Jun 2023 - Dec 2023',
    location: 'Indonesia · Internship',
    type: 'work',
    contributions: [
      'Built and shipped mobile features for the company\'s Flutter application.',
      'Improved app performance and fixed critical UI/UX bugs.',
    ],
  },
];

const EDUCATIONS = [
  {
    school: 'Universitas / Politeknik Anda',
    degree: 'S1, Informatika / Ilmu Komputer',
    period: '2021 - 2025',
    location: 'Indonesia',
    type: 'education',
  },
  {
    school: 'SMA / SMK Anda',
    degree: 'IPA / RPL',
    period: '2018 - 2021',
    location: 'Indonesia',
    type: 'education',
  },
];

function TimelineItem({ item, isLast }) {
  return (
    <div className={`timeline-item${isLast ? ' last' : ''}`}>
      <div className="timeline-dot" />
      <div className="timeline-content">
        <div className="timeline-header">
          <div>
            <h3 className="timeline-role">{item.role || item.degree}</h3>
            <p className="timeline-company">
              {item.company || item.school}
              <span className="timeline-period"> · {item.period}</span>
            </p>
            <p className="timeline-location">{item.location}</p>
          </div>
          <span className={`timeline-badge ${item.type}`}>
            {item.type === 'work' ? '💼' : '🎓'}
          </span>
        </div>
        {item.contributions && (
          <ul className="timeline-list">
            {item.contributions.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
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
    <section className="section experience" id="experience" ref={ref}>
      <div className="experience__wrapper">
        {/* Work Experience */}
        <div className="experience__col reveal">
          <div className="section__tag">Karir</div>
          <h2 className="experience__col-title">Pengalaman Kerja</h2>
          <div className="timeline">
            {EXPERIENCES.map((item, i) => (
              <TimelineItem key={i} item={item} isLast={i === EXPERIENCES.length - 1} />
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="experience__col reveal">
          <div className="section__tag">Pendidikan</div>
          <h2 className="experience__col-title">Riwayat Pendidikan</h2>
          <div className="timeline">
            {EDUCATIONS.map((item, i) => (
              <TimelineItem key={i} item={item} isLast={i === EDUCATIONS.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
