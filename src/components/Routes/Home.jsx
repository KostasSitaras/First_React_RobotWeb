import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, Check, Code2, Copy, Mail, MessageSquare } from 'lucide-react';
import Hero from '../Hero';
import useHomeMotion from '../../useHomeMotion';
import '../../story-motion.css';
import './landing.css';
import './project-carousel.css';

const projects = [
  {
    number: '03',
    title: 'Bill to Form',
    category: 'Ascension Group / Document workflow',
    status: 'Interactive demo',
    description: 'From an electricity bill to a reviewable form. Inspect the document, check the evidence and edit the details before confirming. The public demo runs on synthetic examples, without live AI calls.',
    stack: 'React / TypeScript / FastAPI / Pydantic / SQLite',
    repository: 'https://github.com/KostasSitaras/bill-to-form',
    demo: 'https://kostassitaras.github.io/bill-to-form/',
    featured: true,
  },
  {
    number: '01',
    title: 'KCODE. Portfolio',
    category: 'Personal website',
    status: 'Live',
    description: 'My portfolio doubles as a place to explore how accessible navigation, expressive typography and thoughtful interactions can work together.',
    stack: 'React / Vite / JavaScript',
    repository: 'https://github.com/KostasSitaras/First_React_RobotWeb',
  },
  {
    number: '02',
    title: 'Property Management',
    category: 'Full-stack application',
    status: 'In development',
    description: 'A workspace for short-term rental operators to manage listings, reservations, guests and availability in one place.',
    stack: 'React / Node.js / MySQL',
  },
];

function ProjectVisual({ number }) {
  if (number === '03') return (
    <div className="landing-preview landing-preview-bill" data-reveal="up">
      <img src={`${import.meta.env.BASE_URL}images/projects/bill-to-form.jpg`} alt="Bill to Form demo showing document upload, a synthetic electricity bill and editable supply details" width="1440" height="1000" loading="lazy" />
    </div>
  );
  if (number === '01') {
    return (
      <div className="landing-preview landing-preview-portfolio" data-reveal="up" aria-hidden="true">
        <span className="landing-preview-wordmark">K<span>.</span></span>
        <span className="landing-preview-caption">KCODE. / PORTFOLIO</span>
      </div>
    );
  }

  return (
    <div className="landing-preview landing-preview-property" data-reveal="up" aria-hidden="true">
      <div className="landing-calendar">
        <div className="landing-calendar-title"><span>Reservations</span><span>01 / 07</span></div>
        <div className="landing-calendar-grid">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => <span key={index}>{day}</span>)}
          {Array.from({ length: 21 }, (_, index) => <span key={index}>{index + 1}</span>)}
          <i /><i /><i />
        </div>
      </div>
      <span className="landing-preview-caption">PROPERTY MANAGEMENT / CONCEPT</span>
    </div>
  );
}

