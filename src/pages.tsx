import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useForm } from '@formspree/react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, ExternalLink, MapPin, Search } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ProjectCard } from './components/ProjectCard'
import { ProjectVisual } from './components/ProjectVisual'
import { UpdateList } from './components/UpdateList'
import { achievements } from './data/achievements'
import { interests } from './data/interests'
import { profile } from './data/profile'
import { projects } from './data/projects'
import { skills } from './data/skills'
import type { Project, UpdateCategory } from './data/types'
import { updates } from './data/updates'
import { sortUpdatesNewestFirst } from './data/utils'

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

function SectionHeading({ index, eyebrow, title, inverse = false }: { index: string; eyebrow: string; title: ReactNode; inverse?: boolean }) {
  return (
    <div className={`section-heading${inverse ? ' inverse' : ''}`}>
      <div className="section-index">{index} <span>—</span> {eyebrow}</div>
      <h2>{title}</h2>
    </div>
  )
}

function ResumeControl({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`button button-outline${compact ? ' button-small' : ''}`} href={profile.contact.resumePath} download="Narayan-Prasad-Resume.pdf" title="Download Narayan Prasad's résumé PDF.">
      {compact ? 'Download PDF' : 'Download resume'} <ArrowDown size={15} />
    </a>
  )
}

function ContactCallout() {
  return (
    <section className="contact-callout">
      <div className="callout-index">OPEN TO IDEAS / COLLABORATION</div>
      <h2>Have an interesting problem?<br /><em>Let’s build something.</em></h2>
      <p>For project, research, or engineering conversations, visit the contact page.</p>
      <Link to="/contact" className="button button-light">Start a conversation <ArrowUpRight size={16} /></Link>
      <div className="callout-mark">NP<span> / 01</span></div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <PageMeta title="Engineering Portfolio" description="Narayan Prasad — Electronics and embedded systems engineering portfolio. Explore hardware, firmware, IoT, and research projects." />
      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow hero-label"><span className="live-dot" /> ELECTRONICS ENGINEERING / EMBEDDED SYSTEMS / IoT</div>
            <h1>NARAYAN<br /><span>PRASAD</span></h1>
            <p className="hero-statement">I build systems where<br /><span>hardware meets software.</span></p>
            <p className="hero-description">{profile.introduction}</p>
            <div className="hero-actions">
              <Link to="/projects" className="button button-primary">Explore projects <ArrowUpRight size={16} /></Link>
              <Link to="/updates" className="button button-outline">Latest updates <ArrowRight size={16} /></Link>
              <Link to="/about" className="button button-outline">About me <ArrowUpRight size={16} /></Link>
              <ResumeControl />
            </div>
          </div>
          <div className="hero-art-wrap">
            <div className="hero-art">
              <span className="hero-art-label">SYSTEM / 001</span>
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
                    <strong>NP</strong>
                    <span>ADD PROFILE PHOTO</span>
                  </div>
                )}
              </div>
              <div className="hero-coordinates"><span>GREATER NOIDA</span><span>INDIA / ECE</span></div>
              <div className="hero-art-footer"><span>FIELD NOTES / HARDWARE × CODE</span><span>ECE / VLSI</span></div>
              <div className="hero-orbit"><span>ECE</span><span>VLSI</span><span>IoT</span></div>
            </div>
            <div className="hero-caption"><span>FIG. 01</span><span>Signal / system / physical world</span></div>
          </div>
        </div>
        <div className="hero-bottomline">
          <span><MapPin size={14} /> {profile.location}</span>
          <span>{profile.education.degree} — ECE / VLSI DESIGN & EMBEDDED SYSTEMS</span>
          <span>2024—2028</span>
        </div>
      </section>
      <section className="section section-paper section-interests">
        <div className="section-inner">
          <SectionHeading index="01" eyebrow="TECHNICAL INTERESTS" title={<>Areas of EXPLORATION</>} />
          <div className="interest-heading-divider" aria-hidden="true" />
          <div className="interest-grid">{interests.map((interest, index) => (
            <Link
              className="interest-block interest-card-link"
              key={interest.title}
              to={`/projects?interest=${encodeURIComponent(interest.title)}#project-results`}
              aria-label={`View ${interest.title} projects`}
            >
              <div className={`interest-visual${interest.title === 'Embedded/IoT' ? ' interest-visual-iot' : interest.title === 'Audio' ? ' interest-visual-audio-card' : interest.title === 'Miscellaneous' ? ' interest-visual-case' : ''}`}>
                {interest.title === 'Audio' ? (
                  <>
                    <span className="interest-vinyl-audio-shine" aria-hidden="true" />
                    <div className="interest-vinyl interest-vinyl-audio" aria-hidden="true">
                      <svg className="interest-vinyl-audio-label" viewBox="0 0 260 260">
                        <defs><path id="audio-vinyl-arc" d="M 64 94.4 A 75 75 0 0 1 196 94.4" /></defs>
                        <text><textPath href="#audio-vinyl-arc" startOffset="50%" textAnchor="middle">AUDIO</textPath></text>
                      </svg>
                    </div>
                  </>
                ) : interest.title === 'Embedded/IoT' ? (
                  <div className="iot-board" aria-hidden="true">
                    <svg className="iot-circuit-art" viewBox="0 0 300 300">
                      <g className="iot-traces">
                        <path d="M86 62V34H72V0" /><path d="M108 62V18H106V0" />
                        <path d="M130 62V0" /><path className="iot-trace-accent" d="M152 62V28H160V0" />
                        <path d="M176 62V18H190V0" /><path className="iot-trace-accent" d="M208 62V42H220V0" />
                        <path d="M86 238V266H72V300" /><path d="M108 238V282H106V300" />
                        <path d="M130 238V300" /><path className="iot-trace-accent" d="M152 238V272H160V300" />
                        <path d="M176 238V282H190V300" /><path className="iot-trace-accent" d="M208 238V258H220V300" />
                        <path d="M62 88H32V70H0" /><path d="M62 112H18V110H0" />
                        <path className="iot-trace-accent" d="M62 136H0" /><path d="M62 160H28V170H0" />
                        <path d="M62 184H40V205H0" /><path className="iot-trace-accent" d="M62 212H22V230H0" />
                        <path d="M238 88H268V70H300" /><path d="M238 112H282V110H300" />
                        <path className="iot-trace-accent" d="M238 136H300" /><path d="M238 160H272V170H300" />
                        <path d="M238 184H260V205H300" /><path className="iot-trace-accent" d="M238 212H278V230H300" />
                      </g>
                      <g className="iot-chip-pins">
                        <rect x="76" y="53" width="6" height="10" /><rect x="92" y="53" width="6" height="10" />
                        <rect x="108" y="53" width="6" height="10" /><rect x="124" y="53" width="6" height="10" />
                        <rect x="140" y="53" width="6" height="10" /><rect x="156" y="53" width="6" height="10" />
                        <rect x="172" y="53" width="6" height="10" /><rect x="188" y="53" width="6" height="10" />
                        <rect x="204" y="53" width="6" height="10" /><rect x="220" y="53" width="6" height="10" />
                        <rect x="76" y="237" width="6" height="10" /><rect x="92" y="237" width="6" height="10" />
                        <rect x="108" y="237" width="6" height="10" /><rect x="124" y="237" width="6" height="10" />
                        <rect x="140" y="237" width="6" height="10" /><rect x="156" y="237" width="6" height="10" />
                        <rect x="172" y="237" width="6" height="10" /><rect x="188" y="237" width="6" height="10" />
                        <rect x="204" y="237" width="6" height="10" /><rect x="220" y="237" width="6" height="10" />
                        <rect x="53" y="76" width="10" height="6" /><rect x="53" y="92" width="10" height="6" />
                        <rect x="53" y="108" width="10" height="6" /><rect x="53" y="124" width="10" height="6" />
                        <rect x="53" y="140" width="10" height="6" /><rect x="53" y="156" width="10" height="6" />
                        <rect x="53" y="172" width="10" height="6" /><rect x="53" y="188" width="10" height="6" />
                        <rect x="53" y="204" width="10" height="6" /><rect x="53" y="220" width="10" height="6" />
                        <rect x="237" y="76" width="10" height="6" /><rect x="237" y="92" width="10" height="6" />
                        <rect x="237" y="108" width="10" height="6" /><rect x="237" y="124" width="10" height="6" />
                        <rect x="237" y="140" width="10" height="6" /><rect x="237" y="156" width="10" height="6" />
                        <rect x="237" y="172" width="10" height="6" /><rect x="237" y="188" width="10" height="6" />
                        <rect x="237" y="204" width="10" height="6" /><rect x="237" y="220" width="10" height="6" />
                      </g>
                      <g className="iot-components">
                        <circle cx="31" cy="42" r="4" /><circle cx="268" cy="43" r="4" />
                        <circle cx="37" cy="260" r="3" /><circle cx="263" cy="259" r="3" />
                        <rect x="14" y="146" width="12" height="7" /><rect x="274" y="145" width="12" height="7" />
                        <rect x="143" y="13" width="14" height="7" /><rect x="143" y="280" width="14" height="7" />
                      </g>
                      <g className="iot-current">
                        <path d="M86 62V34H72V0" /><path d="M130 62V0" />
                        <path d="M176 62V18H190V0" /><path d="M208 62V42H220V0" />
                        <path d="M86 238V266H72V300" /><path d="M130 238V300" />
                        <path d="M176 238V282H190V300" /><path d="M208 238V258H220V300" />
                        <path d="M62 88H32V70H0" /><path d="M62 136H0" />
                        <path d="M62 184H40V205H0" /><path d="M62 212H22V230H0" />
                        <path d="M238 88H268V70H300" /><path d="M238 136H300" />
                        <path d="M238 184H260V205H300" /><path d="M238 212H278V230H300" />
                      </g>
                    </svg>
                    <div className="iot-chip">
                      <div className="iot-chip-face">
                        <span>Embedded</span>
                        <strong>&amp; IOT</strong>
                      </div>
                      <i />
                    </div>
                  </div>
                ) : interest.title === 'Miscellaneous' ? (
                  <div className="misc-case" aria-hidden="true">
                    <svg className="misc-case-art misc-case-closed" viewBox="0 0 368 368">
                      <defs>
                        <linearGradient id="case-background" x1="0" y1="0" x2="1" y2="1">
                          <stop stopColor="#111b2b" />
                          <stop offset="1" stopColor="#080f1c" />
                        </linearGradient>
                        <linearGradient id="case-shell" x1="0" y1="0" x2="1" y2="1">
                          <stop stopColor="#91a9ad" />
                          <stop offset=".48" stopColor="#526d77" />
                          <stop offset="1" stopColor="#344c58" />
                        </linearGradient>
                        <linearGradient id="case-panel" x1="0" y1="0" x2="0" y2="1">
                          <stop stopColor="#829da1" />
                          <stop offset="1" stopColor="#637d85" />
                        </linearGradient>
                        <linearGradient id="case-hardware" x1="0" y1="0" x2="0" y2="1">
                          <stop stopColor="#a5b9b9" />
                          <stop offset=".5" stopColor="#607b83" />
                          <stop offset="1" stopColor="#394f5a" />
                        </linearGradient>
                        <filter id="case-shadow" x="-.1" y="-.1" width="1.2" height="1.3">
                          <feGaussianBlur in="SourceAlpha" stdDeviation="7" />
                          <feOffset dy="7" />
                          <feComponentTransfer><feFuncA type="linear" slope=".45" /></feComponentTransfer>
                          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
                        </filter>
                      </defs>
                      <rect width="368" height="368" fill="url(#case-background)" />
                      <g transform="scale(.666667 1)">
                      <path d="M72 33H480Q504 33 504 57V309Q504 334 480 334H72Q47 334 47 309V58Q47 33 72 33Z" fill="url(#case-shell)" stroke="#b3c5c6" strokeWidth="3" filter="url(#case-shadow)" />
                      <path d="M70 43H482Q493 43 493 55V311Q493 324 480 324H72Q58 324 58 311V56Q58 43 70 43Z" fill="#435e68" stroke="#263c47" strokeWidth="4" />
                      <path d="M75 51H477V316H75Q67 316 67 307V60Q67 51 75 51Z" fill="url(#case-panel)" stroke="#a3b8b8" strokeWidth="2" />
                      <path d="M78 56H474V160H78Z" fill="#799399" />
                      <path d="M78 208H474V311H78Z" fill="#6c858c" />
                      <path d="M78 160H474V208H78Z" fill="#415b65" stroke="#263e49" strokeWidth="3" />
                      <path d="M78 164H474M78 204H474" stroke="#a9babb" strokeWidth="1.5" opacity=".8" />
                      <path d="M67 93L88 113V244L67 264M485 93L464 113V244L485 264" fill="#607b83" stroke="#2d4550" strokeWidth="3" />
                      <path d="M74 59H478M74 308H478" stroke="#c0ceca" strokeWidth="1" opacity=".56" />
                      <text x="276" y="184" dominantBaseline="middle" textLength="300" lengthAdjust="spacingAndGlyphs" fill="#f3f1e8" fontFamily="Arial, sans-serif" fontSize="30" fontWeight="700" letterSpacing="1.2" textAnchor="middle">MISCELLANEOUS</text>
                      <g fill="url(#case-hardware)" stroke="#293f4a" strokeWidth="3">
                        <path d="M108 35L119 22H177L187 35V58L174 69H120L108 58Z" />
                        <path d="M367 35L377 22H435L446 35V58L434 69H380L367 58Z" />
                        <path d="M108 308H187V332L176 345H120L108 333Z" />
                        <path d="M367 308H446V333L434 345H378L367 332Z" />
                      </g>
                      <g fill="none" stroke="#263c47" strokeWidth="3">
                        <path d="M122 24V52H173V24M122 41H173M381 24V52H432V24M381 41H432" />
                        <path d="M115 315H180V333M374 315H439V333" />
                      </g>
                      <g fill="#b9c9c4" opacity=".78">
                        <circle cx="72" cy="72" r="3" /><circle cx="480" cy="72" r="3" />
                        <circle cx="72" cy="296" r="3" /><circle cx="480" cy="296" r="3" />
                      </g>
                      </g>
                    </svg>
                    <svg className="misc-case-open" viewBox="0 0 368 368">
                      <defs>
                        <linearGradient id="open-case-shell" x1="0" y1="0" x2="1" y2="1">
                          <stop stopColor="#829da2" />
                          <stop offset=".52" stopColor="#465f69" />
                          <stop offset="1" stopColor="#263c48" />
                        </linearGradient>
                        <linearGradient id="open-case-lid" x1="0" y1="0" x2="0" y2="1">
                          <stop stopColor="#769198" />
                          <stop offset="1" stopColor="#465f6c" />
                        </linearGradient>
                        <pattern id="open-case-holes" width="7" height="7" patternUnits="userSpaceOnUse">
                          <circle cx="2" cy="2" r="1.15" fill="#58646a" />
                        </pattern>
                      </defs>
                      <rect width="368" height="368" fill="#0d1725" />
                      <g className="misc-case-open-body">
                        <path d="M59 91H310Q330 91 330 112V330Q330 351 309 351H59Q39 351 39 330V112Q39 91 59 91Z" fill="url(#open-case-shell)" stroke="#a9bec0" strokeWidth="3" />
                        <rect x="47" y="99" width="275" height="244" rx="10" fill="#263d49" stroke="#1b2b37" strokeWidth="4" />
                        <rect x="53" y="105" width="263" height="232" rx="6" fill="#536d77" stroke="#829ba0" strokeWidth="1.5" />
                        <g fill="#3c545f" stroke="#202f3b" strokeWidth="2">
                          <rect x="56" y="108" width="139" height="143" rx="3" />
                          <rect x="201" y="108" width="111" height="51" rx="3" />
                          <rect x="201" y="164" width="55" height="50" rx="3" />
                          <rect x="260" y="164" width="52" height="50" rx="3" />
                          <rect x="201" y="219" width="55" height="29" rx="3" />
                          <rect x="260" y="219" width="52" height="29" rx="3" />
                          <rect x="56" y="258" width="139" height="73" rx="3" />
                          <rect x="201" y="258" width="111" height="73" rx="3" />
                        </g>
                        <g className="misc-case-open-items">
                          <g>
                            <rect x="73" y="228" width="64" height="13" rx="2" fill="#8ca4a7" stroke="#243842" strokeWidth="2" />
                            <path d="M106 229V210L88 177L121 148L146 160L157 191" fill="none" stroke="#20323e" strokeWidth="15" strokeLinejoin="round" />
                            <path d="M106 229V210L88 177L121 148L146 160L157 191" fill="none" stroke="#a9b9b8" strokeWidth="8" strokeLinejoin="round" />
                            <g fill="#67818a" stroke="#243842" strokeWidth="3">
                              <circle cx="106" cy="210" r="13" /><circle cx="88" cy="177" r="10" />
                              <circle cx="121" cy="148" r="10" /><circle cx="146" cy="160" r="9" />
                              <circle cx="157" cy="191" r="10" />
                            </g>
                            <g fill="#b4c3bf" stroke="#2b414c" strokeWidth="2">
                              <circle cx="106" cy="210" r="5" /><circle cx="88" cy="177" r="4" />
                              <circle cx="121" cy="148" r="4" /><circle cx="146" cy="160" r="4" />
                              <path d="M157 191L169 198L177 191M157 191L164 207L176 212" fill="none" strokeWidth="4" strokeLinecap="round" />
                            </g>
                          </g>
                          <g fill="none" stroke="#bdc9c4" strokeWidth="3" strokeLinecap="round">
                            <path d="M213 121L240 119L260 123L287 117L302 119" />
                            <path d="M213 137L239 139L261 133L287 139L302 136" />
                            <path d="M218 128L278 128" stroke="#617c85" strokeWidth="5" />
                            <path d="M271 180L294 171M272 183L297 193" stroke="#a9b9b8" strokeWidth="3" />
                            <path d="M278 174L294 194" stroke="#d0a477" strokeWidth="4" />
                          </g>
                          <g stroke="#293b45" strokeWidth="1.5">
                            <g transform="rotate(-18 222 181)">
                              <path d="M208 181H238" stroke="#d6b17c" strokeWidth="2" />
                              <rect x="215" y="177" width="15" height="8" rx="3" fill="#d48648" />
                            </g>
                            <g transform="rotate(22 231 198)">
                              <path d="M214 198H247" stroke="#d6b17c" strokeWidth="2" />
                              <rect x="223" y="194" width="15" height="8" rx="3" fill="#d48648" />
                            </g>
                            <g transform="rotate(-34 219 205)">
                              <path d="M207 205H232" stroke="#d6b17c" strokeWidth="2" />
                              <rect x="212" y="201" width="13" height="8" rx="3" fill="#d48648" />
                            </g>
                          </g>
                          <g fill="#8da5a8" stroke="#203540" strokeWidth="2">
                            <rect x="269" y="224" width="15" height="12" rx="2" />
                            <rect x="288" y="223" width="17" height="15" rx="2" />
                            <circle cx="212" cy="233" r="7" /><circle cx="231" cy="233" r="7" />
                            <rect x="210" y="267" width="94" height="57" rx="3" fill="#246174" />
                          </g>
                          <g fill="#c6c1a8" stroke="#34434a" strokeWidth="1">
                            <rect x="61" y="264" width="129" height="61" rx="2" />
                            <rect x="67" y="270" width="117" height="10" fill="url(#open-case-holes)" />
                            <rect x="67" y="306" width="117" height="12" fill="url(#open-case-holes)" />
                            <rect x="99" y="286" width="38" height="15" rx="2" fill="#1e2d38" />
                          </g>
                          <g fill="none" strokeLinecap="round">
                            <path d="M67 284H181M67 303H181" stroke="#b76046" strokeWidth="2" />
                            <path d="M74 290H112M141 290H179" stroke="#3b7c8a" strokeWidth="2" />
                            <path d="M73 321H178" stroke="#c26f4c" strokeWidth="2" />
                          </g>
                          <g fill="#d2a16a" stroke="#4b4140" strokeWidth="1">
                            <rect x="76" y="287" width="4" height="11" rx="2" />
                            <rect x="86" y="294" width="4" height="12" rx="2" />
                            <rect x="150" y="282" width="4" height="13" rx="2" />
                            <circle cx="168" cy="296" r="6" fill="#497c88" />
                          </g>
                          <g fill="#183341" stroke="#9baead" strokeWidth="1">
                            <rect x="239" y="273" width="28" height="20" rx="2" />
                            <rect x="274" y="273" width="20" height="10" rx="1" />
                            <rect x="218" y="301" width="34" height="8" rx="2" />
                            <rect x="259" y="299" width="42" height="8" rx="2" />
                            <circle cx="221" cy="318" r="4" fill="#cfaa7b" />
                            <circle cx="233" cy="318" r="4" fill="#cfaa7b" />
                          </g>
                          <g fill="none" stroke="#d3ab79" strokeWidth="2">
                            <path d="M208 265V259M218 265V259M228 265V259M238 265V259M248 265V259M258 265V259M268 265V259M278 265V259M288 265V259M298 265V259" />
                          </g>
                        </g>
                        <g fill="none" stroke="#9db3b5" strokeWidth="3">
                          <path d="M77 91V98M290 91V98" />
                          <path d="M120 351V357H148M228 351V357H256" />
                        </g>
                      </g>
                      <g className="misc-case-open-lid">
                        <path d="M22 14H346L367 48L349 91H19L1 48Z" fill="url(#open-case-lid)" stroke="#a9bec0" strokeWidth="3" />
                        <path d="M31 24H337L351 48L337 80H31L17 48Z" fill="#293f4b" stroke="#1b2c38" strokeWidth="3" />
                        <path d="M37 29H331L342 48L331 73H37L26 48Z" fill="#334b57" stroke="#758f96" strokeWidth="1.5" />
                        <path d="M25 19H343M20 84H348" stroke="#bdcaca" strokeWidth="1.5" opacity=".7" />
                        <g fill="url(#open-case-shell)" stroke="#263b46" strokeWidth="2">
                          <rect x="67" y="8" width="35" height="18" rx="3" />
                          <rect x="266" y="8" width="35" height="18" rx="3" />
                        </g>
                      </g>
                    </svg>
                  </div>
                ) : (
                  <>
                    <div className="interest-square">
                      <span className="interest-number">0{index + 1} / DOMAIN</span>
                      <h3>{interest.title}</h3>
                    </div>
                  </>
                )}
              </div>
              <div className="interest-content">
                <p>{interest.description}</p>
                <div className="tag-row">{interest.topics.map((topic) => <span className="tag" key={topic}>{topic}</span>)}</div>
                <span className="text-link">Explore work <ArrowUpRight size={14} /></span>
              </div>
            </Link>
          ))}</div>
        </div>
      </section>
      <section className="section section-paper">
        <div className="section-inner about-intro">
          <div className="about-stamp">ABOUT<br />NARAYAN<br /><span>ECE / 2024—28</span></div>
          <div className="about-intro-copy">
            <div className="section-index">02 — ABOUT</div>
            <h2>Curiosity turns<br />into <em>circuits.</em></h2>
            <p>{profile.about}</p>
            <Link className="text-link" to="/about">More about me <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>
      <section className="section section-ink achievements-section">
        <div className="section-inner">
          <div className="section-intro-row"><SectionHeading index="03" eyebrow="MILESTONES" title={<>Built, tested,<br /><em>recognized.</em></>} inverse /><p className="section-aside inverse-aside">A record of competition results, selections, and technical work—without invented certificates or prize details.</p></div>
          <AchievementList />
          <div className="section-end-link"><Link to="/about" className="text-link text-link-light">More about my background <ArrowUpRight size={15} /></Link></div>
        </div>
      </section>
      <ContactCallout />
    </>
  )
}

