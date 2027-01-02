import { useEffect, useRef, useState, type Dispatch, type FormEvent, type ReactNode, type SetStateAction } from 'react'
import { useForm } from '@formspree/react'
import { ArrowLeft, ArrowUpRight, Check, Copy, Download, ExternalLink, Eye, EyeOff, MapPin, Search } from 'lucide-react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import { FieldnoteCard } from './components/FieldnoteCard'
import { ExplorationSection } from './components/ExplorationSection'
import { ProjectVisual } from './components/ProjectVisual'
import { achievements } from './data/achievements'
import { featuredGallery } from './data/gallery'
import { profile } from './data/profile'
import { projects } from './data/projects'
import { skills } from './data/skills'
import type { ExplorationDeckId, InterestCategory, Project, ProjectGalleryItem } from './data/types'
import { pressGallery, projectMedia } from 'virtual:project-media'

function PageMeta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} — Narayan Prasad`
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) ogTitle.setAttribute('content', `${title} — Narayan Prasad`)
    const ogDescription = document.querySelector('meta[property="og:description"]')
    if (ogDescription) ogDescription.setAttribute('content', description)
  }, [title, description])
  return null
}

function SectionHeading({ index, eyebrow, title, inverse = false }: { index?: string; eyebrow?: string; title: ReactNode; inverse?: boolean }) {
  return (
    <div className={`section-heading${inverse ? ' inverse' : ''}`}>
      {(index || eyebrow) && <div className="section-index">{index && <>{index}{eyebrow && <> <span>—</span> </>}</>}{eyebrow}</div>}
      <h2>{title}</h2>
    </div>
  )
}

function getInterestLabel(category: InterestCategory) {
  return category === 'Miscellaneous' ? 'Robotics/VLSI' : category
}

function ResumeControl({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`resume-actions${compact ? ' resume-actions-compact' : ''}`}>
      <a
        className={`button button-outline${compact ? ' button-small' : ''}`}
        href={profile.contact.resumePath}
        target="_blank"
        rel="noreferrer"
      >
        View resume
      </a>
      <a
        className={`button button-outline resume-download${compact ? ' button-small' : ''}`}
        href={profile.contact.resumePath}
        download="Narayan-Prasad-Resume.pdf"
        aria-label="Download resume"
        title="Download resume"
      >
        <Download size={15} aria-hidden="true" />
      </a>
    </div>
  )
}

function ContactCallout() {
  return (
    <section className="contact-callout">
      <div className="callout-index">OPEN TO IDEAS / COLLABORATION</div>
      <h2>Have an interesting problem?<br /><em>Let’s build something.</em></h2>
      <p>For project, research, or engineering conversations, visit the contact page.</p>
      <Link to="/contact" className="button button-light">Start a conversation <ArrowUpRight size={16} /></Link>
       
    </section>
  )
}

export function HomePage() {
  const { activeDecks, setActiveDecks } = useOutletContext<{
    activeDecks: ExplorationDeckId[]
    setActiveDecks: Dispatch<SetStateAction<ExplorationDeckId[]>>
  }>()

  return (
    <>
      <PageMeta title="Engineering Portfolio" description={profile.introduction} />
      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow hero-label"><span className="live-dot" /> ELECTRONICS ENGINEERING / EMBEDDED SYSTEMS / IoT</div>
            <h1>NARAYAN<br /><span>PRASAD</span></h1>
            <p className="hero-statement">I build systems where<br /><span>hardware meets software.</span></p>
            <p className="hero-description">{profile.introduction}</p>
            <div className="hero-actions">
              <Link to="/#exploration-title" className="button button-primary">Explore projects <ArrowUpRight size={16} /></Link>
              <Link to="/about" className="button button-outline">About me <ArrowUpRight size={16} /></Link>
              <ResumeControl />
            </div>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art">
              <span className="hero-art-label"> HARDWARE × CODE</span>
              <div className="hero-oscilloscope">
                <svg viewBox="0 0 600 460" role="img" aria-label="Abstract oscilloscope waveform and circuit linework">
                  <defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="1" /></pattern></defs>
                  <rect width="600" height="460" fill="url(#grid)" />
                  <path className="scope-line scope-muted" d="M0 237h90l20-12 18 24 22-12h43l13-60 22 120 22-60h53l13-10 18 20 17-10h64l18-74 25 148 24-74h120" />
                  <path className="scope-line" d="M0 238h82l15-9 13 18 18-9h35l16-40 20 80 20-40h58l15-8 15 16 15-8h58l16-58 20 116 21-58h87" />
                  <circle cx="192" cy="198" r="4" /><circle cx="390" cy="208" r="4" />
                  <path className="art-trace" d="M12 388h120v-42h78v42h138v-70h68v70h172" />
                </svg>
              </div>
              <div className="hero-portrait-frame">
                {profile.portraitPath ? (
                  <img className="hero-portrait" src={profile.portraitPath} alt={`Portrait of ${profile.name}`} />
                ) : (
                  <div className="hero-portrait-placeholder" role="img" aria-label={`Placeholder for ${profile.name}'s portrait`}>
                    <strong>NPV</strong>
                    <span>ADD PROFILE PHOTO</span>
                  </div>
                )}
              </div>
              
              
              <div className="hero-orbit"><span>ECE</span><span>VLSI</span><span>IoT</span></div>
            </div>
            
          </div>
        </div>
       
      </section>
      <ExplorationSection activeDecks={activeDecks} setActiveDecks={setActiveDecks} />
      <section className="section section-paper">
        <div className="section-inner about-intro">
          <h2>ABOUT</h2>
          <div className="about-intro-copy">
           
            <h3>Curiosity turns<br />into <em>circuits.</em></h3>
            <p>{profile.about}</p>
            <Link className="text-link" to="/about">More about me <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>
      <section className="section section-ink achievements-section">
        <div className="section-inner">
          <div className="section-intro-row"><SectionHeading title={<>Built, tested,<br /><em>recognized.</em></>} inverse /><p className="section-aside inverse-aside">A record of competition results, selections, and technical work—without invented certificates or prize details.</p></div>
          <AchievementList />
          <div className="section-end-link"><Link to="/about" className="text-link text-link-light">More about my background <ArrowUpRight size={15} /></Link></div>
        </div>
      </section>
      <ContactCallout />
    </>
  )
}

