import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

interface VisualImage {
  src: string
  alt: string
  available?: boolean
}

export function ProjectVisual({ number, title, compact = false, image }: { number: string; title: string; compact?: boolean; image?: VisualImage }) {
  const [imageFailed, setImageFailed] = useState(false)
  const visibleImage = image?.available && !imageFailed ? image : undefined
  return (
    <div className={`project-visual${compact ? ' compact' : ''}`} aria-label={visibleImage ? `Project image for ${title}` : `Abstract technical artwork for ${title}`} role="img">
      <div className="visual-topline"><span>NP / FIELDNOTE {number}</span><span>FIG. {number}</span></div>
      {visibleImage ? <img className="visual-photo" src={visibleImage.src} alt={visibleImage.alt} onError={() => setImageFailed(true)} /> : (
        <>
          <svg className="visual-circuit" viewBox="0 0 640 360" aria-hidden="true">
            <path d="M12 82h152v52h84v-32h80v84h74v-52h104v70h122" />
            <path d="M0 238h104v-46h74v90h86v-44h58v-66h76v98h72v-54h170" />
            <path d="M126 12v52h82v32m234-84v68h88v40m-279 154v54m164-65v62m143-58v-64" />
            <circle cx="164" cy="82" r="7" /><circle cx="320" cy="186" r="7" /><circle cx="506" cy="134" r="7" />
            <circle cx="104" cy="238" r="7" /><circle cx="474" cy="240" r="7" />
            <rect x="250" y="126" width="72" height="62" rx="1" />
            <rect x="382" y="112" width="42" height="34" rx="1" />
          </svg>
          <span className="visual-ghost">{number}</span>
        </>
      )}
      <span className="visual-title">{title}</span>
      <span className="visual-coordinates">{visibleImage ? 'LOCAL PROJECT IMAGE' : 'FIG 01 — CONCEPTUAL / NO PROJECT PHOTOGRAPH'}</span>
      <span className="visual-open"><ArrowUpRight size={17} /></span>
    </div>
  )
}
