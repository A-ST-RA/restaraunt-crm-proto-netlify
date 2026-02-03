import { useNavigate } from 'react-router-dom'
import { List, Section, Cell, Card, Progress } from '@telegram-apps/telegram-ui'
import { SCHEDULE_DATA } from '../../data/mock'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const fillPercent = Math.round((SCHEDULE_DATA.filledSlots / SCHEDULE_DATA.totalSlots) * 100)

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Дашборд</h2>
      <Card style={{ marginBottom: 24 }}>
        <div style={{ padding: 16 }}>
          <h3 style={{ margin: '0 0 8px' }}>Статус заполнения расписания</h3>
          <Progress value={fillPercent} style={{ marginBottom: 8 }} />
          <p style={{ margin: 0, fontSize: 14, opacity: 0.8 }}>
            {SCHEDULE_DATA.filledSlots} / {SCHEDULE_DATA.totalSlots} смен • Дыр: {SCHEDULE_DATA.gaps}
          </p>
        </div>
      </Card>
      <List>
        <Section header="Действия">
          <Cell
            onClick={() => navigate('/admin/schedule')}
            after="→"
          >
            Расписание региона
          </Cell>
          <Cell
            onClick={() => navigate('/admin/waitlist')}
            after="→"
          >
            Лист ожидания
          </Cell>
          <Cell
            onClick={() => navigate('/admin/adjust')}
            after="→"
          >
            Корректировка смен
          </Cell>
          <Cell
            onClick={() => navigate('/admin/export')}
            after="→"
          >
            Экспорт / подтверждение
          </Cell>
        </Section>
      </List>
    </div>
  )
}