function AchievementList() {
  const orderedAchievements = [...achievements].sort(
    (first, second) => Number(second.date || 0) - Number(first.date || 0),
  )

  return <div className="achievement-list">{orderedAchievements.map((achievement, index) => (
    <article key={`${achievement.title}-${achievement.date}`} className="achievement-row">
      <span className="achievement-number">{String(index + 1).padStart(2, '0')}</span>
      <div><h3>{achievement.title}</h3><p>{achievement.detail}</p></div>
      <span className="achievement-type">{achievement.type}</span>
      <span className="achievement-date">{achievement.date || '—'}</span>
    </article>
  ))}</div>
}

function ProjectSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="case-section"><h2>{title}</h2><div className="case-section-body">{children}</div></section>
}

function renderCaseStudyText(text: string) {
  const hasBulletPrefix = text.startsWith('• ')
  const content = hasBulletPrefix ? text.slice(2) : text
  return [
    ...(hasBulletPrefix ? [<span className="case-inline-bullet" key="bullet">•</span>, ' '] : []),
    ...content.split(/(\*\*[^*]+\*\*)/g).map((part, index) => (
      part.startsWith('**') && part.endsWith('**')
        ? <strong key={`part-${index}`}>{part.slice(2, -2)}</strong>
        : part
    )),
  ]
}

