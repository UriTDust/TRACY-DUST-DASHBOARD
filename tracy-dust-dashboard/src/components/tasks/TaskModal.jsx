import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { useSheets } from '../../hooks/useSheets.js'
import { PHASES } from '../layout/Sidebar.jsx'

const EMPTY_FORM = {
  title: '',
  owner: '',
  deadline: '',
  status: 'not_started',
  timeline_col: 'now',
  phase: '',
  notes: '',
}

export default function TaskModal({ mode, task, onClose }) {
  const { collaborators } = useApp()
  const { createTask, updateTask } = useSheets()
  const [form, setForm] = useState(EMPTY_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (mode === 'edit' && task) {
      setForm({
        title: task.title || '',
        owner: task.owner || '',
        deadline: task.deadline || '',
        status: task.status || 'not_started',
        timeline_col: task.timeline_col || 'now',
        phase: task.phase || '',
        notes: task.notes || '',
      })
    } else {
      setForm(EMPTY_FORM)
    }
    setErrors({})
  }, [mode, task])

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setSubmitting(true)
    try {
      if (mode === 'create') {
        await createTask({ ...form, id: Date.now().toString() })
      } else {
        await updateTask(task.id, form)
      }
      onClose()
    } catch {
      // toast shown by hook
    } finally {
      setSubmitting(false)
    }
  }

  const setField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }))
  }

  // Block body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const inputStyle = {
    width: '100%',
    padding: '9px 12px',
    border: '1px solid var(--td-border)',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: "'DM Sans', sans-serif",
    color: 'var(--td-text-primary)',
    backgroundColor: 'var(--td-white)',
    outline: 'none',
    transition: 'border-color 0.15s ease',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--td-text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '5px',
    fontFamily: "'DM Sans', sans-serif",
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(28, 20, 16, 0.55)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '580px',
          backgroundColor: 'var(--td-white)',
          borderRadius: '16px 16px 0 0',
          padding: '28px 28px 32px',
          maxHeight: '90vh',
          overflowY: 'auto',
          animation: 'slideUp 0.25s ease',
        }}
      >
        {/* Modal header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '24px',
          }}
        >
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 600,
              fontSize: '24px',
              color: 'var(--td-text-primary)',
            }}
          >
            {mode === 'create' ? 'New Task' : 'Edit Task'}
          </h2>
          <button
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: 'var(--td-cream)',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--td-text-muted)',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {/* Title */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Title *</label>
              <input
                value={form.title}
                onChange={e => setField('title', e.target.value)}
                placeholder="Task title"
                style={{
                  ...inputStyle,
                  borderColor: errors.title ? '#DC2626' : 'var(--td-border)',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--td-burgundy)'}
                onBlur={e => e.target.style.borderColor = errors.title ? '#DC2626' : 'var(--td-border)'}
              />
              {errors.title && (
                <div style={{ fontSize: '12px', color: '#DC2626', marginTop: '4px' }}>{errors.title}</div>
              )}
            </div>

            {/* Owner */}
            <div>
              <label style={labelStyle}>Owner</label>
              <select
                value={form.owner}
                onChange={e => setField('owner', e.target.value)}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--td-burgundy)'}
                onBlur={e => e.target.style.borderColor = 'var(--td-border)'}
              >
                <option value="">— No owner —</option>
                {collaborators.map(c => (
                  <option key={c.id || c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Deadline */}
            <div>
              <label style={labelStyle}>Deadline</label>
              <input
                type="date"
                value={form.deadline}
                onChange={e => setField('deadline', e.target.value)}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--td-burgundy)'}
                onBlur={e => e.target.style.borderColor = 'var(--td-border)'}
              />
            </div>

            {/* Status */}
            <div>
              <label style={labelStyle}>Status</label>
              <select
                value={form.status}
                onChange={e => setField('status', e.target.value)}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--td-burgundy)'}
                onBlur={e => e.target.style.borderColor = 'var(--td-border)'}
              >
                <option value="not_started">Not started</option>
                <option value="in_progress">In progress</option>
                <option value="done">Done</option>
              </select>
            </div>

            {/* Timeline */}
            <div>
              <label style={labelStyle}>Timeline</label>
              <select
                value={form.timeline_col}
                onChange={e => setField('timeline_col', e.target.value)}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--td-burgundy)'}
                onBlur={e => e.target.style.borderColor = 'var(--td-border)'}
              >
                <option value="now">Now</option>
                <option value="next">Next</option>
                <option value="later">Later</option>
              </select>
            </div>

            {/* Phase */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Phase</label>
              <select
                value={form.phase}
                onChange={e => setField('phase', e.target.value)}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--td-burgundy)'}
                onBlur={e => e.target.style.borderColor = 'var(--td-border)'}
              >
                <option value="">— No phase —</option>
                {PHASES.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            {/* Notes */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Notes</label>
              <textarea
                value={form.notes}
                onChange={e => setField('notes', e.target.value)}
                placeholder="Additional notes…"
                rows={3}
                style={{
                  ...inputStyle,
                  resize: 'vertical',
                  lineHeight: '1.5',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--td-burgundy)'}
                onBlur={e => e.target.style.borderColor = 'var(--td-border)'}
              />
            </div>
          </div>

          {/* Actions */}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              justifyContent: 'flex-end',
              marginTop: '24px',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '9px 20px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 500,
                fontFamily: "'DM Sans', sans-serif",
                backgroundColor: 'var(--td-cream)',
                color: 'var(--td-text-primary)',
                border: '1px solid var(--td-border)',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: '9px 24px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 600,
                fontFamily: "'DM Sans', sans-serif",
                backgroundColor: 'var(--td-burgundy)',
                color: 'var(--td-white)',
                border: 'none',
                cursor: submitting ? 'not-allowed' : 'pointer',
                opacity: submitting ? 0.7 : 1,
                transition: 'background-color 0.15s ease',
              }}
              onMouseEnter={e => { if (!submitting) e.currentTarget.style.backgroundColor = 'var(--td-burgundy-light)' }}
              onMouseLeave={e => { if (!submitting) e.currentTarget.style.backgroundColor = 'var(--td-burgundy)' }}
            >
              {submitting ? 'Saving…' : mode === 'create' ? 'Create Task' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
