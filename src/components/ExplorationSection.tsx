import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { interests } from '../data/interests'
import { projects } from '../data/projects'
import type { InterestCategory, Project } from '../data/types'
import './ExplorationSection.css'

type DeckId = 'embedded' | 'audio' | 'robotics'

type DeckDefinition = {
  id: DeckId
  category: InterestCategory
  number: string
  label: string
  speed: string
  recordLabel: string
}

type Deck = DeckDefinition & {
  description: string
  topics: string[]
  projects: Project[]
}

const deckDefinitions: DeckDefinition[] = [
  { id: 'embedded', category: 'Embedded/IoT', number: '01', label: 'EMBEDDED & IOT', speed: '33⅓ RPM', recordLabel: 'EMBEDDED & IOT' },
  { id: 'audio', category: 'Audio', number: '02', label: 'AUDIO', speed: '33⅓ RPM', recordLabel: 'ANALOG' },
  { id: 'robotics', category: 'Miscellaneous', number: '03', label: 'ROBOTICS & VLSI', speed: '45 RPM', recordLabel: 'ROBOTICS & VLSI' },
]

function getInterest(category: InterestCategory) {
  const interest = interests.find((item) => item.title === category)
  if (!interest) throw new Error(`Missing exploration category: ${category}`)
  return interest
}

const decks: Deck[] = deckDefinitions.map((definition) => {
  const interest = getInterest(definition.category)
  return {
    ...definition,
    description: interest.description,
    topics: interest.topics,
    projects: projects.filter((project) => project.interestCategory === definition.category),
  }
})

function TurntableArt({ deck }: { deck: Deck }) {
  return (
    <svg viewBox="0 0 320 320" role="img" aria-label={`${deck.label} turntable illustration`}>
      <rect x="10" y="10" width="300" height="300" fill="none" stroke="#e0e0e0" />
      <g fill="#f2f2f2" stroke="#666">
        <circle cx="19" cy="19" r="3" />
        <circle cx="301" cy="19" r="3" />
        <circle cx="19" cy="301" r="3" />
        <circle cx="301" cy="301" r="3" />
      </g>
      <circle cx="140" cy="162" r="120" fill="#ececec" stroke="#999" strokeWidth="1.2" />
      <circle cx="140" cy="162" r="115.5" fill="none" stroke="#555" strokeWidth="1.6" strokeDasharray="1.3 5.2" opacity=".5" />
      <g className="exploration-vinyl-rotor">
        <circle cx="140" cy="162" r="110" fill="#111" stroke="#282828" />
        <g fill="none" stroke="#333" strokeWidth=".75">
          {[104, 97, 90, 83, 76, 69, 62, 55, 49].map((radius) => (
            <circle key={radius} cx="140" cy="162" r={radius} />
          ))}
        </g>
        {deck.id === 'embedded' && (
          <g fill="none" stroke="#fff" strokeOpacity=".24" strokeWidth="1.1">
            <path d="M140 116V86l20-20V55M172 130l22-22h19M186 162h32l11 11M140 208v30l-20 18M105 194l-22 22H66M94 162H63l-12-12M110 128l-22-22V91" />
            <circle cx="160" cy="55" r="2" /><circle cx="213" cy="108" r="2" /><circle cx="229" cy="173" r="2" />
          </g>
        )}
        {deck.id === 'audio' && (
          <circle cx="140" cy="162" r="110" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="14" strokeDasharray="35 150" />
        )}
        {deck.id === 'robotics' && (
          <g fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="1.1">
            <path d="M94 86h16V76h16v10h16V76h16v10h18M92 238q12-12 24 0t24 0t24 0t24 0" />
            <path d="M140 54v12m0 192v12M32 162h12m192 0h12" />
          </g>
        )}
        <circle cx="140" cy="162" r="41" fill={deck.id === 'audio' ? '#111' : '#f7f7f7'} stroke={deck.id === 'audio' ? '#fff' : '#111'} />
        <circle cx="140" cy="162" r="36" fill="none" stroke={deck.id === 'audio' ? '#fff' : '#111'} opacity=".55" />
        <text x="140" y="146" textAnchor="middle" className="exploration-record-number">{deck.number}</text>
        <text x="140" y="177" textAnchor="middle" className={`exploration-record-label${deck.id === 'audio' ? ' exploration-record-label-light' : ''}`}>
          {deck.recordLabel}
        </text>
      </g>
      <circle cx="140" cy="162" r="4.5" fill="#111" />
      <circle cx="140" cy="162" r="1.8" fill="#fff" />
      <rect x="265" y="210" width="14" height="9" fill="#e5e5e5" stroke="#555" />
      <g className="exploration-tonearm">
        <line x1="272" y1="54" x2="272" y2="27" stroke="#4a4a4a" strokeWidth="3.2" />
        <rect x="264" y="23" width="16" height="12" fill="#2b2b2b" stroke="#111" />
        <line x1="272" y1="54" x2="272" y2="203" stroke="#333" strokeWidth="2.7" />
        <rect x="266" y="201" width="12" height="18" fill="#111" />
        <line x1="269" y1="206" x2="275" y2="206" stroke="#cfcfcf" strokeWidth=".8" />
        <line x1="269" y1="211" x2="275" y2="211" stroke="#cfcfcf" strokeWidth=".8" />
        <circle cx="272" cy="54" r="14" fill="#e8e8e8" stroke="#333" strokeWidth="1.2" />
        <circle cx="272" cy="54" r="7.5" fill="#222" stroke="#111" />
        <circle cx="272" cy="54" r="2.2" fill="#fff" />
      </g>
    </svg>
  )
}

