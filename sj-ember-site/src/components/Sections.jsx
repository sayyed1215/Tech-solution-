import { useState } from 'react'
import { ArrowRight, BellIcon, YouTubeIcon } from './icons.jsx'
import './Sections.css'

const services = [
  {
    idx: '01',
    title: 'Motherboard & Chip-Level Repair',
    desc: 'Structured diagnostics for no-power systems, charging IC faults, liquid damage inspection, and short tracing.',
  },
  {
    idx: '02',
    title: 'NVMe SSD & RAM Upgrades',
    desc: 'Accelerate boot and multitasking with compatible M.2 NVMe SSD cloning, data-safe OS migration, and RAM expansion.',
  },
  {
    idx: '03',
    title: 'Screen & Hinge Replacement',
    desc: 'Model-matched LED/IPS display panels, eDP cable checks, and structural hinge/chassis restoration.',
  },
  {
    idx: '04',
    title: 'Battery & Keyboard Replacement',
    desc: 'Resolve swollen batteries, rapid drain, missing keys, or unresponsive touchpads with clean reassembly.',
  },
  {
    idx: '05',
    title: 'Thermal Repaste & Cooling',
    desc: 'Deep internal dust clearing, fan service, and fresh thermal paste to eliminate overheating and throttling.',
  },
  {
    idx: '06',
    title: 'Windows 11, BIOS & CMD Fixes',
    desc: 'Clean OS installation, driver setup, BSOD troubleshooting, boot repair, and optimization without bloatware.',
  },
]

const refurbished = [
  {
    tag: 'CATEGORY 01',
    title: 'Student & Everyday Use',
    desc: 'Verified for browsing, documents, online classes, and responsive SSD boot speeds.',
  },
  {
    tag: 'CATEGORY 02',
    title: 'Business Ultrabooks',
    desc: 'Enterprise-grade chassis inspected for display clarity, hinge feel, keyboard, and battery health.',
  },
  {
    tag: 'CATEGORY 03',
    title: 'Coding & Creator Builds',
    desc: 'Upgrade-ready machines configured for development, multitasking, editing, and sustained workloads.',
  },
]

const commands = [
  {
    title: 'Repair Corrupted Windows System Files',
    desc: 'Scans protected OS files and automatically replaces damaged components.',
    cmd: 'sfc /scannow',
  },
  {
    title: 'Generate Battery Health Report',
    desc: 'Outputs an HTML report comparing design capacity vs. full charge capacity.',
    cmd: 'powercfg /batteryreport',
  },
  {
    title: 'Check Component Store Health',
    desc: 'Verifies whether the underlying Windows image needs repair.',
    cmd: 'DISM /Online /Cleanup-Image /CheckHealth',
  },
  {
    title: 'Inspect Physical Drive Health',
    desc: 'Displays quick health status for installed SSD and HDD drives.',
    cmd: 'Get-PhysicalDisk | Select FriendlyName,HealthStatus',
  },
]

