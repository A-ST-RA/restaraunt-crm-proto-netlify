import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { List, Section, Cell, Button } from '@telegram-apps/telegram-ui'
import { useApp } from '../../context/AppContext'
import { REGIONS, getAllFreeShifts } from '../../data/mock'

export default function FreeShiftsOtherRegions() {
  const navigate = useNavigate()
  const { state, addShift } = useApp()
  const [timeFilter, setTimeFilter] = useState<string | null>(null)

  const myRegionIds = state.selectedRegions.map(r => r.id)
  const otherRegions = REGIONS.filter(r => !myRegionIds.includes(r.id))
  let shifts = getAllFreeShifts(otherRegions, state.selectedWeek)

  if (timeFilter) {
    shifts = shifts.filter(s => s.time === timeFilter)
  }

  const times = [...new Set(shifts.map(s => s.time))]

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Свободные смены в других регионах</h2>
      <p style={{ marginBottom: 16, opacity: 0.8 }}>
        Фильтр по времени
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <Button
          size="s"
          mode={!timeFilter ? 'filled' : 'outline'}
          onClick={() => setTimeFilter(null)}
        >
          Все
        </Button>
        {times.map(t => (
          <Button
            key={t}
            size="s"
            mode={timeFilter === t ? 'filled' : 'outline'}
            onClick={() => setTimeFilter(t)}
          >
            {t}
          </Button>
        ))}
      </div>
      <List>
        <Section>
          {shifts.map(shift => (
            <Cell
              key={shift.id}
              subtitle={`${shift.pointName}, ${shift.regionName}`}
              onClick={() => {
                addShift(shift)
                navigate('/shifts')
              }}
            >
              {shift.date} • {shift.time}
            </Cell>
          ))}
        </Section>
      </List>
      <Button size="l" style={{ marginTop: 24 }} onClick={() => navigate('/shifts')}>
        Назад к моим сменам
      </Button>
    </div>
  )
}
