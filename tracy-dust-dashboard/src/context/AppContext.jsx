import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { sheetsApi } from '../lib/sheets.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [tasks, setTasks] = useState([])
  const [collaborators, setCollaborators] = useState([])
  const [kpis, setKpis] = useState([])
  const [activeUser, setActiveUser] = useState(null)
  const [activePhase, setActivePhase] = useState(null)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState({ visible: false, message: '' })
  const toastTimerRef = useRef(null)

  const showToast = useCallback((message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ visible: true, message })
    toastTimerRef.current = setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }))
    }, 3000)
  }, [])

  const hideToast = useCallback(() => {
    setToast(prev => ({ ...prev, visible: false }))
  }, [])

  const fetchAll = useCallback(async () => {
    setLoading(true)
    try {
      const [tasksData, collabData, kpisData] = await Promise.all([
        sheetsApi.getTasks(),
        sheetsApi.getCollaborators(),
        sheetsApi.getKPIs(),
      ])
      setTasks(Array.isArray(tasksData) ? tasksData : [])
      setCollaborators(Array.isArray(collabData) ? collabData : [])
      setKpis(Array.isArray(kpisData) ? kpisData : [])
    } catch (err) {
      console.error('Failed to fetch data:', err)
      setTasks([])
      setCollaborators([])
      setKpis([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const filteredTasks = useMemo(() => {
    let result = tasks
    if (activeUser) {
      result = result.filter(t => t.owner === activeUser)
    }
    if (activePhase) {
      result = result.filter(t => t.phase === activePhase)
    }
    return result
  }, [tasks, activeUser, activePhase])

  const workload = useMemo(() => {
    return collaborators.map(c => {
      const taskCount = tasks.filter(
        t => t.owner === c.name && t.status !== 'done'
      ).length
      return { ...c, taskCount }
    })
  }, [collaborators, tasks])

  const value = {
    tasks,
    setTasks,
    collaborators,
    setCollaborators,
    kpis,
    setKpis,
    activeUser,
    setActiveUser,
    activePhase,
    setActivePhase,
    loading,
    filteredTasks,
    workload,
    refetch: fetchAll,
    toast,
    showToast,
    hideToast,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
