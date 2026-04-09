import { useCallback } from 'react'
import { sheetsApi } from '../lib/sheets.js'
import { useApp } from '../context/AppContext.jsx'

export function useSheets() {
  const { setTasks, setCollaborators, setKpis, showToast } = useApp()

  const createTask = useCallback(async (data) => {
    try {
      const result = await sheetsApi.createTask(data)
      const newTask = Array.isArray(result?.data) ? result.data[0] : { ...data }
      setTasks(prev => [...prev, newTask])
      showToast('Task created successfully')
      return newTask
    } catch (err) {
      showToast('Failed to create task')
      throw err
    }
  }, [setTasks, showToast])

  const updateTask = useCallback(async (id, data) => {
    try {
      await sheetsApi.updateTask(id, data)
      setTasks(prev => prev.map(t => t.id === id ? { ...t, ...data } : t))
      showToast('Task updated successfully')
    } catch (err) {
      showToast('Failed to update task')
      throw err
    }
  }, [setTasks, showToast])

  const deleteTask = useCallback(async (id) => {
    try {
      await sheetsApi.deleteTask(id)
      setTasks(prev => prev.filter(t => t.id !== id))
      showToast('Task deleted')
    } catch (err) {
      showToast('Failed to delete task')
      throw err
    }
  }, [setTasks, showToast])

  const createCollaborator = useCallback(async (data) => {
    try {
      const result = await sheetsApi.createCollaborator(data)
      const newCollab = Array.isArray(result?.data) ? result.data[0] : { ...data }
      setCollaborators(prev => [...prev, newCollab])
      showToast('Collaborator added')
      return newCollab
    } catch (err) {
      showToast('Failed to add collaborator')
      throw err
    }
  }, [setCollaborators, showToast])

  const updateKPI = useCallback(async (id, value) => {
    try {
      await sheetsApi.updateKPI(id, value)
      setKpis(prev => prev.map(k => k.id === id ? { ...k, value, updated_at: new Date().toISOString() } : k))
      showToast('KPI updated')
    } catch (err) {
      showToast('Failed to update KPI')
      throw err
    }
  }, [setKpis, showToast])

  return {
    createTask,
    updateTask,
    deleteTask,
    createCollaborator,
    updateKPI,
  }
}
