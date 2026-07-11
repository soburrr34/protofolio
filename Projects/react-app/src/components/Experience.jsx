import { useEffect, useRef } from 'react';

// ✏️ Edit your experience & education here!
const EXPERIENCES = [
  {
    role: 'Junior Full Stack, Cyber, & DevOps',
    company: 'Tahap Pembelajaran & Pengembangan',
    period: 'Sekarang',
    location: '-',
    type: 'work',
    contributions: [
      'Sedang dalam tahap pengembangan diri sebagai Junior Full Stack, Junior Cyber Security, dan Junior DevOps.',
    ],
  },
  {
    role: 'Pekerja Pabrik',
    company: 'Pabrik Roti Aoka',
    period: '29 Agustus 2022 - 20 Desember 2023',
    location: 'Cicalengka,Bandung',
    type: 'work',
    contributions: [],
  },
  {
    role: 'Penjahit',
    company: 'Industri Garmen / Jahit',
    period: '09 Maret 2024 - 14 Juni 2024',
    location: 'Cicalengka,Bandung',
    type: 'work',
    contributions: [],
  },
  {
    role: 'Sortir Paket',
    company: 'Logistik',
    period: '05 Januari - 08 Februari 2024',
    location: 'Cicalengka,Bandung',
    type: 'work',
    contributions: [],
  },
];

const EDUCATIONS = [
  {
    school: 'Universitas Kebangsaan Republik Indonesia',
    degree: 'S1 Sistem Informasi',
    period: '2024 - Sekarang',
    location: 'Bandung',
    type: 'education',
  },
  {
    school: 'SMAN 1 Cikancung',
    degree: 'Sekolah Menengah Atas',
    period: '2019 - 2022',
    location: 'Bandung',
    type: 'education',
  },
  {
    school: 'MTsN 3 Bandung',
    degree: 'Madrasah Tsanawiyah',
    period: '2016 - 2019',
    location: 'Bandung',
    type: 'education',
  },
  {
    school: 'SDN 1 & 2 Ciluluk',
    degree: 'Sekolah Dasar',
    period: '2010 - 2016',
    location: 'Cicalengka,Bandung',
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
