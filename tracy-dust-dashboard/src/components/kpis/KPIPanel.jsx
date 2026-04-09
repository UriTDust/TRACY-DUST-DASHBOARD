import React, { useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { useSheets } from '../../hooks/useSheets.js'

export default function KPIPanel() {
  const { kpis } = useApp()
  const { updateKPI, showToast } = useSheets()
  const [editing, setEditing] = useState(null)
  const [editValue, setEditValue] = useState('')

  const startEdit = (kpi) => {
    setEditing(kpi.id)
    setEditValue(kpi.value || '')
  }

  const commitEdit = async (kpi) => {
    if (editValue !== kpi.value) {
      try {
        await updateKPI(kpi.id, editValue)
      } catch {
        // toast already shown by hook
      }
    }
    setEditing(null)
  }

  const handleKeyDown = (e, kpi) => {
    if (e.key === 'Enter') {
      commitEdit(kpi)
    } else if (e.key === 'Escape') {
      setEditing(null)
    }
  }

  if (!kpis || kpis.length === 0) {
    return null
  }

  return (
    <div style={{ padding: '16px 16px 8px' }}>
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
        KPIs
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {kpis.map(kpi => (
          <div
            key={kpi.id}
            style={{
              backgroundColor: 'var(--td-white)',
              border: '1px solid var(--td-border)',
              borderRadius: '8px',
              padding: '10px 12px',
            }}
          >
            <div
              style={{
                fontSize: '11px',
                fontWeight: 500,
                color: 'var(--td-text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '4px',
              }}
            >
              {kpi.label || kpi.name}
            </div>

            {editing === kpi.id ? (
              <input
                autoFocus
                value={editValue}
                onChange={e => setEditValue(e.target.value)}
                onBlur={() => commitEdit(kpi)}
                onKeyDown={e => handleKeyDown(e, kpi)}
                style={{
                  width: '100%',
                  fontSize: '20px',
                  fontWeight: 700,
                  fontFamily: "'DM Sans', sans-serif",
                  color: 'var(--td-burgundy)',
                  border: 'none',
                  borderBottom: '2px solid var(--td-burgundy)',
                  outline: 'none',
                  background: 'transparent',
                  padding: '0',
                }}
              />
            ) : (
              <div
                onClick={() => startEdit(kpi)}
                title="Click to edit"
                style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  color: 'var(--td-burgundy)',
                  cursor: 'pointer',
                  borderBottom: '2px solid transparent',
                  transition: 'border-color 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderBottomColor = 'var(--td-gold)'}
                onMouseLeave={e => e.currentTarget.style.borderBottomColor = 'transparent'}
              >
                {kpi.value || '—'}
              </div>
            )}

            {kpi.unit && (
              <div style={{ fontSize: '11px', color: 'var(--td-text-muted)', marginTop: '2px' }}>
                {kpi.unit}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