export default function Sections() {
  const [copiedCmd, setCopiedCmd] = useState('')
  const [status, setStatus] = useState('')

  const copyCommand = (cmd) => {
    navigator.clipboard?.writeText(cmd).then(() => {
      setCopiedCmd(cmd)
      setTimeout(() => setCopiedCmd(''), 1600)
    }).catch(() => {})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const summary = [
      'Inquiry for SJ Tech Solution Pvt Ltd',
      `Name: ${fd.get('name') || ''}`,
      `Phone: ${fd.get('phone') || ''}`,
      `Service: ${fd.get('service') || ''}`,
      `Model: ${fd.get('model') || 'Not specified'}`,
      `Details: ${fd.get('notes') || ''}`,
    ].join('\n')
    navigator.clipboard?.writeText(summary).catch(() => {})
    setStatus(
      'Inquiry summary prepared and copied! Send it to [WHATSAPP_NUMBER] or [EMAIL_ADDRESS] (stays local in this preview).'
    )
  }

  return (
    <>
      <section className="band" id="services">
        <div className="band__wrap">
          <p className="band__tag">Services</p>
          <h2 className="band__title">Complete Laptop Hardware &amp; OS Solutions</h2>
          <p className="band__lead">
            Approval-first diagnostics and written estimates before every repair or upgrade at SJ Tech Solution Pvt Ltd.
          </p>

          <div className="grid grid--3">
            {services.map((s) => (
              <article key={s.idx} className="glass-card">
                <span className="glass-card__idx">{s.idx}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <a className="glass-card__link" href="#contact">
                  Get quote <ArrowRight className="inline-icon" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--alt" id="refurbished">
        <div className="band__wrap">
          <p className="band__tag">Refurbished Systems</p>
          <h2 className="band__title">Tested Second-Hand &amp; Refurbished Laptops</h2>
          <p className="band__lead">
            Stock changes frequently. Request the latest verified list for [YOUR_CITY]—no inflated specs or guesswork.
          </p>

          <div className="grid grid--3">
            {refurbished.map((item) => (
              <article key={item.tag} className="glass-card">
                <span className="glass-card__idx">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <a className="glass-card__link" href="#contact">
                  Check stock <ArrowRight className="inline-icon" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="tutorials">
        <div className="band__wrap">
          <p className="band__tag">Free Tech Guides</p>
          <h2 className="band__title">Windows 11 &amp; CMD Diagnostic Commands</h2>
          <p className="band__lead">
            Safe built-in commands featured in SJ Tech Solution Pvt Ltd tutorials. Always run inside Administrator Command Prompt or PowerShell.
          </p>

          <div className="grid grid--2">
            {commands.map((item) => (
              <article key={item.cmd} className="glass-card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="cmd-row">
                  <code>{item.cmd}</code>
                  <button
                    type="button"
                    className="cmd-copy"
                    onClick={() => copyCommand(item.cmd)}
                  >
                    {copiedCmd === item.cmd ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="cta-bar" id="subscribe">
            <div>
              <h3>Subscribe + Tap the Bell Icon</h3>
              <p>
                Follow <strong>SJ Tech Solution Pvt Ltd</strong> at [YOUTUBE_CHANNEL_URL] and [INSTAGRAM_HANDLE] for repair breakdowns and Windows 11/CMD tips.
              </p>
            </div>
            <div className="cta-bar__actions">
              <a className="btn btn--yt" href="#contact">
                <YouTubeIcon className="nav__yt-icon" />
                <span>Subscribe</span>
                <BellIcon className="nav__yt-icon" />
              </a>
              <a className="btn btn--ghost" href="#contact">Instagram</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band band--alt" id="contact">
        <div className="band__wrap">
          <p className="band__tag">Contact &amp; Local Desk</p>
          <h2 className="band__title">Connect with SJ Tech Solution Pvt Ltd</h2>
          <p className="band__lead">
            Replace the bracketed placeholder tokens below with your verified details before publishing live.
          </p>

          <div className="grid grid--2 contact-grid">
            <div className="glass-card">
              <h3>Business Details (Placeholders)</h3>
              <ul className="info-list">
                <li><span>Legal Name</span><strong>SJ Tech Solution Pvt Ltd</strong></li>
                <li><span>Address &amp; City</span><strong>[YOUR_ADDRESS], [YOUR_CITY]</strong></li>
                <li><span>WhatsApp &amp; Phone</span><strong>[WHATSAPP_NUMBER] &bull; [PHONE_NUMBER]</strong></li>
                <li><span>Email &amp; Website</span><strong>[EMAIL_ADDRESS] &bull; [WEBSITE_URL]</strong></li>
                <li><span>Google Business Profile &amp; GST</span><strong>[GOOGLE_BUSINESS_PROFILE_URL] &bull; GST: [GST_NUMBER]</strong></li>
              </ul>
            </div>

            <div className="glass-card">
              <h3>Request a Repair or Upgrade Quote</h3>
              <form className="qform" onSubmit={handleSubmit}>
                <div className="qform__row">
                  <label>
                    <span>Your Name</span>
                    <input name="name" type="text" autoComplete="name" required placeholder="Full name" />
                  </label>
                  <label>
                    <span>WhatsApp / Phone</span>
                    <input name="phone" type="tel" autoComplete="tel" required placeholder="[WHATSAPP_NUMBER]" />
                  </label>
                </div>
                <div className="qform__row">
                  <label>
                    <span>Service</span>
                    <select name="service" defaultValue="NVMe SSD & RAM Upgrades">
                      <option>NVMe SSD &amp; RAM Upgrades</option>
                      <option>Motherboard &amp; Chip-Level Repair</option>
                      <option>Screen &amp; Hinge Replacement</option>
                      <option>Battery &amp; Keyboard Replacement</option>
                      <option>Thermal Repaste &amp; Cooling</option>
                      <option>Refurbished Laptop Inquiry</option>
                      <option>Windows 11 / CMD Fixes</option>
                    </select>
                  </label>
                  <label>
                    <span>Laptop Model</span>
                    <input name="model" type="text" placeholder="e.g. ThinkPad T14" />
                  </label>
                </div>
                <label>
                  <span>Issue or Upgrade Target</span>
                  <textarea name="notes" required placeholder="Describe symptoms or specs needed..." />
                </label>
                <button type="submit" className="btn btn--flame qform__submit">
                  Prepare WhatsApp Summary
                  <span className="hero__go-dot" aria-hidden="true"><ArrowRight /></span>
                </button>
                {status && <p className="qform__status" role="status">{status}</p>}
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div>
            <strong>SJ Tech Solution Pvt Ltd</strong>
            <p>Laptop repair, NVMe SSD upgrades, refurbished systems &amp; Windows 11/CMD guides in [YOUR_CITY].</p>
          </div>
          <nav className="site-footer__links" aria-label="Footer">
            <a href="#services">Services</a>
            <a href="#refurbished">Refurbished</a>
            <a href="#tutorials">Tutorials</a>
            <a href="#contact">Contact</a>
          </nav>
          <p className="site-footer__note">
            &copy; 2026 SJ Tech Solution Pvt Ltd &bull; Placeholders active: [YOUR_CITY], [WHATSAPP_NUMBER], [WEBSITE_URL], [INSTAGRAM_HANDLE]
          </p>
        </div>
      </footer>
    </>
  )
}
