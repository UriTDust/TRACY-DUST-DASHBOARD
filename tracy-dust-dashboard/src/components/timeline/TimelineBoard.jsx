import React from 'react'
import { useApp } from '../../context/AppContext.jsx'
import TimelineCard from './TimelineCard.jsx'

const COLUMNS = [
  { key: 'now', label: 'Now', color: '#6B0F1A', bg: 'rgba(107,15,26,0.06)' },
  { key: 'next', label: 'Next', color: '#8B5E3C', bg: 'rgba(139,94,60,0.06)' },
  { key: 'later', label: 'Later', color: '#2D6A4F', bg: 'rgba(45,106,79,0.06)' },
]

export default function TimelineBoard({ onEditTask }) {
  const { filteredTasks } = useApp()

  return (
    <section style={{ padding: '24px 28px' }}>
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 600,
          fontSize: '22px',
          color: 'var(--td-text-primary)',
          marginBottom: '16px',
          letterSpacing: '0.01em',
        }}
      >
        Timeline
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          alignItems: 'start',
        }}
      >
        {COLUMNS.map(col => {
          const colTasks = filteredTasks.filter(t => t.timeline_col === col.key)
          return (
            <div
              key={col.key}
              style={{
                backgroundColor: col.bg,
                borderRadius: '12px',
                padding: '14px',
                minHeight: '120px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 600,
                    fontSize: '18px',
                    color: col.color,
                    letterSpacing: '0.02em',
                  }}
                >
                  {col.label}
                </h3>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: col.color,
                    backgroundColor: 'rgba(255,255,255,0.7)',
                    borderRadius: '12px',
                    padding: '1px 8px',
                  }}
                >
                  {colTasks.length}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {colTasks.length === 0 ? (
                  <div
                    style={{
                      textAlign: 'center',
                      padding: '24px 12px',
                      fontSize: '12px',
                      color: 'var(--td-text-muted)',
                      fontStyle: 'italic',
                    }}
                  >
                    No tasks
                  </div>
                ) : (
                  colTasks.map(task => (
                    <TimelineCard
                      key={task.id}
                      task={task}
                      onEdit={onEditTask}
                    />
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
