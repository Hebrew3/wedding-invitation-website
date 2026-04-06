import React from 'react'

export default function Cover({ onOpen }) {
  return (
    <div className="cover cover-fullscreen">
      <div className="closed-invitation">
        <h2 className="magazine-title">The Wedding Post – Special Edition</h2>
        <h1 className="couple-names">ERIC & DIANE</h1>

        <div className="envelope-wrap" aria-hidden>
          <div className="envelope" aria-hidden>
            <div className="envelope-body" />
            <div className="envelope-flap" aria-hidden />
          </div>

          <button
            className="ribbon"
            aria-label="Open invitation ribbon"
            title="Click the ribbon to open"
            onClick={(e) => { e.stopPropagation(); onOpen && onOpen() }}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen && onOpen() } }}
          >
            <span className="ribbon-text">Open</span>
          </button>
        </div>
      </div>
    </div>
  )
}
