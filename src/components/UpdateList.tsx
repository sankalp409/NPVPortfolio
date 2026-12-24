import { ArrowUpRight, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Update } from '../data/types'
import { formatDate } from '../data/utils'

export function UpdateList({ items }: { items: Update[] }) {
  if (!items.length) {
    return (
      <div className="empty-updates">
        <span className="eyebrow"><Clock3 size={14} /> JOURNAL / AWAITING FIELD NOTES</span>
        <p>New experiments, ideas, and milestones will appear here.</p>
        <span className="mono-note">No updates have been published yet.</span>
      </div>
    )
  }
  return (
    <div className="update-list">
      {items.map((update, index) => (
        <article className={`update-row${index === 0 ? ' update-featured' : ''}`} key={update.id}>
          <div className="update-date"><span>{formatDate(update.date)}</span><i /></div>
          <div className="update-copy">
            <div className="update-meta"><span>{update.category}</span>{update.status && <span className="status-label"><i />{update.status}</span>}</div>
            <h3>{update.title}</h3><p>{update.summary}</p>
            {update.topics?.length ? <div className="tag-row">{update.topics.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div> : null}
            {update.description && <details className="update-details"><summary>Read full note <ArrowUpRight size={14} /></summary><p>{update.description}</p></details>}
            {update.relatedProject && <Link className="text-link update-related" to={`/projects/${update.relatedProject}`}>Related project <ArrowUpRight size={14} /></Link>}
            {update.resource && <a className="text-link update-related" href={update.resource.href} target="_blank" rel="noreferrer">{update.resource.label} <ArrowUpRight size={14} /></a>}
          </div>
        </article>
      ))}
    </div>
  )
}