export default function Home() {
  const motionRoot = useHomeMotion();
  const projectTrack = useRef(null);
  const [activeProject, setActiveProject] = useState(0);
  const updateProjectPosition = () => {
    const track = projectTrack.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    if (track.scrollLeft >= max - 2 && max > 0) {
      setActiveProject(projects.length - 1);
      return;
    }
    const distances = Array.from(track.children, card => Math.abs(Math.min(card.offsetLeft, max) - track.scrollLeft));
    setActiveProject(distances.indexOf(Math.min(...distances)));
  };
  useEffect(() => {
    const observer = new ResizeObserver(updateProjectPosition);
    observer.observe(projectTrack.current);
    return () => observer.disconnect();
  }, []);
  const goToProject = (index) => {
    const track = projectTrack.current;
    const step = track.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    const left = index <= 0 ? 0 : index >= projects.length - 1 ? track.scrollWidth : track.scrollLeft + (index < activeProject ? -step : step);
    track.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  const handleProjectKeys = (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const index = { ArrowLeft: activeProject - 1, ArrowRight: activeProject + 1, Home: 0, End: projects.length - 1 }[event.key];
    if (index === undefined) return;
    event.preventDefault();
    goToProject(index);
  };
  const [copyStatus, setCopyStatus] = useState('');
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('kostassitaras1@gmail.com');
      setCopyStatus('Email copied. Ready to paste.');
    } catch {
      setCopyStatus('Could not copy. You can use the email link instead.');
    }
  };
  const cvPath = `${import.meta.env.BASE_URL}Sitaras_Konstantinos_Junior_Software_Engineer_CV.pdf`;

  return (
    <div ref={motionRoot} className="landing landing-editorial">
      <div id="home" className="story-intro" tabIndex={-1}>
        <Hero />
      </div>

      <section id="work" className="landing-band landing-work" aria-labelledby="work-heading" tabIndex={-1}>
        <div className="landing-inner">
          <div className="landing-section-head">
            <div>
              <p className="landing-kicker">01 / Portfolio</p>
              <h2 id="work-heading">Selected work<span>.</span></h2>
            </div>
            <p>From a personal site to software for everyday operations.</p>
          </div>

          <div className="project-carousel-toolbar">
            <p id="project-carousel-help">Explore the builds <span aria-hidden="true">↔</span> Swipe or use the arrows</p>
            <div className="project-carousel-controls">
              <span className="project-carousel-count">{String(projects.length).padStart(2, '0')} projects</span>
              <button type="button" aria-label="Previous project" aria-controls="project-carousel" disabled={activeProject === 0} onClick={() => goToProject(activeProject - 1)}><ArrowLeft size={20} aria-hidden="true" /></button>
              <button type="button" aria-label="Next project" aria-controls="project-carousel" disabled={activeProject === projects.length - 1} onClick={() => goToProject(activeProject + 1)}><ArrowRight size={20} aria-hidden="true" /></button>
            </div>
          </div>
          <div id="project-carousel" className="landing-projects project-carousel" ref={projectTrack} onScroll={updateProjectPosition} onKeyDown={handleProjectKeys} tabIndex={0} role="region" aria-label="Selected projects" aria-describedby="project-carousel-help">
            {projects.map((project) => (
              <article className={`landing-project ${project.featured ? 'landing-project-featured' : ''}`} key={project.number}>
                <Link to={`/projects?project=${Number(project.number)}`} className="landing-preview-link project-card-open" aria-label={`Open project: ${project.title}`}>
                  <ProjectVisual number={project.number} />
                  <span className="landing-preview-action" aria-hidden="true">View case study <ArrowUpRight size={18} /></span>
                </Link>
                <div className="landing-project-content">
                {project.featured && <p className="landing-featured-label">Featured build / Try the workflow</p>}
                <div className="landing-project-meta">
                  <span>{project.category}</span>
                  <span>{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="landing-project-stack">{project.stack}</div>
                <div className="landing-links">
                  <Link to={`/projects?project=${Number(project.number)}`} className="landing-link" aria-label={`View case study: ${project.title}`}>
                    Case study <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                  {project.demo && <a href={project.demo} className="landing-link landing-demo-link" target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
                  {project.repository && <a href={project.repository} className="landing-link" target="_blank" rel="noreferrer">Source code <ArrowUpRight size={16} aria-hidden="true" /></a>}
                </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="landing-band landing-about" aria-labelledby="about-heading" tabIndex={-1}>
        <div className="landing-inner landing-about-grid">
          <div>
            <p className="landing-kicker">02 / Background</p>
            <h2 id="about-heading">People first.<br /><em>Then the code.</em></h2>
          </div>
          <div className="landing-about-copy">
            <p>I'm Konstantinos Sitaras (<span lang="el">Κωνσταντίνος Σιτάρας</span>), a junior software engineer based in Thessaloniki, Greece. Four years of customer-facing work taught me to listen closely before trying to solve a problem.</p>
            <p>Studying Applied Informatics at the University of Macedonia gave me the tools to put that into practice. Today I build interfaces with React and explore how APIs and relational databases support them.</p>
            <dl className="landing-facts">
              <div><dt>Education</dt><dd>B.Sc. Applied Informatics</dd></div>
              <div><dt>Experience</dt><dd>4 years working with customers</dd></div>
              <div><dt>Toolbox</dt><dd>React, Node.js, MySQL, Git</dd></div>
            </dl>
            <div className="landing-links">
              <Link className="landing-link" to="/about">More about me <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <a className="landing-link" href={cvPath} download>Download CV <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="landing-band landing-contact" aria-labelledby="contact-heading" tabIndex={-1}>
        <div className="landing-inner landing-contact-grid">
          <div>
            <p className="landing-kicker">03 / Get in touch</p>
            <h2 id="contact-heading">Let&apos;s build<br /><em>something useful.</em></h2>
            <p>Open to junior software engineering roles in Thessaloniki or remotely. I&apos;d be glad to hear about your team and what you&apos;re building.</p>
          </div>
          <div className="landing-contact-links">
            <div className="landing-email-row">
              <a href="mailto:kostassitaras1@gmail.com"><Mail size={18} aria-hidden="true" /><span>Email me<small>kostassitaras1@gmail.com</small></span><ArrowUpRight size={18} aria-hidden="true" /></a>
              <button type="button" className="landing-copy-email" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">{copyStatus.startsWith('Email copied') ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}</button>
            </div>
            <p className="landing-copy-status" role="status">{copyStatus}</p>
            <Link to="/contact"><MessageSquare size={18} aria-hidden="true" /><span>Contact form</span><ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a href="https://www.linkedin.com/in/konstantinos-sitaras-731407253/" target="_blank" rel="noreferrer"><Briefcase size={18} aria-hidden="true" /><span>LinkedIn</span><ArrowUpRight size={18} aria-hidden="true" /></a>
            <a href="https://github.com/KostasSitaras" target="_blank" rel="noreferrer"><Code2 size={18} aria-hidden="true" /><span>GitHub</span><ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
