import { useNavigate } from 'react-router-dom'
import { List, Section, Cell, Button, Placeholder } from '@telegram-apps/telegram-ui'
import { EMPLOYEES, REGIONS } from '../../data/mock'

export default function ShiftAdjustment() {
  const navigate = useNavigate()

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Корректировка смен</h2>
      <p style={{ marginBottom: 16, opacity: 0.8 }}>
        Ручное добавление сотрудника • Межрегиональные договорённости
      </p>
      <Placeholder description="Выберите слот для назначения">
        <List>
          <Section header="Доступные сотрудники">
            {EMPLOYEES.map(e => (
              <Cell key={e.id}>{e.name}</Cell>
            ))}
          </Section>
          <Section header="Регионы">
            {REGIONS.map(r => (
              <Cell key={r.id} after="→">
                {r.name}
              </Cell>
            ))}
          </Section>
        </List>
      </Placeholder>
      <Button size="l" style={{ marginTop: 24 }} onClick={() => navigate('/admin')}>
        Назад
      </Button>
    </div>
  )
}
