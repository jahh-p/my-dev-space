import { FaGithub } from 'react-icons/fa'
import { FiArrowUpRight, FiArrowUp, FiPrinter } from 'react-icons/fi'
import Header from './Header'
import { projects, experience, skills } from './data'

function Intro() {
  return (
    <section className="intro" aria-labelledby="name">
      <div className="identity">
        <p className="availability">Open to engineering internships</p>
        <h1 id="name">Joseph Paolo L. <br />De La Pena</h1>
      </div>
      <img
        className="portrait"
        src="https://avatars.githubusercontent.com/u/233375919?v=4"
        alt="Joseph Paolo L. De La Pena"
        width="460"
        height="460"
        fetchPriority="high"
        referrerPolicy="no-referrer"
      />
      <div className="bio">
        <p>I study Computer Engineering at the University of San Carlos in Cebu, Philippines. I’m the project manager for our thesis team, building software for The MOD Clinic.</p>
        <div className="actions">
          <a href="https://github.com/jahh-p">
            <FaGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" />
          </a>
          <button className="print" onClick={() => window.print()}>
            <FiPrinter aria-hidden="true" /> Print résumé
          </button>
        </div>
        <p className="print-url">github.com/jahh-p</p>
      </div>
    </section>
  )
}

function Section({ title, children }) {
  const id = title.toLowerCase()
  return (
    <section id={id} className="resume-section" aria-labelledby={id + '-heading'}>
      <h2 id={id + '-heading'}>{title}</h2>
      {children}
    </section>
  )
}

function Projects() {
  return (
    <Section title="Projects">
      <div className="entries">
        {projects.map(project => (
          <article key={project.title}>
            <h3>
              {project.url ? (
                <a href={project.url} aria-label={project.title + ' on GitHub'}>
                  {project.title} <FiArrowUpRight aria-hidden="true" />
                </a>
              ) : project.title}
            </h3>
            {project.role && <p className="subtitle">{project.role}</p>}
            <p>{project.description}</p>
            {project.tools && (
              <ul className="stack" aria-label="Technologies">
                {project.tools.map(tool => <li key={tool}>{tool}</li>)}
              </ul>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section title="Experience">
      <div className="entries">
        {experience.map(item => (
          <article key={item.name}>
            <div className="row-title">
              <h3>{item.name}</h3>
              {item.dates && <span className="dates">{item.dates}</span>}
            </div>
            <p className="subtitle">{item.role}</p>
            <p>{item.summary}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section title="Skills">
      <dl>
        {skills.map(([area, details]) => (
          <div key={area}>
            <dt>{area}</dt>
            <dd>{details}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function Education() {
  return (
    <Section title="Education">
      <div className="entries">
        <article>
          <div className="row-title">
            <h3>BS in Computer Engineering</h3>
            <span className="dates">Aug 2023 – Present</span>
          </div>
          <p>University of San Carlos</p>
        </article>
        <article>
          <div className="row-title">
            <h3>Senior High School, STEM</h3>
            <span className="dates">Jun 2021 – Apr 2023</span>
          </div>
          <p>University of San Carlos</p>
        </article>
      </div>
    </Section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main className="wrap" id="main">
        <Intro />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </main>
      <footer className="wrap">
        <a href="https://github.com/jahh-p/my-dev-space">Portfolio source <FiArrowUpRight aria-hidden="true" /></a>
        <a href="#home">Back to top <FiArrowUp aria-hidden="true" /></a>
      </footer>
    </>
  )
}
