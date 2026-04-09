import React, { useState, useCallback } from 'react'
import { useApp } from './context/AppContext.jsx'
import Header from './components/layout/Header.jsx'
import Sidebar from './components/layout/Sidebar.jsx'
import TimelineBoard from './components/timeline/TimelineBoard.jsx'
import TasksTable from './components/tasks/TasksTable.jsx'
import TaskModal from './components/tasks/TaskModal.jsx'
import Toast from './components/ui/Toast.jsx'
import LoadingSpinner from './components/ui/LoadingSpinner.jsx'

export default function App() {
  const { loading, toast, hideToast } = useApp()
  const [modal, setModal] = useState({ open: false, mode: 'create', task: null })

  const openCreate = useCallback(() => {
    setModal({ open: true, mode: 'create', task: null })
  }, [])

  const openEdit = useCallback((task) => {
    setModal({ open: true, mode: 'edit', task })
  }, [])

  const closeModal = useCallback(() => {
    setModal(prev => ({ ...prev, open: false }))
  }, [])

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: 'var(--td-bg-app)',
      }}
    >
      {/* Header */}
      <Header onAddTask={openCreate} />

      {/* Body */}
      <div
        style={{
          display: 'flex',
          flex: 1,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <main
          style={{
            flex: 1,
            overflowY: 'auto',
            backgroundColor: 'var(--td-cream-soft)',
          }}
        >
          {loading ? (
            <LoadingSpinner />
          ) : (
            <>
              <TimelineBoard onEditTask={openEdit} />
              <div style={{ borderTop: '1px solid var(--td-border)', margin: '0 28px' }} />
              <TasksTable onEditTask={openEdit} />
            </>
          )}
        </main>
      </div>

      {/* Modal */}
      {modal.open && (
        <TaskModal
          mode={modal.mode}
          task={modal.task}
          onClose={closeModal}
        />
      )}

      {/* Toast */}
      <Toast
        message={toast.message}
        visible={toast.visible}
        onHide={hideToast}
      />
    </div>
  )
}
