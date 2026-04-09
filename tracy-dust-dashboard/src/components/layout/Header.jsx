import React from 'react'
import { RefreshCw } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import Avatar from '../ui/Avatar.jsx'

export default function Header({ onAddTask }) {
  const { collaborators, activeUser, setActiveUser, refetch, loading } = useApp()

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        padding: '0 28px',
        height: '64px',
        backgroundColor: 'var(--td-white)',
        borderBottom: '1px solid var(--td-border)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        flexShrink: 0,
      }}
    >
      {/* Brand */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginRight: '20px',
          flexShrink: 0,
        }}
      >
        <span style={{ color: 'var(--td-gold)', fontSize: '18px' }}>★</span>
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: '20px',
            color: 'var(--td-burgundy)',
            letterSpacing: '0.02em',
          }}
        >
          Tracy Dust
        </span>
      </div>

      {/* Collaborator pills */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          flex: 1,
          overflowX: 'auto',
          paddingBottom: '2px',
        }}
      >
        <button
          onClick={() => setActiveUser(null)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '13px',
            fontWeight: 500,
            fontFamily: "'DM Sans', sans-serif",
            backgroundColor: activeUser === null ? 'var(--td-burgundy)' : 'var(--td-cream)',
            color: activeUser === null ? 'var(--td-white)' : 'var(--td-text-primary)',
            border: `1px solid ${activeUser === null ? 'var(--td-burgundy)' : 'var(--td-border)'}`,
            cursor: 'pointer',
            transition: 'all 0.15s ease',
            flexShrink: 0,
          }}
        >
          All
        </button>

        {collaborators.map(c => {
          const isActive = activeUser === c.name
          return (
            <button
              key={c.id || c.name}
              onClick={() => setActiveUser(isActive ? null : c.name)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px 4px 6px',
                borderRadius: '20px',
                fontSize: '13px',
                fontWeight: 500,
                fontFamily: "'DM Sans', sans-serif",
                backgroundColor: isActive ? 'var(--td-burgundy)' : 'var(--td-cream)',
                color: isActive ? 'var(--td-white)' : 'var(--td-text-primary)',
                border: `1px solid ${isActive ? 'var(--td-burgundy)' : 'var(--td-border)'}`,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                flexShrink: 0,
              }}
            >
              <Avatar
                initials={c.avatar_initials || c.name?.slice(0, 2)}
                color={isActive ? 'rgba(255,255,255,0.3)' : c.color_hex}
                size={22}
              />
              {c.name}
            </button>
          )
        })}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
        <button
          onClick={refetch}
          disabled={loading}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 500,
            fontFamily: "'DM Sans', sans-serif",
            backgroundColor: 'var(--td-cream)',
            color: 'var(--td-text-primary)',
            border: '1px solid var(--td-border)',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1,
            transition: 'all 0.15s ease',
          }}
        >
          <RefreshCw
            size={14}
            style={{
              animation: loading ? 'spin 0.8s linear infinite' : 'none',
            }}
          />
          Sync
        </button>

        <button
          onClick={onAddTask}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 16px',
            borderRadius: '8px',
            fontSize: '13px',
            fontWeight: 600,
            fontFamily: "'DM Sans', sans-serif",
            backgroundColor: 'var(--td-burgundy)',
            color: 'var(--td-white)',
            border: 'none',
            cursor: 'pointer',
            transition: 'background-color 0.15s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--td-burgundy-light)'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = 'var(--td-burgundy)'}
        >
          + Task
        </button>
      </div>
    </header>
  )
}