function AchievementList() {
  return <div className="achievement-list">{achievements.map((achievement, index) => (
    <article key={`${achievement.title}-${achievement.date}`} className="achievement-row">
      <span className="achievement-number">{String(index + 1).padStart(2, '0')}</span>
      <div><h3>{achievement.title}</h3><p>{achievement.detail}</p></div>
      <span className="achievement-type">{achievement.type}</span>
      <span className="achievement-date">{achievement.date || '—'}</span>
    </article>
  ))}</div>
}

export function ProjectArchivePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [layout, setLayout] = useState<'grid' | 'list'>('grid')
  const interestCategories = ['All', ...Array.from(new Set(projects.map((project) => project.interestCategory)))]
  const requestedInterest = searchParams.get('interest')
  const interest = requestedInterest && interestCategories.includes(requestedInterest) ? requestedInterest : 'All'
  const setInterestFilter = (value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value === 'All') next.delete('interest')
    else next.set('interest', value)
    setSearchParams(next)
  }
  const clearFilters = () => {
    setQuery('')
    setSearchParams(new URLSearchParams())
  }
  const filtered = projects.filter((project) => {
    const matchesInterest = interest === 'All' || project.interestCategory === interest
    const needle = query.trim().toLowerCase()
    const matchesSearch = !needle || [project.title, project.category, project.shortDescription, ...project.technologies].join(' ').toLowerCase().includes(needle)
    return matchesInterest && matchesSearch
  })
  return (
    <>
      <PageMeta title="Projects" description="Browse Narayan Prasad's electronics, embedded systems, IoT, robotics, and research projects." />
      <section className="page-hero page-hero-paper projects-archive-hero">
        <div className="page-hero-inner"><div className="eyebrow">PROJECT ARCHIVE / {String(projects.length).padStart(2, '0')} CASE FILES</div><h1>Work in progress.</h1><p>Hardware, firmware, and research projects—from an idea on paper to a working system. Scope and results are presented as documented.</p>        <div className="page-hero-meta"><span>01 — {String(projects.length).padStart(2, '0')} / PROJECTS</span><span>ENGINEERING / INDEX</span></div></div>
      </section>
      <section className="archive-section">
        <div className="archive-toolbar">
          <div className="filter-stack"><span className="filter-label">FILTER BY TECHNICAL INTEREST</span><div className="filter-chips" role="group" aria-label="Filter by technical interest">{interestCategories.map((item) => <button key={item} type="button" aria-pressed={interest === item} className={`filter-chip${interest === item ? ' selected' : ''}`} onClick={() => setInterestFilter(item)}>{item}</button>)}</div></div>
          <label className="search-field"><Search size={16} /><span className="sr-only">Search projects by title or technology</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title or technology" /></label>
          <div className="view-switch" aria-label="Project layout">
            <button type="button" aria-pressed={layout === 'grid'} onClick={() => setLayout('grid')}>GRID</button><button type="button" aria-pressed={layout === 'list'} onClick={() => setLayout('list')}>LIST</button>
          </div>
        </div>
        <div className="archive-count" id="project-results"><span>SHOWING {String(filtered.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} PROJECTS</span><span>RESULTS UPDATE WITH YOUR FILTERS</span></div>
        {filtered.length ? <div className={`project-grid archive-grid ${layout === 'list' ? 'list-layout' : ''}`}>{filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div> : <div className="no-results"><span>NO MATCHING PROJECTS</span><p>Try a different title, technology, category, or interest.</p><button className="text-link" onClick={clearFilters}>Clear filters <ArrowRight size={14} /></button></div>}
      </section>
      <ContactCallout />
    </>
  )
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
  const gallery = [
    ...(project.images ?? []),
    ...(project.schematic ? [{ ...project.schematic, caption: 'Schematic' }] : []),
    ...(project.technicalDiagram ? [{ ...project.technicalDiagram, caption: 'Technical diagram' }] : []),
  ]
  return (
    <>
      <PageMeta title={project.title} description={project.shortDescription} />
      <section className={`case-hero${project.caseStudy?.length ? ' case-hero-fulltext' : ''}`}>
        <div className="case-breadcrumb"><Link to="/projects"><ArrowLeft size={14} /> ALL PROJECTS</Link><span>PROJECT / {project.number}</span></div>
        <div className="case-title-row"><div><div className="eyebrow">{project.category} / {project.interestCategory}</div><h1>{project.caseStudyHeading ?? project.title}</h1><p>{project.overview}</p></div><div className="case-status">{project.status && <span className="status-label"><i />{project.status}</span>}<span>{project.year ?? 'ENGINEERING NOTE'}</span></div></div>
        <ProjectVisual number={project.number} title={project.title} image={project.coverImage} />
      </section>
      <div className="case-content">
        <aside className="case-sidebar"><span className="eyebrow">CASE FILE / {project.number}</span><div className="case-sidebar-block"><span>INTEREST</span><b>{project.interestCategory}</b></div>{project.year && <div className="case-sidebar-block"><span>YEAR</span><b>{project.year}</b></div>}<div className="case-sidebar-block"><span>TECHNOLOGIES</span><ChipList items={project.technologies} /></div><Link className="text-link" to="/projects"><ArrowLeft size={14} /> Back to archive</Link></aside>
        <article className={`case-main${project.caseStudy?.length ? ' case-main-fulltext' : ''}`}>
          {project.caseStudy?.length ? project.caseStudy.map((section) => (
            <ProjectSection title={section.title} key={section.title}>
              {section.paragraphs?.map((paragraph, index) => <p key={index}>{renderCaseStudyText(paragraph)}</p>)}
              {section.items?.length ? <ul className="case-list">{section.items.map((item) => <li key={item}>{renderCaseStudyText(item)}</li>)}</ul> : null}
              {section.columns?.length ? <div className="component-columns">{section.columns.map((column) => <div key={column.title}><h3>{column.title}</h3><ul>{column.items.map((item) => <li key={item}>{renderCaseStudyText(item)}</li>)}</ul></div>)}</div> : null}
              {section.afterItems?.map((paragraph, index) => <p key={index}>{renderCaseStudyText(paragraph)}</p>)}
              {section.table && <dl className="spec-table"><div className="spec-table-header"><dt>{section.table.headers[0]}</dt><dd>{section.table.headers[1]}</dd></div>{section.table.rows.map((row) => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>}
              {section.quote && <blockquote className="case-quote">{section.quote}</blockquote>}
              {section.links?.length ? <div className="resource-list">{section.links.map((resource) => resource.href
                ? <a key={resource.label} href={resource.href} target="_blank" rel="noreferrer"><span>{renderCaseStudyText(resource.label)}<small>{resource.note}</small></span><ExternalLink size={16} /></a>
                : <div className="resource-list-entry" key={resource.label}><span>{renderCaseStudyText(resource.label)}<small>{resource.note}</small></span></div>)}</div> : null}
              {section.afterTableParagraphs?.map((paragraph, index) => <p key={index}>{renderCaseStudyText(paragraph)}</p>)}
              {section.afterTableItems?.length ? <ul className="case-list">{section.afterTableItems.map((item) => <li key={item}>{renderCaseStudyText(item)}</li>)}</ul> : null}
            </ProjectSection>
          )) : <>
            {project.problem && <ProjectSection title="Problem / motivation"><p>{project.problem}</p></ProjectSection>}
            {project.objective && <ProjectSection title="Objective"><p>{project.objective}</p></ProjectSection>}
            {project.contribution && <ProjectSection title="My contribution"><p>{project.contribution}</p></ProjectSection>}
            {project.implementation && <ProjectSection title="Design & implementation"><p>{project.implementation}</p></ProjectSection>}
            {project.hardware?.length || project.software?.length ? <ProjectSection title="System components"><div className="component-columns">{project.hardware?.length ? <div><h3>Hardware</h3><ul>{project.hardware.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}{project.software?.length ? <div><h3>Software & tools</h3><ul>{project.software.map((item) => <li key={item}>{item}</li>)}</ul></div> : null}</div></ProjectSection> : null}
            {project.challenges && <ProjectSection title="Engineering notes"><p>{project.challenges}</p></ProjectSection>}
            {project.specifications?.length ? <ProjectSection title={project.slug === 'embedded-bioimpedance-spectroscopy' ? 'Documented reference-network results' : 'Documented simulation results'}><p className="results-note">{project.slug === 'embedded-bioimpedance-spectroscopy' ? 'Values below are reported in the supplied term report for a 10-sample Z-TEST reference network. They are not independently reproduced measurements.' : 'Values below are simulation results documented in the report, not measurements from physical hardware.'}</p><dl className="spec-table">{project.specifications.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl></ProjectSection> : null}
            {project.results && !project.specifications?.length && <ProjectSection title="Results / evaluation"><p>{project.results}</p></ProjectSection>}
            {project.limitations?.length ? <ProjectSection title="Limitations"><ul className="case-list">{project.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}</ul></ProjectSection> : null}
            {project.futureWork?.length ? <ProjectSection title={project.slug === 'embedded-bioimpedance-spectroscopy' ? 'Next validation steps' : 'Future work'}><ol className="case-list ordered">{project.futureWork.map((item) => <li key={item}>{item}</li>)}</ol></ProjectSection> : null}
            {gallery.length || project.videoUrl ? <ProjectSection title="Project imagery">{gallery.length > 0 && <div className="gallery-grid">{gallery.map((image) => <div className="gallery-placeholder" key={image.src}><ProjectVisual number={project.number} title={project.title} compact image={image} /><p>{image.caption ?? image.alt}</p><code>{image.src}</code></div>)}</div>}{project.videoUrl && <a className="text-link" href={project.videoUrl} target="_blank" rel="noreferrer">View project video <ExternalLink size={14} /></a>}{gallery.some((image) => !image.available) && <p className="mono-note">Illustrative placeholder panels only. Set the image availability flag after adding the named local asset.</p>}</ProjectSection> : null}
            {project.resources?.length ? <ProjectSection title="Resources & attribution"><div className="resource-list">{project.resources.map((resource) => <a key={resource.href} href={resource.href} target="_blank" rel="noreferrer"><span>{resource.label}<small>{resource.note}</small></span><ExternalLink size={16} /></a>)}</div></ProjectSection> : null}
          </>}
          {related.length > 0 && <ProjectSection title="Related projects"><div className="related-grid">{related.map((item) => <Link key={item.slug} to={`/projects/${item.slug}`}><span>PROJECT / {item.number}</span><b>{item.title}</b><ArrowUpRight size={16} /></Link>)}</div></ProjectSection>}
        </article>
      </div>
      <ContactCallout />
    </>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <div className="inline-not-found"><span>PROJECT NOT FOUND</span><p>This case file is not in the archive.</p><Link to="/projects" className="text-link">Return to projects <ArrowRight size={15} /></Link></div>
  return <ProjectCaseStudy project={project} />
}

const updateCategories: UpdateCategory[] = ['Project Progress', 'Research', 'Achievement', 'Experiment', 'Learning', 'General Update']

export function UpdatesPage() {
  const [category, setCategory] = useState<UpdateCategory | 'All'>('All')
  const sorted = sortUpdatesNewestFirst(updates)
  const filtered = sorted.filter((update) => category === 'All' || update.category === category)
  return (
    <>
      <PageMeta title="Latest Updates" description="Narayan Prasad's engineering activity journal for project progress, research, experiments, achievements, and learning." />
      <section className="page-hero page-hero-ink journal-hero">
        <div className="page-hero-inner"><div className="eyebrow"><span className="live-dot" /> FIELD JOURNAL / ENGINEERING ACTIVITY</div><h1>Latest<br /><em>Updates.</em></h1><p>A chronological record of developments across projects, experiments, research, and learning. Notes are added as verified work happens.</p><div className="page-hero-meta"><span>JOURNAL / {String(updates.length).padStart(2, '0')} NOTES</span><span>NEWEST FIRST / LOCAL DATA</span></div></div>
        <div className="journal-hero-mark">LOG<br /><span>NP / 001</span></div>
      </section>
      <section className="journal-section">
        <div className="journal-toolbar"><div className="filter-label">FILTER BY CATEGORY</div>                <div className="filter-chips" role="group" aria-label="Filter latest updates by category"><button type="button" aria-pressed={category === 'All'} className={`filter-chip${category === 'All' ? ' selected' : ''}`} onClick={() => setCategory('All')}>All updates</button>{updateCategories.map((item) => <button type="button" key={item} aria-pressed={category === item} className={`filter-chip${category === item ? ' selected' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div><span className="journal-count">{filtered.length} {filtered.length === 1 ? 'NOTE' : 'NOTES'}</span></div>
        <div className="journal-highlight"><div><span className="eyebrow">MOST RECENT / HIGHLIGHT</span><span className="journal-highlight-title">{filtered.length ? 'Latest entry' : 'Waiting for the first entry'}</span></div><span className="journal-highlight-copy">{filtered.length ? 'The newest documented activity is highlighted first below.' : 'No activity has been added yet. This journal will grow with real project work.'}</span></div>
        <UpdateList items={filtered} />
        <div className="journal-edit-note"><span>MAINTAINED LOCALLY / src/data/updates.ts</span><p>Add a verified update to the data file; the home preview and this journal sort from the same source.</p></div>
      </section>
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <PageMeta title="About" description="About Narayan Prasad, an Electronics and Communication Engineering student exploring embedded systems, VLSI, IoT, and practical engineering." />
      <section className="page-hero page-hero-paper about-hero"><div className="page-hero-inner"><div className="eyebrow">ABOUT / NARAYAN PRASAD</div><h1>Curious by<br /><em>construction.</em></h1><p>Electronics and Communication Engineering student, learning through circuits, code, prototypes, and research.</p><div className="page-hero-meta"><span>ECE / VLSI & EMBEDDED SYSTEMS</span><span>GREATER NOIDA, INDIA</span></div></div></section>
      <section className="about-body section-paper">
        <div className="about-lead"><div className="section-index">01 — INTRODUCTION</div><h2>Hardware and software<br />are better <em>together.</em></h2></div>
        <div className="about-text"><p>{profile.about}</p><p>As a student, I’m building a foundation through hands-on experimentation and documented learning. I’m interested in the full path from sensing and circuit design through firmware, communication, and analysis.</p><div className="about-facts"><span><MapPin size={14} /> {profile.location}</span><span>{profile.education.period} / CURRENT STUDIES</span></div></div>
      </section>
      <section className="section section-paper"><div className="section-inner"><SectionHeading index="02" eyebrow="AREAS OF FOCUS" title={<>Three ways to<br /><em>explore a system.</em></>} /><div className="interest-grid">{interests.map((interest, index) => <article className="interest-block" key={interest.title}><span className="interest-number">0{index + 1} / DOMAIN</span><h3>{interest.title}</h3><p>{interest.description}</p><ChipList items={interest.topics} /><div className="interest-project-links">{projects.filter((project) => project.interestCategory === interest.title).map((project) => <Link to={`/projects/${project.slug}`} key={project.slug}>{project.title}<ArrowUpRight size={13} /></Link>)}</div></article>)}</div></div></section>
      <section className="education-section"><div className="section-inner education-layout"><div><SectionHeading index="03" eyebrow="EDUCATION" title={<>Learning the<br /><em>language of systems.</em></>} /></div><article className="education-card"><span className="eyebrow">2024 — 2028 / UNDERGRADUATE</span><h3>{profile.education.institution}</h3><p>{profile.education.degree}</p><p>{profile.education.discipline}<br />{profile.education.specialization}</p><span className="education-place"><MapPin size={14} /> {profile.education.location}</span></article></div></section>
      <section className="section section-paper"><div className="section-inner"><SectionHeading index="04" eyebrow="TOOLS & METHODS" title={<>Skills in the<br /><em>workbench.</em></>} /><div className="skills-table">{skills.map((group) => <div className="skill-row" key={group.group}><h3>{group.group}</h3><ChipList items={group.items} /></div>)}</div></div></section>
      <section className="section section-ink"><div className="section-inner"><SectionHeading index="05" eyebrow="MILESTONES" title={<>A record of<br /><em>recognition.</em></>} inverse /><AchievementList /></div></section>
      <ContactCallout />
    </>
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
      <section className="page-hero page-hero-ink contact-hero"><div className="page-hero-inner"><div className="eyebrow">CONTACT / OPEN CHANNEL</div><h1>Let’s make<br /><em>something work.</em></h1><p>Use the message form below, email me, or find me on LinkedIn and GitHub.</p><div className="page-hero-meta"><span>GREATER NOIDA, INDIA</span><span>FORM / EMAIL / SOCIALS</span></div></div></section>
      <section className="contact-body">
        <div className="contact-main"><span className="eyebrow">01 / SAY HELLO</span><h2>Good work starts<br />with a <em>conversation.</em></h2><p className="contact-copy">I’m interested in thoughtful conversations about embedded systems, electronics, research, and practical engineering projects.</p>
          <div className="contact-options">
            <div className="contact-option"><span>EMAIL</span>{email ? <><a href={`mailto:${email}`}>{email}<ArrowUpRight size={15} /></a><button type="button" onClick={copyEmail}><Copy size={14} /> Copy email</button></> : <p>Email address not provided.</p>}</div>
            <div className="contact-option"><span>LINKEDIN</span>{profile.contact.linkedin ? <a href={profile.contact.linkedin} target="_blank" rel="noreferrer">Open LinkedIn <ArrowUpRight size={15} /></a> : <p>Profile link not provided.</p>}</div>
            <div className="contact-option"><span>GITHUB</span>{profile.contact.github ? <a href={profile.contact.github} target="_blank" rel="noreferrer">Open GitHub <ArrowUpRight size={15} /></a> : <p>Profile link not provided.</p>}</div>
            <div className="contact-option"><span>RESUME</span><ResumeControl compact /></div>
          </div><p aria-live="polite" className="copy-status">{copyStatus}</p>
        </div>
        <form className="contact-form" onSubmit={submitContactForm} aria-busy={formState.submitting}>
          <div className="contact-form-heading">
            <span className="eyebrow">02 / SEND A MESSAGE</span>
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
