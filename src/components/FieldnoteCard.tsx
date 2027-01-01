import type { ReactNode } from 'react'
import type { FieldnoteGraphic, Project } from '../data/types'
import './FieldnoteCard.css'

const graphics: Record<FieldnoteGraphic, ReactNode> = {
  macropad: (
    <>
      <rect x="30" y="20" width="260" height="140" rx="8" />
      <rect x="52" y="42" width="50" height="44" rx="4" />
      <rect x="114" y="42" width="50" height="44" rx="4" />
      <rect x="52" y="96" width="50" height="44" rx="4" />
      <rect x="114" y="96" width="50" height="44" rx="4" />
      <rect x="184" y="42" width="84" height="32" rx="2" />
      <path d="M194 54h44m-44 9h26" />
      <circle cx="226" cy="116" r="24" />
      <circle cx="226" cy="116" r="14" strokeDasharray="3 3" />
      <path d="M226 92v10" />
    </>
  ),
  filter: (
    <>
      <path d="M28 24v126h268M28 68h150v82" strokeOpacity=".24" />
      <path d="M28 56h108c29 0 42 12 64 38l92 52" strokeOpacity=".7" strokeWidth="1.8" />
      <circle cx="178" cy="68" r="4" fill="#161716" strokeOpacity=".8" />
    </>
  ),
  soil: (
    <>
      <rect x="82" y="28" width="46" height="36" rx="3" />
      <path d="M94 64v84m11-84v92m11-92v84M128 46h82" strokeOpacity=".5" />
      <rect x="210" y="28" width="76" height="36" rx="4" />
      <circle cx="230" cy="46" r="3" fill="currentColor" />
      <path d="M242 46h30M168 148h118" strokeOpacity=".35" />
      <rect x="180" y="114" width="16" height="34" />
      <rect x="210" y="96" width="16" height="52" />
      <rect x="240" y="122" width="16" height="26" />
      <rect x="270" y="106" width="16" height="42" />
    </>
  ),
  solar: (
    <>
      <path d="m48 118 48-76h108l-48 76z" />
      <path d="M72 80h108M122 42l-48 76m84-76-48 76" strokeOpacity=".4" />
      <path d="M164 134h20v-32h24v32h24v-32h14v32h28v-32h20" strokeOpacity=".75" strokeWidth="1.6" />
    </>
  ),
  rover: (
    <>
      <circle cx="176" cy="92" r="64" strokeOpacity=".28" />
      <circle cx="176" cy="92" r="42" strokeOpacity=".4" strokeDasharray="4 4" />
      <circle cx="176" cy="92" r="20" strokeOpacity=".55" />
      <path d="M100 92h152M176 16v152M176 92l28-28" strokeOpacity=".35" />
      <circle cx="204" cy="64" r="5" fill="#161716" strokeOpacity=".9" />
      <circle cx="204" cy="64" r="10" strokeOpacity=".5" />
    </>
  ),
  audio: (
    <>
      <rect x="64" y="114" width="22" height="32" rx="2" />
      <rect x="100" y="96" width="22" height="50" rx="2" />
      <rect x="136" y="74" width="22" height="72" rx="2" />
      <rect x="172" y="54" width="22" height="92" rx="2" />
      <rect x="208" y="34" width="22" height="112" rx="2" strokeDasharray="3 3" />
      <path d="M38 146h230" strokeOpacity=".4" />
      <path d="M38 96c20-34 40 34 60 0s40 34 60 0 40 34 60 0 40 34 50 0" strokeOpacity=".65" />
    </>
  ),
  tracking: (
    <>
      <path d="M48 134c50 0 48-70 110-70s54 54 108 32" strokeDasharray="5 5" strokeOpacity=".55" />
      <circle cx="48" cy="134" r="5" />
      <path d="M158 32c-14 0-24 10-24 24 0 18 24 40 24 40s24-22 24-40c0-14-10-24-24-24z" />
      <circle cx="158" cy="55" r="7" />
      <circle cx="266" cy="96" r="5" fill="currentColor" />
    </>
  ),
  drone: (
    <>
      <path d="m94 42 132 100M226 42 94 142" strokeWidth="2" />
      <rect x="142" y="74" width="36" height="36" rx="4" fill="#161716" />
      <circle cx="94" cy="42" r="24" strokeDasharray="4 3" />
      <circle cx="226" cy="42" r="24" strokeDasharray="4 3" />
      <circle cx="94" cy="142" r="24" strokeDasharray="4 3" />
      <circle cx="226" cy="142" r="24" strokeDasharray="4 3" />
    </>
  ),
  automation: (
    <>
      <path d="M102 62q58-50 116 0M122 76q38-36 76 0" strokeDasharray="3 3" />
      <rect x="96" y="88" width="128" height="58" rx="4" />
      <rect x="114" y="106" width="38" height="22" rx="11" />
      <circle cx="141" cy="117" r="7" fill="currentColor" />
      <rect x="168" y="106" width="38" height="22" rx="11" />
      <circle cx="179" cy="117" r="7" />
    </>
  ),
  'raspberry-pi': (
    <>
      <rect x="72" y="36" width="176" height="108" rx="6" />
      <rect x="128" y="66" width="64" height="52" rx="3" />
      <path d="M84 26v10m16-10v10m16-10v10m88-10v10m16-10v10m16-10v10M84 144v10m16-10v10m16-10v10m88-10v10m16-10v10m16-10v10" />
      <circle cx="160" cy="92" r="12" />
      <path d="M248 68h34v48h-34M38 92h34" strokeDasharray="4 4" />
      <circle cx="298" cy="92" r="8" />
    </>
  ),
  verilog: (
    <>
      <path d="M28 50h42l16 16v48L70 130H28zM126 50h42l16 16v48l-16 16h-42z" />
      <path d="M70 90h56m58 0h44m0-30h42v60h-42" />
      <path d="M28 150h32v-18m80 18h32v-18m70-72h30m-30 60h30" strokeDasharray="4 4" />
      <circle cx="224" cy="90" r="5" fill="currentColor" />
    </>
  ),
}

export function FieldnoteCard({ project }: { project: Project }) {
  const { fieldnote } = project

  return (
    <article className="fieldnote-card" aria-label={`Fieldnote ${fieldnote.number}: ${fieldnote.title}`}>
      <span className="fieldnote-index-bg" aria-hidden="true">{fieldnote.number}</span>
      <svg className="fieldnote-graphic" viewBox="0 0 320 180" fill="none" aria-hidden="true">
        {graphics[fieldnote.graphic]}
      </svg>
      <div className="fieldnote-card-top">
        <span className="fieldnote-meta"><strong>NP</strong> / FIELDNOTE {fieldnote.number}</span>
        <span className="fieldnote-meta">FIG. {fieldnote.number}</span>
      </div>
      <div className="fieldnote-card-bottom">
        <div className="fieldnote-card-content">
          <h2 className="fieldnote-card-title">{fieldnote.title}</h2>
          <p className="fieldnote-card-caption">{fieldnote.caption}</p>
        </div>
        <span className="fieldnote-card-arrow" aria-hidden="true">↗</span>
      </div>
    </article>
  )
}