function ProjectBlock({
  deck,
  onStop,
  blockRef,
}: {
  deck: Deck
  onStop: () => void
  blockRef: (element: HTMLDivElement | null) => void
}) {
  return (
    <div className="exploration-project-block" id={`exploration-block-${deck.id}`} ref={blockRef}>
      <header className="exploration-block-header">
        <div className="exploration-block-title">
          <span className="exploration-mini-vinyl" aria-hidden="true" />
          <h3>NOW PLAYING · DECK {deck.number} / {deck.label}</h3>
        </div>
        <div className="exploration-block-actions">
          <span className="exploration-block-count">{deck.projects.length} PROJECTS</span>
          <button type="button" onClick={() => document.getElementById('exploration-decks')?.scrollIntoView({ behavior: 'smooth' })}>
            ↑ BACK TO DECKS
          </button>
          <button type="button" onClick={onStop}>[ × STOP ]</button>
        </div>
      </header>
      <ol className="exploration-track-list">
        {deck.projects.map((project, index) => (
          <li key={project.id}>
            <Link className="exploration-track-row" to={`/projects/${project.slug}`}>
              <span className="exploration-track-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="exploration-track-main">
                <h4>{project.title}</h4>
                <p>{project.shortDescription}</p>
                <div className="exploration-track-tags">
                  {project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>
              <div className="exploration-track-right">
                <div className="exploration-track-badges">
                  <span className="exploration-status-badge">{project.status ?? project.category}</span>
                  <span className="exploration-era-badge">{project.year ?? '—'}</span>
                </div>
                <span className="exploration-read-note">READ PROJECT →</span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function ExplorationSection() {
  const [activeDecks, setActiveDecks] = useState<DeckId[]>([])
  const scrollTarget = useRef<DeckId | null>(null)
  const projectBlocks = useRef<Partial<Record<DeckId, HTMLDivElement | null>>>({})

  useEffect(() => {
    const target = scrollTarget.current
    if (target) {
      projectBlocks.current[target]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      scrollTarget.current = null
    }
  }, [activeDecks])

  const toggleDeck = (id: DeckId) => {
    setActiveDecks((current) => {
      if (current.includes(id)) return current.filter((activeId) => activeId !== id)
      scrollTarget.current = id
      return [...current, id]
    })
  }

  const toggleAllDecks = () => {
    if (activeDecks.length === decks.length) {
      setActiveDecks([])
      return
    }
    scrollTarget.current = decks[0].id
    setActiveDecks(decks.map((deck) => deck.id))
  }

  const allPlaying = activeDecks.length === decks.length

  return (
    <section className="exploration-section" aria-labelledby="exploration-title">
      <span className="exploration-corner exploration-corner-tl" aria-hidden="true" />
      <span className="exploration-corner exploration-corner-tr" aria-hidden="true" />
      <span className="exploration-corner exploration-corner-bl" aria-hidden="true" />
      <span className="exploration-corner exploration-corner-br" aria-hidden="true" />

      <header className="exploration-header">
        <div className="exploration-header-copy">
          <h2 id="exploration-title">AREAS OF EXPLORATION</h2>
          <p className="exploration-subtitle">SELECT A DECK TO LOAD ITS PROJECTS</p>
        </div>
        <div className="exploration-controls">
          <span className="exploration-active-pill" aria-live="polite">
            {activeDecks.length} / {decks.length} DECKS SPINNING
          </span>
          <button
            type="button"
            className={`exploration-run-all${allPlaying ? ' is-all-playing' : ''}`}
            onClick={toggleAllDecks}
            aria-pressed={allPlaying}
          >
            {allPlaying ? '■ STOP ALL' : 'RUN ALL'}
          </button>
        </div>
      </header>

      <div className="exploration-deck-grid" id="exploration-decks">
        {decks.map((deck) => {
          const isPlaying = activeDecks.includes(deck.id)
          return (
            <article className={`exploration-deck-card${isPlaying ? ' is-playing' : ''}`} data-deck={deck.id} key={deck.id}>
              <div className="exploration-plinth">
                <button
                  type="button"
                  className="exploration-turntable-stage"
                  onClick={() => toggleDeck(deck.id)}
                  aria-pressed={isPlaying}
                  aria-label={`${isPlaying ? 'Stop' : 'Start'} ${deck.label} turntable`}
                >
                  <TurntableArt deck={deck} />
                </button>
                <div className="exploration-control-strip">
                  <div className="exploration-strip-left">
                    <button type="button" onClick={() => toggleDeck(deck.id)}>
                      {isPlaying ? '■ STOP' : '▶ START'}
                    </button>
                    <span className="exploration-status-led" aria-hidden="true" />
                  </div>
                  <div className="exploration-strip-right">
                    <span>NP-TT{deck.number} · {deck.speed}</span>
                    <span className="exploration-pitch-slider" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <div className="exploration-deck-info">
                <div className="exploration-deck-meta">
                  <h3>{deck.number} / {deck.label}</h3>
                  <span>{deck.projects.length} PROJECTS</span>
                </div>
                <p className="exploration-deck-description">{deck.description}</p>
                <div className="exploration-tags">
                  {deck.topics.map((topic) => <span key={topic}>{topic}</span>)}
                </div>
                <div className="exploration-deck-footer">
                  <button type="button" onClick={() => toggleDeck(deck.id)}>
                    {isPlaying ? 'Playing · Stop ×' : <>Explore work <ArrowUpRight size={14} /></>}
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {activeDecks.length === 0 && (
        <p className="exploration-whisper">
          Click any white turntable deck above to spin it and load its projects below.
        </p>
      )}

      {activeDecks.length > 0 && (
        <div className="exploration-project-stack" aria-live="polite">
          {activeDecks.map((id) => {
            const deck = decks.find((item) => item.id === id)
            if (!deck) return null
            return (
              <ProjectBlock
                key={deck.id}
                deck={deck}
                onStop={() => toggleDeck(deck.id)}
                blockRef={(element) => { projectBlocks.current[deck.id] = element }}
              />
            )
          })}
        </div>
      )}

      <footer className="exploration-footer">
        <span>TOTAL ARCHIVE: {projects.length} PROJECTS · {decks.length} WHITE TURNTABLE DECKS</span>
        <Link to="/projects">BROWSE ALL PROJECTS <ArrowUpRight size={14} /></Link>
      </footer>
    </section>
  )
}
