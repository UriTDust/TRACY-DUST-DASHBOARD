import React from 'react'
import { Pencil, Trash2, Calendar } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'
import { useSheets } from '../../hooks/useSheets.js'
import StatusBadge from '../ui/StatusBadge.jsx'
import Avatar from '../ui/Avatar.jsx'

function formatDate(dateStr) {
  if (!dateStr) return '—'
  try {
    const d = new Date(dateStr)
    if (isNaN(d)) return dateStr
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  } catch {
    return dateStr
  }
}

export default function TasksTable({ onEditTask }) {
  const { filteredTasks, collaborators } = useApp()
  const { deleteTask } = useSheets()

  const sorted = [...filteredTasks].sort((a, b) => {
    if (!a.deadline) return 1
    if (!b.deadline) return -1
    return new Date(a.deadline) - new Date(b.deadline)
  })

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete task "${task.title}"?`)) return
    try {
      await deleteTask(task.id)
    } catch {
      // toast shown by hook
    }
  }

  return (
    <section style={{ padding: '0 28px 40px' }}>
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
        Tasks
      </h2>

      <div
        style={{
          backgroundColor: 'var(--td-white)',
          border: '1px solid var(--td-border)',
          borderRadius: '12px',
          overflow: 'hidden',
        }}
      >
        {sorted.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '48px',
              fontSize: '14px',
              color: 'var(--td-text-muted)',
              fontStyle: 'italic',
            }}
          >
            No tasks found. Create your first task using the "+ Task" button.
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr
                style={{
                  backgroundColor: 'var(--td-cream)',
                  borderBottom: '2px solid var(--td-border)',
                }}
              >
                {['Task', 'Owner', 'Deadline', 'Status', 'Notes', 'Actions'].map(col => (
                  <th
                    key={col}
                    style={{
                      padding: '10px 14px',
                      textAlign: 'left',
                      fontSize: '11px',
                      fontWeight: 600,
                      fontFamily: "'DM Sans', sans-serif",
                      color: 'var(--td-text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((task, i) => {
                const collab = collaborators.find(c => c.name === task.owner)
                const rowBg = i % 2 === 0 ? '#FFFFFF' : '#FAF7F2'
                return (
                  <tr
                    key={task.id}
                    style={{
                      backgroundColor: rowBg,
                      borderBottom: '1px solid var(--td-border)',
                      transition: 'background-color 0.12s ease',
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#F5EDE5'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = rowBg}
                  >
                    {/* Task title */}
                    <td style={{ padding: '12px 14px', maxWidth: '220px' }}>
                      <div
                        style={{
                          fontSize: '14px',
                          fontWeight: 500,
                          fontFamily: "'DM Sans', sans-serif",
                          color: 'var(--td-text-primary)',
                        }}
                      >
                        {task.title || 'Untitled'}
                      </div>
                      {task.phase && (
                        <div style={{ fontSize: '11px', color: 'var(--td-text-muted)', marginTop: '2px' }}>
                          {task.phase}
                        </div>
                      )}
                    </td>

                    {/* Owner */}
                    <td style={{ padding: '12px 14px', whiteSpace: 'nowrap' }}>
                      {task.owner ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Avatar
                            initials={collab?.avatar_initials || task.owner?.slice(0, 2)}
                            color={collab?.color_hex}
                            size={28}
                          />
                          <span style={{ fontSize: '13px', color: 'var(--td-text-primary)' }}>
                            {task.owner}
                          </span>
                        </div>
                      ) : (
                        <span style={{ fontSize: '13px', color: 'var(--td-text-muted)' }}>—</span>
                      )}
                    </td>

                    {/* Deadline */}
                    <td style={{ padding: '12px 14px', whiteSpace: 'nowrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        {task.deadline && <Calendar size={12} style={{ color: 'var(--td-text-muted)' }} />}
                        <span style={{ fontSize: '13px', color: 'var(--td-text-muted)' }}>
                          {formatDate(task.deadline)}
                        </span>
                      </div>
                    </td>

                    {/* Status */}
                    <td style={{ padding: '12px 14px', whiteSpace: 'nowrap' }}>
                      <StatusBadge status={task.status} />
                    </td>

                    {/* Notes */}
                    <td style={{ padding: '12px 14px', maxWidth: '200px' }}>
                      <span
                        style={{
                          fontSize: '12px',
                          color: 'var(--td-text-muted)',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {task.notes || '—'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td style={{ padding: '12px 14px', whiteSpace: 'nowrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <button
                          onClick={() => onEditTask(task)}
                          title="Edit task"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '30px',
                            height: '30px',
                            borderRadius: '6px',
                            backgroundColor: 'transparent',
                            border: '1px solid var(--td-border)',
                            color: 'var(--td-text-muted)',
                            cursor: 'pointer',
                            transition: 'all 0.12s ease',
                          }}
                          onMouseEnter={e => {
                            e.currentTarget.style.backgroundColor = 'var(--td-cream)'
                            e.currentTarget.style.color = 'var(--td-burgundy)'
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.backgroundColor = 'transparent'
                            e.currentTarget.style.color = 'var(--td-text-muted)'
                          }}
                        >
                          <Pencil size={13} />
                        </button>

                        <button
                          onClick={() => handleDelete(task)}
                          title="Delete task"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '30px',
                            height: '30px',
                            borderRadius: '6px',
                            backgroundColor: 'transparent',
                            border: '1px solid var(--td-border)',
                            color: 'var(--td-text-muted)',
                            cursor: 'pointer',
                            transition: 'all 0.12s ease',
                          }}
                          onMouseEnter={e => {
                            e.currentTarget.style.backgroundColor = '#FEF2F2'
                            e.currentTarget.style.color = '#DC2626'
                            e.currentTarget.style.borderColor = '#FECACA'
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.backgroundColor = 'transparent'
                            e.currentTarget.style.color = 'var(--td-text-muted)'
                            e.currentTarget.style.borderColor = 'var(--td-border)'
                          }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </section>
  )
}