function ChipList({ items }: { items?: string[] }) {
  if (!items?.length) return null
  return <div className="tag-row">{items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
}

function ProjectCaseStudy({ project }: { project: Project }) {
  const related = (project.relatedProjects ?? []).map((slug) => projects.find((item) => item.slug === slug)).filter((item): item is Project => Boolean(item))
  const [galleryOpen, setGalleryOpen] = useState(false)
  const galleryItems: ProjectGalleryItem[] = [
    ...(projectMedia[project.slug] ?? []),
    ...(project.gallery ?? []),
    ...(project.images ?? []).filter((image) => image.available).map((image) => ({
      type: 'image' as const,
      src: image.src,
      alt: image.alt,
      caption: image.caption,
    })),
    ...(project.schematic?.available ? [{ type: 'image' as const, ...project.schematic, caption: 'Schematic' }] : []),
    ...(project.technicalDiagram?.available ? [{ type: 'image' as const, ...project.technicalDiagram, caption: 'Technical diagram' }] : []),
  ]
  const galleryId = `project-gallery-${project.slug}`
  return (
    <>
      <PageMeta title={project.title} description={project.shortDescription} />
      <section className={`case-hero${project.caseStudy?.length ? ' case-hero-fulltext' : ''}`}>
        <div className="case-breadcrumb"><Link to="/projects"><ArrowLeft size={14} /> PROJECTS</Link><span>PROJECT / {project.number}</span></div>
        <div className="case-title-row"><div><div className="eyebrow">{project.category} / {getInterestLabel(project.interestCategory)}</div><h1>{project.caseStudyHeading ?? project.title}</h1><p>{project.overview}</p></div><div className="case-status">{project.status && <span className="status-label"><i />{project.status}</span>}<span>{project.year ?? 'ENGINEERING NOTE'}</span></div></div>
        {project.coverImage && <ProjectVisual number={project.number} title={project.title} image={project.coverImage} />}
        <FieldnoteCard project={project} />
      </section>
      <div className="case-content">
        <aside className="case-sidebar"><span className="eyebrow">CASE FILE / {project.number}</span><div className="case-sidebar-block"><span>INTEREST</span><b>{getInterestLabel(project.interestCategory)}</b></div>{project.year && <div className="case-sidebar-block"><span>YEAR</span><b>{project.year}</b></div>}<div className="case-sidebar-block"><span>TECHNOLOGIES</span><ChipList items={project.technologies} /></div><Link className="text-link" to="/projects"><ArrowLeft size={14} /> Back to Projects</Link></aside>
        <article className={`case-main${project.caseStudy?.length ? ' case-main-fulltext' : ''}`}>
          {project.caseStudy?.length ? project.caseStudy.map((section) => (
            <ProjectSection title={section.title} key={section.title}>
              {section.paragraphs?.map((paragraph, index) => <p key={index}>{renderCaseStudyText(paragraph)}</p>)}
              {section.items?.length ? <ul className="case-list">{section.items.map((item) => <li key={item}>{renderCaseStudyText(item)}</li>)}</ul> : null}
              {section.columns?.length ? <div className="component-columns">{section.columns.map((column) => <div key={column.title}><h3>{column.title}</h3><ul>{column.items.map((item) => <li key={item}>{renderCaseStudyText(item)}</li>)}</ul></div>)}</div> : null}
              {section.afterItems?.map((paragraph, index) => <p key={index}>{renderCaseStudyText(paragraph)}</p>)}
              {section.table && (section.table.headers.length === 3
                ? <div className="case-table-wrap"><table className="case-table"><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row) => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.value}</td><td>{row.thirdValue}</td></tr>)}</tbody></table></div>
                : <dl className="spec-table"><div className="spec-table-header"><dt>{section.table.headers[0]}</dt><dd>{section.table.headers[1]}</dd></div>{section.table.rows.map((row) => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>)}
              {section.quote && <blockquote className="case-quote">{section.quote}</blockquote>}
              {section.links?.length ? <div className="resource-list">{section.links.map((resource) => resource.href
                ? <a key={resource.label} href={resource.href} target="_blank" rel="noreferrer"><span>{renderCaseStudyText(resource.label)}<small>{resource.note}</small></span><ExternalLink size={16} /></a>
                : <div className="resource-list-entry" key={resource.label}><span>{renderCaseStudyText(resource.label)}<small>{resource.note}</small></span></div>)}</div> : null}
              {section.afterTableParagraphs?.map((paragraph, index) => <p key={index}>{renderCaseStudyText(paragraph)}</p>)}
              {section.afterTableItems?.length ? <ul className="case-list">{section.afterTableItems.map((item) => <li key={item}>{renderCaseStudyText(item)}</li>)}</ul> : null}
              {section.subsections?.map((subsection) => <div className="case-subsection" key={subsection.title}><h3>{subsection.title}</h3>{subsection.paragraphs?.map((paragraph, index) => <p key={index}>{renderCaseStudyText(paragraph)}</p>)}{subsection.items?.length ? <ul className="case-list">{subsection.items.map((item) => <li key={item}>{renderCaseStudyText(item)}</li>)}</ul> : null}{subsection.afterItems?.map((paragraph, index) => <p key={index}>{renderCaseStudyText(paragraph)}</p>)}</div>)}
            </ProjectSection>
          )) : <>
            {project.problem && <ProjectSection title="Problem / motivation"><p>{project.problem}</p></ProjectSection>}
            {project.objective && <ProjectSection title="Objective"><p>{project.objective}</p></ProjectSection>}
            {project.contribution && <ProjectSection title="My contribution"><p>{project.contribution}</p></ProjectSection>}
            {project.implementation && <ProjectSection title="Design & implementation"><p>{project.implementation}</p></ProjectSection>}
            {project.hardware?.length || project.software?.length ? <ProjectSection title="System components"><div className="component-columns">{project.hardware?.length ? <div><h3>Hardware</h3><ul>{project.hardware.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}{project.software?.length ? <div><h3>Software & tools</h3><ul>{project.software.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}</div></ProjectSection> : null}
            {project.challenges && <ProjectSection title="Engineering notes"><p>{project.challenges}</p></ProjectSection>}
            {project.specifications?.length ? <ProjectSection title="Specifications"><dl className="spec-table">{project.specifications.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl></ProjectSection> : null}
            {project.results && <ProjectSection title="Results / evaluation"><p>{project.results}</p></ProjectSection>}
            {project.limitations?.length ? <ProjectSection title="Limitations"><ul className="case-list">{project.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}</ul></ProjectSection> : null}
            {project.futureWork?.length ? <ProjectSection title="Future work"><ol className="case-list ordered">{project.futureWork.map((item) => <li key={item}>{item}</li>)}</ol></ProjectSection> : null}
            {project.resources?.length ? <ProjectSection title="Resources & attribution"><div className="resource-list">{project.resources.map((resource) => <a key={resource.href} href={resource.href} target="_blank" rel="noreferrer"><span>{resource.label}<small>{resource.note}</small></span><ExternalLink size={16} /></a>)}</div></ProjectSection> : null}
          </>}
          <section className="case-section case-gallery-section" aria-labelledby={`${galleryId}-title`}>
            <div className="case-gallery-heading">
              <h2 id={`${galleryId}-title`}>Gallery</h2>
              <button
                className="gallery-toggle"
                type="button"
                aria-label={galleryOpen ? 'Close project gallery' : 'Open project gallery'}
                aria-expanded={galleryOpen}
                aria-controls={galleryId}
                onClick={() => setGalleryOpen((open) => !open)}
              >
                  {galleryOpen ? <Eye size={16} aria-hidden="true" /> : <EyeOff size={16} aria-hidden="true" />}
              </button>
            </div>
            <div className="case-gallery-content" id={galleryId} hidden={!galleryOpen}>
              {galleryItems.length > 0 && (
                <div className="gallery-grid">
                  {galleryItems.map((item, index) => (
                    <figure className="gallery-item" key={`${item.type}-${item.src}-${index}`}>
                      {item.type === 'image'
                        ? <img src={item.src} alt={item.alt ?? item.caption ?? project.title} loading="lazy" />
                        : <video src={item.src} controls playsInline preload="metadata" aria-label={item.alt ?? item.caption ?? `${project.title} video`} />}
                      {item.caption && <figcaption>{item.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
              {galleryItems.length === 0 && !project.videoUrl && (
                <p className="gallery-empty">No gallery media yet. Add photos or videos to this project in the gallery data.</p>
              )}
              {project.videoUrl && <a className="gallery-video-link" href={project.videoUrl} target="_blank" rel="noreferrer">View project video <ExternalLink size={14} /></a>}
            </div>
          </section>
          {related.length > 0 && <ProjectSection title="Related projects"><div className="related-grid">{related.map((item) => <Link key={item.slug} to={`/projects/${item.slug}`}><span>PROJECT / {item.number}</span><b>{item.title}</b><ArrowUpRight size={16} /></Link>)}</div></ProjectSection>}
        </article>
      </div>
      <ContactCallout />
    </>
  )
}

export function ProjectsPage() {
  const { projectCategory: category, setProjectCategory: setCategory, projectSearch: search, setProjectSearch: setSearch } = useOutletContext<{
    projectCategory: 'All' | InterestCategory
    setProjectCategory: Dispatch<SetStateAction<'All' | InterestCategory>>
    projectSearch: string
    setProjectSearch: Dispatch<SetStateAction<string>>
  }>()
  const categories: { label: string; value: InterestCategory }[] = [
    { label: 'EMBEDDED & IOT', value: 'Embedded/IoT' },
    { label: 'AUDIO', value: 'Audio' },
    { label: 'ROBOTICS & VLSI', value: 'Miscellaneous' },
  ]
  const getCategoryLabel = (value: InterestCategory) => categories.find((item) => item.value === value)?.label ?? value
  const query = search.trim().toLowerCase()
  const selectedCategoryLabel = category === 'All' ? 'ALL AREAS' : getCategoryLabel(category)
  const filteredProjects = projects
    .filter((project) => {
      const matchesCategory = category === 'All' || project.interestCategory === category
      const searchableText = [project.title, project.shortDescription, ...project.technologies].join(' ').toLowerCase()
      return matchesCategory && searchableText.includes(query)
    })
    .sort((first, second) => Number(first.fieldnote.number) - Number(second.fieldnote.number))

  return (
    <>
      <PageMeta title="Projects" description="Browse Narayan Prasad's embedded systems, electronics, audio, robotics, and digital design projects." />
      <section className="projects-directory" aria-label="Project directory">
        <h1 className="sr-only">Projects</h1>
        <div className="projects-toolbar">
          <div className="projects-filters" role="group" aria-label="Filter projects by category">
            <button
              type="button"
              aria-pressed={category === 'All'}
              className={`projects-filter${category === 'All' ? ' is-active' : ''}`}
              onClick={() => setCategory('All')}
            >
              ALL
            </button>
            {categories.map((item) => (
              <button
                type="button"
                key={item.value}
                aria-pressed={category === item.value}
                className={`projects-filter${category === item.value ? ' is-active' : ''}`}
                onClick={() => setCategory(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <label className="projects-search">
            <Search size={14} aria-hidden="true" />
            <span className="sr-only">Search projects</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search title or technology"
            />
          </label>
        </div>
        <div className="projects-directory-meta" aria-live="polite">
          <span>PROJECT ARCHIVE / {String(filteredProjects.length).padStart(2, '0')} PROJECTS</span>
          <span>{selectedCategoryLabel}</span>
        </div>
        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <article className="project-directory-card" key={project.slug}>
                <div className="project-directory-meta">
                  <span>PROJECT / {String(index + 1).padStart(2, '0')}</span>
                  <span>{getCategoryLabel(project.interestCategory)}</span>
                </div>
                <h2><Link to={`/projects/${project.slug}`}>{project.title}</Link></h2>
                <p>{project.shortDescription}</p>
                <div className="project-directory-tags" aria-label="Technologies">
                  {project.technologies.slice(0, 4).map((technology) => <span className="tag" key={technology}>{technology}</span>)}
                </div>
                <div className="project-directory-footer">
                  <span>{project.status ?? project.year ?? 'ENGINEERING NOTES'}</span>
                  <Link to={`/projects/${project.slug}`} aria-label={`View ${project.title} project`}>
                    View project <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="projects-empty-state">No projects match this search. Try another term or category.</p>
        )}
      </section>
      <ContactCallout />
    </>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <div className="inline-not-found"><span>PROJECT NOT FOUND</span><p>This case file is not available.</p><Link to="/" className="text-link">Return home <ArrowUpRight size={15} /></Link></div>
  return <ProjectCaseStudy project={project} />
}

export function AboutPage() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const galleryId = 'about-gallery-media'
  const galleryItems = pressGallery.map((item) => featuredGallery.find((featuredItem) => featuredItem.src === item.src) ?? item)

  return (
    <div className="about-page">
      <PageMeta title="About" description="About Narayan Prasad, an Electronics and Communication Engineering student exploring embedded systems, VLSI, IoT, and practical engineering." />
      <section className="page-hero page-hero-paper about-hero"><div className="page-hero-inner"><div >ABOUT / ME</div><h1>Curious by<br /><em>construction.</em></h1><p>Electronics and Communication Engineering student, learning through circuits, code, prototypes, and research.</p></div></section>
      <section className="about-body section-paper">
        <div className="about-lead"><div className="section-index">INTRODUCTION</div><h2>Hardware and software<br />are better <em>together.</em></h2></div>
        <div className="about-text"><p>{profile.about}</p><p>As a student, I’m building a foundation through hands-on experimentation and documented learning. I’m interested in the full path from sensing and circuit design through firmware, communication, and analysis.</p></div>
      </section>
      <section className="education-section"><div className="section-inner education-layout"><div><SectionHeading eyebrow="EDUCATION" title={<>Learning the<br /><em>language of systems.</em></>} /></div><article className="education-card"><span className="eyebrow">2024 — 2028 / UNDERGRADUATE</span><h3>{profile.education.institution}</h3><p>{profile.education.degree}</p><p>{profile.education.discipline}<br />{profile.education.specialization}</p><span className="education-place"><MapPin size={14} /> {profile.education.location}</span></article></div></section>
      <section className="section section-paper about-skills-section"><div className="section-inner"><SectionHeading  eyebrow="TOOLS & METHODS" title={<>Skills in the<br /><em>workbench.</em></>} /><div className="skills-table">{skills.map((group) => <div className="skill-row" key={group.group}><h3>{group.group}</h3><ChipList items={group.items} /></div>)}</div></div></section>
      <section className="section section-ink about-milestones-section"><div className="section-inner"><SectionHeading title={<>A record of<br /><em>recognition.</em></>} inverse /><AchievementList /></div></section>
      <section className="section section-paper about-gallery-section" aria-label="Project media gallery">
        <div className="section-inner">
          <div className="about-gallery-header">
            <SectionHeading title={<>Gallery</>} />
            <button
              className="gallery-toggle about-gallery-toggle"
              type="button"
              aria-label={galleryOpen ? 'Hide all gallery media' : 'Show all gallery media'}
              aria-expanded={galleryOpen}
              aria-controls={galleryId}
              title={galleryOpen ? 'Hide gallery' : 'Show gallery'}
              onClick={() => setGalleryOpen((open) => !open)}
            >
              {galleryOpen ? <Eye size={16} aria-hidden="true" /> : <EyeOff size={16} aria-hidden="true" />}
            </button>
          </div>
          <div className="about-gallery-content" id={galleryId} hidden={!galleryOpen}>
            {galleryItems.length > 0 && (
              <div className="gallery-grid">
                {galleryItems.map((item, index) => (
                  <figure className="gallery-item" key={`${item.type}-${item.src}-${index}`}>
                    {item.type === 'image'
                      ? <img src={item.src} alt={item.alt ?? item.caption ?? item.projectTitle} loading="lazy" />
                      : <video src={item.src} controls playsInline preload="metadata" aria-label={item.alt ?? item.caption ?? `${item.projectTitle} video`} />}
                    <figcaption><strong>{item.projectTitle}</strong>{item.caption && ` / ${item.caption}`}</figcaption>
                  </figure>
                ))}
              </div>
            )}
            {galleryItems.length === 0 && <p className="gallery-empty">Press photos will appear here when available.</p>}
          </div>
        </div>
      </section>
      <ContactCallout />
    </div>
  )
}

export function ContactPage() {
  const [copyStatus, setCopyStatus] = useState('')
  const [formState, handleSubmit] = useForm('xdezjoky')
  const submissionInProgress = useRef(false)
  const email = profile.contact.email
  const submitContactForm = (event: FormEvent<HTMLFormElement>) => {
    if (submissionInProgress.current || formState.submitting) {
      event.preventDefault()
      return
    }
    submissionInProgress.current = true
    void handleSubmit(event).finally(() => {
      submissionInProgress.current = false
    })
  }
  const copyEmail = async () => {
    if (!email) return
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied to clipboard.')
    } catch (error) {
      setCopyStatus('Could not copy email. Please copy it manually.')
      console.error('Clipboard copy failed:', error)
    }
  }
  return (
    <>
      <PageMeta title="Contact" description="Contact Narayan Prasad about engineering projects, research, meetups, and collaboration." />
      <section className="page-hero page-hero-ink contact-hero"><div className="page-hero-inner"><h1>Let’s make<br /><em>something work.</em></h1><p>Use the message form below, email me, or find me on LinkedIn and GitHub.</p></div></section>
      <section className="contact-body">
        <div className="contact-main"><span className="eyebrow"> / SAY HELLO</span><h2>Good work starts<br />with a <em>conversation.</em></h2><p className="contact-copy">I’m interested in thoughtful conversations about embedded systems, electronics, research, and practical engineering projects.</p>
          <div className="contact-options">
            <div className="contact-option"><span>EMAIL</span>{email ? <><a href={`mailto:${email}`}>{email}<ArrowUpRight size={15} /></a><button type="button" onClick={copyEmail}><Copy size={14} /> Copy email</button></> : <p>Email address not provided.</p>}</div>
            <div className="contact-option"><span>LINKEDIN</span>{profile.contact.linkedin ? <a href={profile.contact.linkedin} target="_blank" rel="noreferrer">Open LinkedIn <ArrowUpRight size={15} /></a> : <p>Profile link not provided.</p>}</div>
            <div className="contact-option"><span>GITHUB</span>{profile.contact.github ? <a href={profile.contact.github} target="_blank" rel="noreferrer">Open GitHub <ArrowUpRight size={15} /></a> : <p>Profile link not provided.</p>}</div>
            <div className="contact-option"><span>RESUME</span><ResumeControl compact /></div>
          </div><p aria-live="polite" className="copy-status">{copyStatus}</p>
        </div>
        <form className="contact-form" onSubmit={submitContactForm} aria-busy={formState.submitting}>
          <div className="contact-form-heading">
            <span className="eyebrow"> / SEND A MESSAGE</span>
            <p>Use the form to start a conversation about meeting or working together.</p>
            {formState.errors && <p role="alert">We couldn’t send your message. Please check the form and try again.</p>}
          </div>
          <label className="contact-field">
            <span>Name</span>
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label className="contact-field">
            <span>Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              onInvalid={(event) => event.currentTarget.setCustomValidity('Enter valid email')}
              onChange={(event) => {
                const input = event.currentTarget
                input.setCustomValidity(input.validity.typeMismatch || input.validity.valueMissing ? 'Enter valid email' : '')
              }}
            />
          </label>
          <label className="contact-field">
            <span>Subject</span>
            <input name="subject" type="text" placeholder="What would you like to meet about?" required />
          </label>
          <label className="contact-field">
            <span>Message</span>
            <textarea name="message" rows={5} required />
          </label>
          <div className="contact-form-submit-row">
            <button type="submit" className="button button-primary" disabled={formState.submitting}>
              {formState.submitting ? 'Sending...' : 'Send message'} <ArrowUpRight size={16} />
            </button>
            {formState.succeeded && <span className="contact-form-success" role="status"><Check size={16} aria-hidden="true" /> Successfully sent</span>}
          </div>
        </form>
      </section>
    </>
  )
}
