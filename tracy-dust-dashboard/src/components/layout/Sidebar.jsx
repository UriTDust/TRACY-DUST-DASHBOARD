import React from 'react'
import { useApp } from '../../context/AppContext.jsx'
import KPIPanel from '../kpis/KPIPanel.jsx'
import CollaboratorPanel from '../collaboration/CollaboratorPanel.jsx'

export const PHASES = [
  'Diagnosis',
  'Vision and objectives',
  'Product development',
  'Supplier sourcing',
  'Prototype',
  'Branding',
  'Marketing pre-launch',
  'Production',
  'Launch',
]

export default function Sidebar() {
  const { activePhase, setActivePhase } = useApp()

  return (
    <aside
      style={{
        width: '260px',
        flexShrink: 0,
        backgroundColor: 'var(--td-cream)',
        borderRight: '1px solid var(--td-border)',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '0',
      }}
    >
      {/* Project Phases */}
      <div style={{ padding: '20px 16px 8px' }}>
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 600,
            fontSize: '15px',
            color: 'var(--td-text-muted)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: '10px',
          }}
        >
          Project Phases
        </h3>

        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li>
            <button
              onClick={() => setActivePhase(null)}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                padding: '7px 10px',
                borderRadius: '6px',
                fontSize: '13px',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: activePhase === null ? 600 : 400,
                color: activePhase === null ? 'var(--td-burgundy)' : 'var(--td-text-primary)',
                backgroundColor: activePhase === null ? 'rgba(107,15,26,0.07)' : 'transparent',
                borderLeft: activePhase === null ? '3px solid var(--td-burgundy)' : '3px solid transparent',
                cursor: 'pointer',
                border: 'none',
                borderLeft: activePhase === null ? '3px solid var(--td-burgundy)' : '3px solid transparent',
                transition: 'all 0.15s ease',
              }}
            >
              All phases
            </button>
          </li>
          {PHASES.map(phase => {
            const isActive = activePhase === phase
            return (
              <li key={phase}>
                <button
                  onClick={() => setActivePhase(isActive ? null : phase)}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'left',
                    padding: '7px 10px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: isActive ? 600 : 400,
                    color: isActive ? 'var(--td-burgundy)' : 'var(--td-text-primary)',
                    backgroundColor: isActive ? 'rgba(107,15,26,0.07)' : 'transparent',
                    cursor: 'pointer',
                    border: 'none',
                    borderLeft: isActive ? '3px solid var(--td-burgundy)' : '3px solid transparent',
                    transition: 'all 0.15s ease',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) e.currentTarget.style.background = 'rgba(0,0,0,0.04)'
                  }}
                  onMouseLeave={e => {
                    if (!isActive) e.currentTarget.style.background = 'transparent'
                  }}
                >
                  {phase}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div style={{ borderTop: '1px solid var(--td-border)', marginTop: '8px' }} />

      <KPIPanel />

      <div style={{ borderTop: '1px solid var(--td-border)', marginTop: '8px' }} />

      <CollaboratorPanel />

      {/* Bottom padding */}
      <div style={{ height: '24px' }} />
    </aside>
  )
}
