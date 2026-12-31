import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Globe } from './icons.jsx'
import './Hero.css'

const highlights = [
  { value: 'NVMe SSD', label: 'Speed & RAM upgrades' },
  { value: 'Chip-Level', label: 'Board & thermal diagnostics' },
]

const serviceTags = [
  'Motherboard Repair',
  'Screen & Hinge',
  'Battery Swap',
  'Thermal Repaste',
  'Windows 11 / CMD',
]

const bars = [34, 52, 44, 70, 88]

export default function Hero() {
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const play = video.play()
    if (play?.catch) play.catch(() => {})

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
      setReady(true)
    }
  }, [])

  return (
    <section className="hero">
      <div className="hero__media">
        <video
          ref={videoRef}
          className={`hero__video ${ready ? 'is-ready' : ''}`}
          src="/hero-loop.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onCanPlay={() => setReady(true)}
        />
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__rules" aria-hidden="true">
          <span /><span /><span />
        </div>
      </div>

      <div className="hero__inner">
        <div className="hero__lead">
          <p className="hero__note">
            <Globe className="hero__note-icon" />
            <span>Serving [YOUR_CITY] &bull; Approval-first<br />diagnostics by SJ Tech Solution Pvt Ltd</span>
          </p>

          <h1 className="hero__title">
            Laptop Care<br />
            Built for Speed<br />
            Not <em>Downtime</em>
          </h1>

          <p className="hero__sub">
            Precision laptop repair, NVMe SSD upgrades, screen and hinge
            restoration, thermal repaste, and tested refurbished systems.
          </p>

          <div className="hero__cta">
            <a className="btn btn--flame hero__go" href="#contact">
              Request Quote
              <span className="hero__go-dot" aria-hidden="true"><ArrowRight /></span>
            </a>

            <a className="btn btn--ghost" href="#services">
              Explore Services
            </a>
          </div>

          <ul className="hero__stats">
            {highlights.map((item) => (
              <li key={item.label} className="stat">
                <span className="stat__mark" aria-hidden="true">*</span>
                <span className="stat__value">{item.value}</span>
                <span className="stat__label">{item.label}</span>
                <span className="stat__rule" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>

        <aside className="hero__ghost" aria-hidden="true">
          <div className="ghost__row">
            <div className="ghost__bars">
              {bars.map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
            <p className="ghost__kpi"><strong>QC</strong>Thermal &amp;<br />Boot Check</p>
          </div>
          <h2 className="ghost__title">Approval-First Workflow</h2>
          <p className="ghost__copy">
            Every laptop receives a clear inspection summary and written
            estimate before parts are ordered or repair work begins.
          </p>
        </aside>
      </div>

      <div className="hero__foot">
        <span className="hero__watermark" aria-hidden="true">PVT LTD</span>
        <div className="hero__partners">
          <span className="hero__partners-label">Core Capabilities</span>
          <ul>
            {serviceTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
