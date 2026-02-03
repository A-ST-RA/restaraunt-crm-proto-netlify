import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

export interface SelectedRegion {
  id: string
  name: string
}

export interface SelectedPoint {
  id: string
  name: string
  regionId: string
}

export interface Shift {
  id: string
  date: string
  time: string
  pointName: string
  regionName: string
  status: 'free' | 'busy'
}

export interface AppState {
  mode: 'employee' | 'admin'
  selectedRegions: SelectedRegion[]
  selectedPoints: SelectedPoint[]
  selectedWeek: 'current' | 'next'
  selectedShifts: Shift[]
  waitlistShifts: Shift[]
}

interface AppContextType {
  state: AppState
  setMode: (mode: 'employee' | 'admin') => void
  addRegion: (region: SelectedRegion) => void
  removeRegion: (regionId: string) => void
  addPoint: (point: SelectedPoint) => void
  removePoint: (pointId: string) => void
  setSelectedWeek: (week: 'current' | 'next') => void
  addShift: (shift: Shift) => void
  removeShift: (shiftId: string) => void
  addWaitlistShift: (shift: Shift) => void
}

const defaultState: AppState = {
  mode: 'employee',
  selectedRegions: [],
  selectedPoints: [],
  selectedWeek: 'current',
  selectedShifts: [],
  waitlistShifts: [],
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState)

  const setMode = (mode: 'employee' | 'admin') => {
    setState(s => ({ ...s, mode }))
  }

  const addRegion = (region: SelectedRegion) => {
    setState(s => ({
      ...s,
      selectedRegions: s.selectedRegions.some(r => r.id === region.id)
        ? s.selectedRegions
        : [...s.selectedRegions, region],
    }))
  }

  const removeRegion = (regionId: string) => {
    setState(s => ({
      ...s,
      selectedRegions: s.selectedRegions.filter(r => r.id !== regionId),
    }))
  }

  const addPoint = (point: SelectedPoint) => {
    setState(s => ({
      ...s,
      selectedPoints: s.selectedPoints.some(p => p.id === point.id)
        ? s.selectedPoints
        : [...s.selectedPoints, point],
    }))
  }

  const removePoint = (pointId: string) => {
    setState(s => ({
      ...s,
      selectedPoints: s.selectedPoints.filter(p => p.id !== pointId),
    }))
  }

  const setSelectedWeek = (week: 'current' | 'next') => {
    setState(s => ({ ...s, selectedWeek: week }))
  }

  const addShift = (shift: Shift) => {
    setState(s => ({
      ...s,
      selectedShifts: [...s.selectedShifts, shift],
    }))
  }

  const removeShift = (shiftId: string) => {
    setState(s => ({
      ...s,
      selectedShifts: s.selectedShifts.filter(sh => sh.id !== shiftId),
    }))
  }

  const addWaitlistShift = (shift: Shift) => {
    setState(s => ({
      ...s,
      waitlistShifts: s.waitlistShifts.some(w => w.id === shift.id)
        ? s.waitlistShifts
        : [...s.waitlistShifts, shift],
    }))
  }

  return (
    <AppContext.Provider
      value={{
        state,
        setMode,
        addRegion,
        removeRegion,
        addPoint,
        removePoint,
        setSelectedWeek,
        addShift,
        removeShift,
        addWaitlistShift,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
