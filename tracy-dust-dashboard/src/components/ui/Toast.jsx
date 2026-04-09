import React from 'react'

export default function Toast({ message, visible, onHide }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        backgroundColor: 'var(--td-burgundy)',
        color: 'var(--td-cream)',
        padding: '12px 20px',
        borderRadius: '8px',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '14px',
        fontWeight: 500,
        boxShadow: '0 4px 16px rgba(107, 15, 26, 0.25)',
        zIndex: 9999,
        transition: 'opacity 0.25s ease, transform 0.25s ease',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(8px)',
        pointerEvents: visible ? 'auto' : 'none',
        maxWidth: '320px',
      }}
    >
      {message}
    </div>
  )
}
