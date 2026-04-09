import React, { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { useSheets } from '../../hooks/useSheets.js'
import Avatar from '../ui/Avatar.jsx'

const AVATAR_COLORS = [
  '#6B0F1A', '#8B2030', '#4A0810', '#C9A96E', '#2D6A4F',
  '#1A1A2E', '#5B4A42', '#7A6F65', '#3D5A80', '#8B5E3C',
]

export default function CollaboratorPanel() {
  const { workload, activeUser, setActiveUser } = useApp()
  const { createCollaborator } = useSheets()
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', role: '', location: '', avatar_initials: '', color_hex: AVATAR_COLORS[0] })
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    setSubmitting(true)
    try {
      const initials = form.avatar_initials.trim() || form.name.trim().slice(0, 2).toUpperCase()
      await createCollaborator({ ...form, avatar_initials: initials, id: Date.now().toString() })
      setForm({ name: '', role: '', location: '', avatar_initials: '', color_hex: AVATAR_COLORS[0] })
      setShowForm(false)
    } catch {
      // toast shown by hook
    } finally {
      setSubmitting(false)
    }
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
        Team
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {workload.map(c => {
          const isActive = activeUser === c.name
          return (
            <button
              key={c.id || c.name}
              onClick={() => setActiveUser(isActive ? null : c.name)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 10px',
                borderRadius: '8px',
                background: isActive ? 'rgba(107,15,26,0.08)' : 'transparent',
                border: `1px solid ${isActive ? 'var(--td-burgundy)' : 'transparent'}`,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease',
                width: '100%',
              }}
              onMouseEnter={e => {
                if (!isActive) e.currentTarget.style.background = 'rgba(0,0,0,0.04)'
              }}
              onMouseLeave={e => {
                if (!isActive) e.currentTarget.style.background = 'transparent'
              }}
            >
              <Avatar
                initials={c.avatar_initials || c.name?.slice(0, 2)}
                color={c.color_hex}
                size={32}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--td-text-primary)', truncate: true }}>
                  {c.name}
                </div>
                {c.role && (
                  <div style={{ fontSize: '11px', color: 'var(--td-text-muted)' }}>{c.role}</div>
                )}
                {c.location && (
                  <div style={{ fontSize: '11px', color: 'var(--td-text-muted)' }}>{c.location}</div>
                )}
              </div>
              {c.taskCount > 0 && (
                <span
                  style={{
                    backgroundColor: 'var(--td-burgundy)',
                    color: 'var(--td-white)',
                    borderRadius: '12px',
                    padding: '1px 7px',
                    fontSize: '11px',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {c.taskCount}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {showForm ? (
        <form
          onSubmit={handleSubmit}
          style={{
            marginTop: '12px',
            backgroundColor: 'var(--td-white)',
            border: '1px solid var(--td-border)',
            borderRadius: '8px',
            padding: '12px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--td-text-primary)' }}>
              New Collaborator
            </span>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              style={{ color: 'var(--td-text-muted)', cursor: 'pointer' }}
            >
              <X size={14} />
            </button>
          </div>

          {[
            { key: 'name', placeholder: 'Full name *', required: true },
            { key: 'role', placeholder: 'Role' },
            { key: 'location', placeholder: 'Location' },
            { key: 'avatar_initials', placeholder: 'Initials (e.g. TD)' },
          ].map(field => (
            <input
              key={field.key}
              placeholder={field.placeholder}
              required={field.required}
              value={form[field.key]}
              onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
              style={{
                width: '100%',
                padding: '6px 8px',
                marginBottom: '6px',
                border: '1px solid var(--td-border)',
                borderRadius: '6px',
                fontSize: '12px',
                fontFamily: "'DM Sans', sans-serif",
                color: 'var(--td-text-primary)',
                outline: 'none',
              }}
            />
          ))}

          <div style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '11px', color: 'var(--td-text-muted)', marginBottom: '4px' }}>Avatar color</div>
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              {AVATAR_COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setForm(prev => ({ ...prev, color_hex: color }))}
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: color,
                    border: form.color_hex === color ? '2px solid var(--td-text-primary)' : '2px solid transparent',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            style={{
              width: '100%',
              padding: '7px',
              backgroundColor: 'var(--td-burgundy)',
              color: 'var(--td-white)',
              border: 'none',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
              cursor: submitting ? 'not-allowed' : 'pointer',
              opacity: submitting ? 0.7 : 1,
            }}
          >
            {submitting ? 'Adding…' : 'Add Collaborator'}
          </button>
        </form>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginTop: '10px',
            padding: '6px 10px',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: 500,
            fontFamily: "'DM Sans', sans-serif",
            color: 'var(--td-burgundy)',
            backgroundColor: 'transparent',
            border: '1px dashed var(--td-burgundy)',
            cursor: 'pointer',
            width: '100%',
            justifyContent: 'center',
          }}
        >
          <Plus size={12} />
          Colaborador
        </button>
      )}
    </div>
  )
}
