import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/types'
import { ProjectVisual } from './ProjectVisual'

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className={`project-card project-card-${index % 3}`}>
      <Link to={`/projects/${project.slug}`} className="project-card-link" aria-label={`View ${project.title} project`}>
        <ProjectVisual number={project.number} title={project.title} compact image={project.coverImage} />
        <div className="project-card-content">
          <div className="project-card-meta"><span>PROJECT / {project.number}</span><span>{project.category.split(' / ')[0]}</span></div>
          <h3>{project.title}</h3>
          <p>{project.shortDescription}</p>
          <div className="tag-row">{project.technologies.slice(0, 4).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          <div className="project-card-foot">
            {project.status ? <span className="status-label"><i />{project.status}</span> : <span className="interest-label">{project.interestCategory}</span>}
            <span className="text-link">View project <ArrowUpRight size={15} /></span>
          </div>
        </div>
      </Link>
    </article>
  )
}
