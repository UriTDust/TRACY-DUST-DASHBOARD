import React from 'react'

export default function LoadingSpinner() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '200px',
        width: '100%',
      }}
    >
      <div
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '3px solid var(--td-border)',
          borderTopColor: 'var(--td-burgundy)',
          animation: 'spin 0.8s linear infinite',
        }}
      />
    </div>
  )
}
