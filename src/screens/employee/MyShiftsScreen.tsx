import { useNavigate } from 'react-router-dom'
import { List, Section, Cell, Button } from '@telegram-apps/telegram-ui'
import { useApp } from '../../context/AppContext'

export default function MyShiftsScreen() {
  const navigate = useNavigate()
  const { state } = useApp()

  const shifts = state.selectedShifts
  const hoursPerShift = 6
  const totalHours = shifts.length * hoursPerShift

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Мои смены</h2>
      <p style={{ marginBottom: 16, opacity: 0.8 }}>
        Часов в неделю: <strong>{totalHours}</strong>
      </p>
      <List>
        <Section header={`Итого: ${shifts.length} смен`}>
          {shifts.map(shift => (
            <Cell key={shift.id} subtitle={`${shift.pointName}, ${shift.regionName}`}>
              {shift.date} • {shift.time}
            </Cell>
          ))}
        </Section>
      </List>
      <Button size="l" style={{ marginTop: 24 }} onClick={() => navigate('/')}>
        На главную
      </Button>
    </div>
  )
}
