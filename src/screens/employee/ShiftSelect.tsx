import { useNavigate } from 'react-router-dom'
import { List, Section, Cell, Button, Banner } from '@telegram-apps/telegram-ui'
import { useApp } from '../../context/AppContext'
import { getShiftsForPoint } from '../../data/mock'
import type { Shift } from '../../context/AppContext'
import { MIN_SHIFTS_REQUIRED } from '../../data/mock'

export default function ShiftSelect() {
  const navigate = useNavigate()
  const { state, addShift, removeShift, addWaitlistShift } = useApp()

  const shifts = state.selectedPoints.flatMap(p =>
    getShiftsForPoint(p.regionId, p.id, state.selectedWeek)
  )

  const isSelected = (shift: Shift) => state.selectedShifts.some(s => s.id === shift.id)
  const canSelect = (shift: Shift) => shift.status === 'free'
  const selectedCount = state.selectedShifts.length
  const canProceed = selectedCount >= MIN_SHIFTS_REQUIRED

  const toggleShift = (shift: Shift) => {
    if (!canSelect(shift)) return
    if (isSelected(shift)) {
      removeShift(shift.id)
    } else {
      addShift(shift)
    }
  }

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Выбор смен</h2>
      {!canProceed && selectedCount > 0 && (
        <Banner
          header="Минимум смен"
          description={`Минимум ${MIN_SHIFTS_REQUIRED} смен в неделю. Выбрано: ${selectedCount}`}
          style={{ marginBottom: 16 }}
        />
      )}
      <List>
        <Section header="Свободные смены">
          {shifts.filter(s => s.status === 'free').map(shift => (
            <Cell
              key={shift.id}
              subtitle={`${shift.pointName}, ${shift.regionName}`}
              onClick={() => toggleShift(shift)}
              after={isSelected(shift) ? '✓' : undefined}
              style={{
                backgroundColor: isSelected(shift) ? 'var(--tgui--accent_background)' : undefined,
              }}
            >
              {shift.date} • {shift.time}
            </Cell>
          ))}
        </Section>
        <Section header="Занятые смены (нажмите — в лист ожидания)">
          {shifts.filter(s => s.status === 'busy').map(shift => (
            <Cell
              key={shift.id}
              subtitle={`${shift.pointName} • Встать в ожидание`}
              onClick={() => addWaitlistShift(shift)}
            >
              {shift.date} • {shift.time} — занято
            </Cell>
          ))}
        </Section>
      </List>
      <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Button
          size="l"
          mode="filled"
          disabled={!canProceed}
          onClick={() => navigate('/confirmation')}
        >
          Подтвердить ({selectedCount} смен)
        </Button>
        <Button size="l" mode="outline" onClick={() => navigate('/free-shifts')}>
          Свободные смены в других регионах
        </Button>
        <Button size="l" mode="plain" onClick={() => navigate('/waitlist')}>
          Мой лист ожидания
        </Button>
      </div>
    </div>
  )
}
