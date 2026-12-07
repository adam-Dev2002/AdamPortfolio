import { useState } from 'react'
import { Clock, Play } from '@/components/slab'
import { portfolioProjects } from '@/data/portfolio'
import { appointmentDemoProject, projectDemos } from '@/data/projectDemos'
import ProjectPreview from './ProjectPreview'

const demos = Object.values(projectDemos).map(demo => ({
  ...demo,
  project: portfolioProjects.find(project => project.videoId === demo.videoId) ?? appointmentDemoProject,
}))

export default function ProjectDemos() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <section className="project-demos" id="project-demos" aria-labelledby="project-demos-title">
      <header className="project-demos__head">
        <div>
          <span className="pgrid__eyebrow">Featured video demos</span>
          <h2 id="project-demos-title">See the projects in action.</h2>
          <p>A closer look at the apps and automations I build.</p>
        </div>
        <span className="project-demos__count"><Play size={14} weight="fill" aria-hidden="true" /> {demos.length} project demos</span>
      </header>

      <div className="project-demos__grid">
        {demos.map((demo, index) => (
          <article className="demo-card" key={demo.videoId}>
            <button className="demo-card__poster" onClick={() => setSelected(index)} aria-label={`Play ${demo.title} demo`} aria-haspopup="dialog">
              <img src={demo.thumbnail} alt="" width="1280" height="720" decoding="async" />
              <span className="demo-card__play" aria-hidden="true"><Play size={24} weight="fill" /></span>
              <span className="demo-card__video-label" aria-hidden="true"><Play size={14} weight="fill" /> Video demo</span>
            </button>
            <div className="demo-card__body">
              <h3>{demo.title}</h3>
              <p>{demo.description}</p>
              <div className="demo-card__actions">
                <button className="demo-card__watch" onClick={() => setSelected(index)} aria-label={`Watch ${demo.title} demo`} aria-haspopup="dialog">
                  <Play size={15} weight="fill" aria-hidden="true" /> Watch demo
                </button>
                <span className="demo-card__duration" aria-label={`Video duration ${demo.duration}`}><Clock size={14} aria-hidden="true" /> {demo.duration}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
      {selected !== null && <ProjectPreview project={demos[selected].project} initialVideo onClose={() => setSelected(null)} />}
    </section>
  )
}
