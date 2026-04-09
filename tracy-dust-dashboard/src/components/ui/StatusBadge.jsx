import React from 'react'

const STATUS_CONFIG = {
  in_progress: {
    label: 'In progress',
    bg: '#FEF9EC',
    color: '#B45309',
    border: '#FCD34D',
  },
  not_started: {
    label: 'Not started',
    bg: '#F0F0F5',
    color: '#1A1A2E',
    border: '#C7C7DC',
  },
  done: {
    label: 'Done',
    bg: '#ECFDF5',
    color: '#065F46',
    border: '#6EE7B7',
  },
}

export default function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.not_started

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 500,
        fontFamily: "'DM Sans', sans-serif",
        backgroundColor: config.bg,
        color: config.color,
        border: `1px solid ${config.border}`,
        whiteSpace: 'nowrap',
      }}
    >
      {config.label}
    </span>
  )
}
