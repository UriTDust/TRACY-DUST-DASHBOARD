import React from 'react'

export default function Avatar({ initials, color, size = 32 }) {
  const bg = color || '#6B0F1A'

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: Math.max(10, size * 0.38),
        flexShrink: 0,
        userSelect: 'none',
        letterSpacing: '0.03em',
      }}
    >
      {(initials || '?').toUpperCase().slice(0, 2)}
    </div>
  )
}
