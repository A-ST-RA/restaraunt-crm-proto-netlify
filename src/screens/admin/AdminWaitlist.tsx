import { useNavigate } from 'react-router-dom'
import { List, Section, Cell, Button } from '@telegram-apps/telegram-ui'
import { WAITLIST_ITEMS } from '../../data/mock'

export default function AdminWaitlist() {
  const navigate = useNavigate()

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Лист ожидания</h2>
      <p style={{ marginBottom: 16, opacity: 0.8 }}>
        Сотрудники, готовые выйти • По времени / региону
      </p>
      <List>
        <Section>
          {WAITLIST_ITEMS.map(item => (
            <Cell
              key={item.id}
              subtitle={`${item.region} • ${item.time} • ${item.date}`}
            >
              {item.employeeName}
            </Cell>
          ))}
        </Section>
      </List>
      <Button size="l" style={{ marginTop: 24 }} onClick={() => navigate('/admin')}>
        Назад
      </Button>
    </div>
  )
}
