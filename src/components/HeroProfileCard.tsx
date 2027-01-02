import { useState, type CSSProperties } from 'react'
import './HeroProfileCard.css'

export interface HeroProfileCardProps {
  src?: string
  alt?: string
  label?: string
  className?: string
}

export function HeroProfileCard({
  src = '/images/profile.jpg',
  alt = 'Narayan Prasad portrait',
  label = 'HARDWARE × CODE',
  className = '',
}: HeroProfileCardProps) {
  const [failedImage, setFailedImage] = useState<{ src: string; failed: boolean } | null>(null)
  const imgFailed = failedImage?.src === src && failedImage.failed

  const blueprintGridStyle: CSSProperties = {
    backgroundImage:
      'linear-gradient(to right, rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.06) 1px, transparent 1px)',
    backgroundSize: '36px 36px',
  }

  return (
    <div
      style={blueprintGridStyle}
      className={`hero-profile-card${className ? ` ${className}` : ''}`}
    >
      <div className="hero-profile-card__label">{label}</div>
      <div className="hero-profile-card__tilt">
        <div className="hero-profile-card__photo-frame">
          {!imgFailed ? (
            <img
              src={src}
              alt={alt}
              onError={() => setFailedImage({ src, failed: true })}
              className="hero-profile-card__photo"
            />
          ) : (
            <div className="hero-profile-card__fallback" role="img" aria-label={`${alt} unavailable`}>
              <span>NP</span>
              <small>Pass photo via src prop</small>
            </div>
          )}
          <div className="hero-profile-card__vignette" aria-hidden="true" />
        </div>
      </div>
      <div className="hero-profile-card__badge" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="53" fill="none" stroke="currentColor" strokeWidth=".9" opacity=".32" />
          <circle cx="60" cy="60" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4.5" opacity=".65" />
          <text x="60" y="38" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="500" letterSpacing="1.8">ECE</text>
          <line x1="36" y1="47" x2="84" y2="47" stroke="currentColor" strokeWidth=".7" opacity=".35" />
          <text x="60" y="64" textAnchor="middle" fill="currentColor" fontSize="11.5" fontWeight="700" letterSpacing="2">VLSI</text>
          <line x1="36" y1="73" x2="84" y2="73" stroke="currentColor" strokeWidth=".7" opacity=".35" />
          <text x="60" y="89" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="500" letterSpacing="1.6">IoT</text>
        </svg>
      </div>
    </div>
  )
}
