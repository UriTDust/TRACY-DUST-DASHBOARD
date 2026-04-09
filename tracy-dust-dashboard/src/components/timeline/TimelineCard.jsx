import React from 'react'
import { Calendar } from 'lucide-react'
import StatusBadge from '../ui/StatusBadge.jsx'
import Avatar from '../ui/Avatar.jsx'
import { useApp } from '../../context/AppContext.jsx'

const STATUS_BORDER_COLORS = {
  in_progress: '#E8A44A',
  not_started: '#1A1A2E',
  done: '#2D6A4F',
}

function formatDate(dateStr) {
  if (!dateStr) return null
  try {
    const d = new Date(dateStr)
    if (isNaN(d)) return dateStr
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  } catch {
    return dateStr
  }
}

export default function TimelineCard({ task, onEdit }) {
  const { collaborators } = useApp()
  const collab = collaborators.find(c => c.name === task.owner)
  const borderColor = STATUS_BORDER_COLORS[task.status] || STATUS_BORDER_COLORS.not_started

  return (
    <div
      onClick={() => onEdit(task)}
      style={{
        backgroundColor: 'var(--td-white)',
        border: '1px solid var(--td-border)',
        borderLeft: `3px solid ${borderColor}`,
        borderRadius: '8px',
        padding: '12px 14px',
        cursor: 'pointer',
        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.1)'
        e.currentTarget.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Top row: avatar + status */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {task.owner && (
            <Avatar
              initials={collab?.avatar_initials || task.owner?.slice(0, 2)}
              color={collab?.color_hex}
              size={24}
            />
          )}
          {task.owner && (
            <span style={{ fontSize: '12px', color: 'var(--td-text-muted)', fontWeight: 500 }}>
              {task.owner}
            </span>
          )}
        </div>
        <StatusBadge status={task.status} />
      </div>

      {/* Title */}
      <div
        style={{
          fontSize: '14px',
          fontWeight: 500,
          fontFamily: "'DM Sans', sans-serif",
          color: 'var(--td-text-primary)',
          marginBottom: task.notes ? '6px' : '0',
          lineHeight: '1.4',
        }}
      >
        {task.title || 'Untitled task'}
      </div>

      {/* Notes */}
      {task.notes && (
        <div
          style={{
            fontSize: '12px',
            color: 'var(--td-text-muted)',
            lineHeight: '1.4',
            marginBottom: '8px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {task.notes}
        </div>
      )}

      {/* Deadline */}
      {task.deadline && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '11px',
            color: 'var(--td-text-muted)',
            marginTop: '6px',
          }}
        >
          <Calendar size={11} />
          {formatDate(task.deadline)}
        </div>
      )}
    </div>
  )
}
