export const REGIONS = [
  { id: '1', name: 'Москва' },
  { id: '2', name: 'Санкт-Петербург' },
  { id: '3', name: 'Казань' },
  { id: '4', name: 'Новосибирск' },
]

export const POINTS_BY_REGION: Record<string, { id: string; name: string; concept?: string }[]> = {
  '1': [
    { id: 'p1-1', name: 'ТЦ Атриум', concept: 'Фастфуд' },
    { id: 'p1-2', name: 'Метрополис', concept: 'Кафе' },
    { id: 'p1-3', name: 'Европейский', concept: 'Ресторан' },
  ],
  '2': [
    { id: 'p2-1', name: 'Галерея', concept: 'Фастфуд' },
    { id: 'p2-2', name: 'Невский центр', concept: 'Кафе' },
  ],
  '3': [
    { id: 'p3-1', name: 'Кольцо', concept: 'Фастфуд' },
  ],
  '4': [
    { id: 'p4-1', name: 'Аура', concept: 'Кафе' },
    { id: 'p4-2', name: 'Мега', concept: 'Ресторан' },
  ],
}

const SHIFT_TIMES = ['09:00–15:00', '15:00–21:00', '21:00–03:00']

function generateShifts(regionId: string, pointId: string, regionName: string, pointName: string, weekOffset: number) {
  const shifts: { id: string; date: string; time: string; pointName: string; regionName: string; status: 'free' | 'busy' }[] = []
  const start = new Date()
  start.setDate(start.getDate() + weekOffset * 7)
  let idx = 0
  for (let d = 0; d < 7; d++) {
    const date = new Date(start)
    date.setDate(start.getDate() + d)
    const dateStr = date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' })
    for (const time of SHIFT_TIMES) {
      shifts.push({
        id: `s-${regionId}-${pointId}-${idx}`,
        date: dateStr,
        time,
        pointName,
        regionName,
        status: Math.random() > 0.6 ? 'free' : 'busy',
      })
      idx++
    }
  }
  return shifts
}

export function getShiftsForPoint(regionId: string, pointId: string, week: 'current' | 'next') {
  const region = REGIONS.find(r => r.id === regionId)
  const points = POINTS_BY_REGION[regionId] || []
  const point = points.find(p => p.id === pointId)
  if (!region || !point) return []
  return generateShifts(regionId, pointId, region.name, point.name, week === 'current' ? 0 : 1)
}

export function getAllFreeShifts(regions: { id: string; name: string }[], week: 'current' | 'next') {
  const all: ReturnType<typeof generateShifts> = []
  for (const region of regions) {
    const points = POINTS_BY_REGION[region.id] || []
    for (const point of points) {
      all.push(...generateShifts(region.id, point.id, region.name, point.name, week === 'current' ? 0 : 1))
    }
  }
  return all.filter(s => s.status === 'free')
}

export const MIN_SHIFTS_REQUIRED = 3

// Admin mock data
export const SCHEDULE_DATA = {
  totalSlots: 84,
  filledSlots: 62,
  gaps: 22,
}

export const EMPLOYEES = [
  { id: 'e1', name: 'Иван Петров' },
  { id: 'e2', name: 'Мария Сидорова' },
  { id: 'e3', name: 'Алексей Козлов' },
  { id: 'e4', name: 'Елена Новикова' },
]

export const ASSIGNMENTS: { pointId: string; date: string; time: string; employeeId: string }[] = [
  { pointId: 'p1-1', date: '03.02', time: '09:00–15:00', employeeId: 'e1' },
  { pointId: 'p1-1', date: '03.02', time: '15:00–21:00', employeeId: 'e2' },
  { pointId: 'p1-2', date: '03.02', time: '09:00–15:00', employeeId: 'e3' },
]

export const WAITLIST_ITEMS = [
  { id: 'w1', employeeName: 'Ольга Волкова', region: 'Москва', time: '09:00–15:00', date: '05.02' },
  { id: 'w2', employeeName: 'Дмитрий Смирнов', region: 'Москва', time: '15:00–21:00', date: '06.02' },
]
