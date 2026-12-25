import { useMemo } from 'react'

/*
 * Unique project illustrations for the Peach Portfolio.
 * Update each project's visual field in data.js to one of:
 * learnEase, skillPath, legal, travel, resume.
 */
export default function Art({ kind }) {
  const cells = useMemo(
    () => Array.from({ length: 48 }, (_, i) => (Math.sin(i * 1.3) + Math.cos(i * 0.7) + 2) / 4),
    [],
  )

  if (kind === 'learnEase' || kind === 'gauge') {
    return (
      <div className="art art-learn-ease">
        <div className="le-window">
          <div className="le-top"><span /><span /><span /><b>LearnEase AI</b></div>
          <div className="le-layout">
            <div className="le-sidebar"><i /><i /><i /><i /></div>
            <div className="le-content">
              <small>YOUR LEARNING SPACE</small>
              <strong>Complex ideas,<br />made simple.</strong>
              <div className="le-card"><span className="le-spark">✦</span><div><b>AI Summary</b><em>Key concepts explained clearly</em></div></div>
              <div className="le-lines"><i /><i /><i /></div>
            </div>
          </div>
        </div>
        <div className="le-float">✦ AI</div>
      </div>
    )
  }

  if (kind === 'skillPath' || kind === 'heatmap') {
    return (
      <div className="art art-skill-path">
        <div className="sp-heading"><small>CAREER ROADMAP</small><b>Find your path</b><span>Skills → Opportunities</span></div>
        <div className="sp-road">
          <div className="sp-node sp-start">You</div><div className="sp-connector" />
          <div className="sp-branches"><div className="sp-branch"><span className="sp-dot" /><b>Python</b><small>Core skill</small></div><div className="sp-branch"><span className="sp-dot" /><b>Data</b><small>Analytics</small></div><div className="sp-branch"><span className="sp-dot" /><b>AI / ML</b><small>Specialize</small></div></div>
          <div className="sp-destination">✧ Career Ready</div>
        </div>
        <div className="sp-grid">{cells.slice(0, 24).map((v, i) => <i key={i} style={{ opacity: 0.25 + v * 0.7 }} />)}</div>
      </div>
    )
  }

  if (kind === 'legal' || kind === 'outfit') {
    return (
      <div className="art art-legal">
        <div className="lg-paper"><div className="lg-title"><span>§</span><div><b>LEGAL DOCUMENT</b><small>AI ANALYSIS REPORT</small></div></div><div className="lg-rule" /><div className="lg-lines"><i /><i /><i className="short" /><i /><i className="medium" /></div><div className="lg-clause"><b>Clause 04</b><span>Risk detected</span><em>Review recommended</em></div><div className="lg-lines lower"><i /><i className="medium" /></div></div>
        <div className="lg-stamp"><strong>AI</strong><small>REVIEWED</small><span>✓</span></div>
      </div>
    )
  }

  if (kind === 'travel') {
    return (
      <div className="art art-travel">
        <div className="tr-map"><div className="tr-land land-one" /><div className="tr-land land-two" /><div className="tr-land land-three" /><svg viewBox="0 0 320 220" aria-hidden="true"><path d="M48 166 C80 120 112 176 145 108 S215 55 270 72" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="7 6" /></svg><span className="tr-pin pin-a">✦</span><span className="tr-pin pin-b">⌖</span><span className="tr-pin pin-c">⌖</span><div className="tr-card"><small>YOUR TRIP</small><b>Hyderabad → Goa</b><span>5 days · Adventure</span></div><div className="tr-compass">N<br /><span>✧</span></div></div>
      </div>
    )
  }

  if (kind === 'resume') {
    return (
      <div className="art art-resume">
        <div className="rs-paper"><div className="rs-profile"><div className="rs-avatar">SM</div><div><b>Resume Analysis</b><small>ATS COMPATIBILITY</small></div></div><div className="rs-score"><div className="rs-ring"><strong>92</strong><small>/100</small></div><div><b>Excellent Match</b><span>Resume is optimized</span></div></div><div className="rs-section"><b>Skills detected</b><div className="rs-bars"><i /><i /><i /><i /></div></div><div className="rs-tags"><span>Python</span><span>AI / ML</span><span>SQL</span></div></div>
        <div className="rs-check">✓</div>
      </div>
    )
  }

  return <div className="art art-fallback"><span>✦</span><b>AI PROJECT</b><small>Intelligent solutions</small></div>
}
