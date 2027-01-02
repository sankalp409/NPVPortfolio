import { useEffect, useRef, useState, type CSSProperties, type Dispatch, type SetStateAction } from 'react'
import { Link } from 'react-router-dom'
import { interests } from '../data/interests'
import { projects } from '../data/projects'
import type { ExplorationDeckId, InterestCategory, Project } from '../data/types'
import './ExplorationSection.css'

type DeckId = ExplorationDeckId

type DeckDefinition = {
  id: DeckId
  category: InterestCategory
  number: string
  label: string
  speed: string
  baseDuration: number
  recordLabel: string
}

type Deck = DeckDefinition & {
  description: string
  topics: string[]
  projects: Project[]
}

const deckDefinitions: DeckDefinition[] = [
  { id: 'embedded', category: 'Embedded/IoT', number: '01', label: 'EMBEDDED & IOT', speed: '33 ⅓ RPM', baseDuration: 8, recordLabel: 'EMBEDDED & IOT' },
  { id: 'audio', category: 'Audio', number: '02', label: 'AUDIO', speed: '45 RPM', baseDuration: 8, recordLabel: 'AUDIO' },
  { id: 'robotics', category: 'Miscellaneous', number: '03', label: 'ROBOTICS & VLSI', speed: '78 RPM', baseDuration: 5.9, recordLabel: 'ROBOTICS & VLSI' },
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

function TurntableArt({ deck, pitch }: { deck: Deck; pitch: number }) {
  const spinDuration = (deck.baseDuration / (1 + pitch / 100)).toFixed(2)
  const plinthId = `plinth-${deck.id}`
  const sheenId = `sheen-${deck.id}`
  const dotPatternId = `dot-paper-${deck.id}`

  return (
    <svg viewBox="0 0 360 270" role="img" aria-label={`${deck.label} turntable illustration`}>
      <defs>
        <linearGradient id={plinthId} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#f5f5f5" />
        </linearGradient>
        <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff" stopOpacity=".14" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity=".12" />
        </linearGradient>
        {deck.id === 'robotics' && (
          <pattern id={dotPatternId} width="5" height="5" patternUnits="userSpaceOnUse">
            <rect width="5" height="5" fill="#e6e6e6" />
            <circle cx="1.2" cy="1.2" r=".55" fill="#b5b5b5" />
          </pattern>
        )}
      </defs>
      <rect width="360" height="270" rx="3" fill={`url(#${plinthId})`} />
      <rect x="7" y="7" width="346" height="256" rx="2" fill="none" stroke="#e5e5e5" />
      <g fill="#e5e5e5" stroke="#888" strokeWidth=".9">
        <circle cx="16" cy="16" r="2.5" /><circle cx="344" cy="16" r="2.5" />
        <circle cx="16" cy="254" r="2.5" /><circle cx="344" cy="254" r="2.5" />
      </g>
      <circle cx="142" cy="135" r="116" fill="#d4d4d4" stroke="#9a9a9a" strokeWidth="1.2" />
      <circle cx="142" cy="135" r="112" fill="none" stroke="#555" strokeWidth="1.5" strokeDasharray="1.3 4.8" opacity=".55" />
      <g
        className="exploration-vinyl-rotor"
        style={{ '--spin-duration': `${spinDuration}s` } as CSSProperties}
      >
        <circle cx="142" cy="135" r="108" fill="#0a0a0a" stroke="#232323" />
        <g fill="none" stroke="#292929" strokeWidth=".7">
          {[103, 96, 89, 82, 75, 68, 61, 54, 47, 41].map((radius) => (
            <circle key={radius} cx="142" cy="135" r={radius} />
          ))}
        </g>
        {deck.id === 'embedded' && (
          <g fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="1.1">
            <path d="M142 93V64l18-18m18 61 20-20h18m-28 48h32l10 10M142 177v29l-18 16m-18-57-20 20H68m28-50H64l-10-10" />
            <circle cx="160" cy="46" r="2" /><circle cx="216" cy="87" r="2" /><circle cx="230" cy="145" r="2" />
          </g>
        )}
        {deck.id === 'audio' && (
          <g fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth=".9">
            <circle cx="142" cy="135" r="72" strokeDasharray="18 8 6 10" />
            <path d="M80 86a78 78 0 0 1 124 0M204 184a78 78 0 0 1-124 0" />
          </g>
        )}
        {deck.id === 'robotics' && (
          <g fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="1">
            <path d="M98 63h14v-8h14v8h14v-8h14v8h14m-84 144q12-10 24 0t24 0t24 0t24 0" />
            <path d="M142 33v12m0 180v12M40 135h12m180 0h12" />
          </g>
        )}
        <circle cx="142" cy="135" r="108" fill={`url(#${sheenId})`} />
        <circle
          cx="142"
          cy="135"
          r="36"
          fill={deck.id === 'audio' ? '#111' : deck.id === 'robotics' ? `url(#${dotPatternId})` : '#f5f5f5'}
          stroke={deck.id === 'audio' ? '#fff' : '#111'}
          strokeWidth="1.2"
        />
        <circle cx="142" cy="135" r="32" fill="none" stroke={deck.id === 'audio' ? '#fff' : '#111'} opacity=".55" />
        <text x="142" y="118" textAnchor="middle" className="exploration-record-number">{deck.number}</text>
        <text
          x="142"
          y={deck.id === 'audio' ? '151' : '149'}
          textAnchor="middle"
          className={`exploration-record-label${deck.id === 'audio' ? ' exploration-record-label-light' : ''}`}
        >
          {deck.id === 'embedded' ? (
            <>
              EMBEDDED
              <tspan x="142" dy="9">&amp; IOT</tspan>
            </>
          ) : deck.id === 'robotics' ? (
            <>
              ROBOTICS
              <tspan x="142" dy="9">&amp; VLSI</tspan>
            </>
          ) : deck.recordLabel}
        </text>
      </g>
      <circle cx="142" cy="135" r="4.5" fill={deck.id === 'audio' ? '#fff' : '#111'} stroke={deck.id === 'audio' ? '#111' : '#c0c0c0'} />
      <circle cx="142" cy="135" r="1.6" fill={deck.id === 'audio' ? '#111' : '#fff'} />
      <g transform="translate(298 68)">
        <circle r="21" fill="#e6e6e6" stroke="#8c8c8c" strokeWidth="1.2" />
        <circle r="17" fill="none" stroke="#b8b8b8" strokeWidth=".8" />
        <g transform="translate(0 114)">
          <rect x="-8" y="-3" width="16" height="6" rx="1" fill="#dedede" stroke="#666" />
          <rect x="-4" y="-5" width="8" height="3" fill="#b5b5b5" />
        </g>
        <g className="exploration-tonearm">
          <rect x="-2.5" y="-14" width="5" height="14" fill="#525252" />
          <rect x="-10" y="-30" width="20" height="16" rx="2" fill="#262626" stroke="#111" strokeWidth=".8" />
          <line x1="-10" y1="-22" x2="10" y2="-22" stroke="#525252" strokeWidth=".8" />
          <path d="M0 10v112l-6 12" fill="none" stroke="#222" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-.8 10v112l-5.8 11" fill="none" stroke="#6e6e6e" strokeWidth=".8" strokeLinecap="round" />
          <g transform="translate(-6 140) rotate(18)">
            <rect x="-5" y="-9" width="10" height="18" rx="1" fill="#111" />
            <line x1="-2.5" y1="-4" x2="2.5" y2="-4" stroke="#e5e5e5" strokeWidth=".8" />
            <circle cy="8" r="1.4" fill="#fff" />
          </g>
          <circle r="13" fill="#111" stroke="#3a3a3a" />
          <circle r="9" fill="none" stroke="#737373" />
          <circle r="2.2" fill="#d4d4d4" />
        </g>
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
          <button type="button" onClick={() => document.getElementById('exploration-console')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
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

export function ExplorationSection({
  activeDecks,
  setActiveDecks,
}: {
  activeDecks: DeckId[]
  setActiveDecks: Dispatch<SetStateAction<DeckId[]>>
}) {
  const [pitchValues, setPitchValues] = useState<Record<DeckId, number>>({ embedded: 0, audio: 0, robotics: 0 })
  const scrollTarget = useRef<DeckId | null>(null)
  const projectBlocks = useRef<Partial<Record<DeckId, HTMLDivElement | null>>>({})

  useEffect(() => {
    const target = scrollTarget.current
    if (target) {
      projectBlocks.current[target]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      scrollTarget.current = null
    }
  }, [activeDecks])

  const toggleDeck = (id: DeckId, scrollToProjects = false) => {
    setActiveDecks((current) => {
      if (current.includes(id)) return current.filter((activeId) => activeId !== id)
      if (scrollToProjects) scrollTarget.current = id
      return [...current, id]
    })
  }

  const toggleAllDecks = () => {
    if (activeDecks.length === decks.length) {
      setActiveDecks([])
      return
    }
    setActiveDecks(decks.map((deck) => deck.id))
  }

  const setDeckPitch = (id: DeckId, pitch: number) => {
    setPitchValues((current) => ({ ...current, [id]: pitch }))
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
            {activeDecks.length} / {decks.length} DECKS
          </span>
          <button
            type="button"
            className={`exploration-run-all${allPlaying ? ' is-all-playing' : ''}`}
            onClick={toggleAllDecks}
            aria-pressed={allPlaying}
          >
            {allPlaying ? '[ ■ STOP ALL ]' : '[ ▶ RUN ALL ]'}
          </button>
        </div>
      </header>

      <div className="exploration-console-showcase" id="exploration-console">
        <div className="exploration-console-surface">
          <div className="exploration-deck-grid">
            {decks.map((deck) => {
              const isPlaying = activeDecks.includes(deck.id)
              const pitch = pitchValues[deck.id]
              return (
                <article className={`exploration-deck-card${isPlaying ? ' is-playing' : ''}`} data-deck={deck.id} key={deck.id}>
                  <div className="exploration-mobile-shelf">
                    <div className="exploration-turntable-anchor">
                      <div className="exploration-plinth">
                        <button
                          type="button"
                          className="exploration-turntable-stage"
                          onClick={() => toggleDeck(deck.id, true)}
                          aria-pressed={isPlaying}
                          aria-label={`Start or stop Deck ${deck.number} ${deck.label} turntable`}
                        >
                          <TurntableArt deck={deck} pitch={pitch} />
                        </button>
                        <div className="exploration-control-strip">
                          <div className="exploration-strip-left">
                            <button type="button" onClick={() => toggleDeck(deck.id)}>
                              {isPlaying ? '■ STOP' : '▶ START'}
                            </button>
                            <span className="exploration-status-led" aria-hidden="true" />
                          </div>
                          <div className="exploration-strip-right">
                            <span className="exploration-spec-readout">NPV-TT{deck.number} · {deck.speed}</span>
                            <label className="exploration-pitch-wrap" title="Pitch control (-8% to +8%)">
                              <span className="sr-only">Pitch control for Deck {deck.number}</span>
                              <input
                                type="range"
                                min="-8"
                                max="8"
                                step="1"
                                value={pitch}
                                aria-label={`Pitch slider for Deck ${deck.number}`}
                                onChange={(event) => setDeckPitch(deck.id, Number(event.currentTarget.value))}
                              />
                              <span className="exploration-pitch-value">{pitch > 0 ? '+' : ''}{pitch}%</span>
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="exploration-plinth-bevel" aria-hidden="true" />
                      <div className="exploration-isolation-feet" aria-hidden="true">
                        <span><i /><i /></span><span><i /><i /></span>
                      </div>
                    </div>
                  </div>
                  <div className="exploration-mobile-shelf-edge" aria-hidden="true" />
                </article>
              )
            })}
          </div>
        </div>
        <div className="exploration-console-edge" aria-hidden="true" />
      </div>

      <div className="exploration-meta-grid">
        {decks.map((deck) => {
          const isPlaying = activeDecks.includes(deck.id)
          return (
            <article className={`exploration-meta-card${isPlaying ? ' is-playing' : ''}`} key={deck.id}>
              <div className="exploration-meta-top">
                <h3>{deck.number} / {deck.label}</h3>
                <span>{isPlaying ? 'PLAYING' : 'STANDBY'} · {deck.projects.length}</span>
              </div>
              <p>{deck.description}</p>
              <div className="exploration-meta-tags">
                {deck.topics.map((topic) => <span key={topic}>{topic}</span>)}
              </div>
            </article>
          )
        })}
      </div>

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

    </section>
  )
}
