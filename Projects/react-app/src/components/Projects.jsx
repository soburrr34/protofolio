import { useEffect, useRef, useState } from 'react';

// ✏️ Edit your projects here!
const PROJECTS = [
  {
    id: 1,
    title: 'Fina Berry App',
    description: 'A feature-rich Flutter mobile app with AI chatbot ordering, cart management, and an admin dashboard with revenue charts.',
    tags: ['Flutter', 'Laravel', 'PostgreSQL', 'AI'],
    emoji: '🍓',
    color: '#e91e63',
    github: '#',
    live: '#',
  },
  {
    id: 2,
    title: 'Futsal Reservation System',
    description: 'A web-based reservation platform for futsal courts, with booking management, PDF reports, and real-time scheduling.',
    tags: ['Laravel', 'Vue.js', 'MySQL'],
    emoji: '⚽',
    color: '#00bcd4',
    github: '#',
    live: '#',
  },
  {
    id: 3,
    title: 'POS System',
    description: 'A modern Point of Sale system with inventory tracking, sales analytics, and role-based access control.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    emoji: '🏪',
    color: '#8b5cf6',
    github: '#',
    live: '#',
  },
  {
    id: 4,
    title: 'Warehouse Management',
    description: 'Enterprise-grade warehouse management system with Docker, Kubernetes orchestration, and CI/CD pipeline.',
    tags: ['Laravel', 'Docker', 'Kubernetes'],
    emoji: '📦',
    color: '#f59e0b',
    github: '#',
    live: '#',
  },
  {
    id: 5,
    title: 'E-Commerce Platform',
    description: 'A scalable e-commerce solution with product catalog, payment gateway integration, and real-time order tracking.',
    tags: ['Vue.js', 'Laravel', 'Stripe'],
    emoji: '🛒',
    color: '#10b981',
    github: '#',
    live: '#',
  },
  {
    id: 6,
    title: 'Portfolio Website',
    description: 'This very portfolio you are looking at, built with React and Vite featuring smooth animations and modern design.',
    tags: ['React', 'Vite', 'CSS'],
    emoji: '🌐',
    color: '#3b82f6',
    github: '#',
    live: '#',
  },
];

const FILTERS = ['All', 'React', 'Flutter', 'Laravel', 'Vue.js', 'Docker'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const ref = useRef(null);

  const filtered = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.tags.includes(filter));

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
    <section className="section projects" id="projects" ref={ref}>
      <div className="section__header reveal">
        <span className="section__tag">My Work</span>
        <h2 className="section__title">Projects</h2>
        <p className="section__desc">Things I've built and shipped.</p>
      </div>

      <div className="projects__filters reveal">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="projects__grid">
        {filtered.map((project) => (
          <div className="project-card reveal" key={project.id} style={{ '--card-color': project.color }}>
            <div className="project-card__top">
              <span className="project-card__emoji">{project.emoji}</span>
              <div className="project-card__links">
                <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.216.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/></svg>
                </a>
                <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live Demo">
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>
              </div>
            </div>
            <h3 className="project-card__title">{project.title}</h3>
            <p className="project-card__desc">{project.description}</p>
            <div className="project-card__tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <div className="project-card__glow" />
          </div>
        ))}
      </div>
    </section>
  );
}
