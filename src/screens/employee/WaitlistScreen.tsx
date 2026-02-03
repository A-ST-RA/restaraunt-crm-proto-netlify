import { useNavigate } from 'react-router-dom'
import { List, Section, Cell, Button, Placeholder } from '@telegram-apps/telegram-ui'
import { useApp } from '../../context/AppContext'

export default function WaitlistScreen() {
  const navigate = useNavigate()
  const { state } = useApp()

  if (state.waitlistShifts.length === 0) {
    return (
      <Placeholder
        header="Лист ожидания"
        description="Сюда попадают смены, на которые вы встали в ожидание. Пока пусто."
      >
        <Button size="l" onClick={() => navigate('/shifts')}>
          К выбору смен
        </Button>
      </Placeholder>
    )
  }

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Лист ожидания</h2>
      <p style={{ marginBottom: 16, opacity: 0.8 }}>
        Вы в ожидании на эти смены. При освобождении — уведомление.
      </p>
      <List>
        <Section>
          {state.waitlistShifts.map(shift => (
            <Cell key={shift.id} subtitle={`${shift.pointName}, ${shift.regionName}`}>
              {shift.date} • {shift.time}
            </Cell>
          ))}
        </Section>
      </List>
      <Button size="l" style={{ marginTop: 24 }} onClick={() => navigate('/shifts')}>
        Назад к сменам
      </Button>
    </div>
  )
}
