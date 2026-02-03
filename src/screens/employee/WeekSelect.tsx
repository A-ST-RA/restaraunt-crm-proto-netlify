import { useNavigate } from 'react-router-dom'
import { List, Section, Cell, Button } from '@telegram-apps/telegram-ui'
import { useApp } from '../../context/AppContext'

export default function WeekSelect() {
  const navigate = useNavigate()
  const { state, setSelectedWeek } = useApp()

  const currentStart = new Date()
  const nextStart = new Date(currentStart)
  nextStart.setDate(nextStart.getDate() + 7)

  const formatWeek = (d: Date) => {
    const end = new Date(d)
    end.setDate(end.getDate() + 6)
    return `${d.toLocaleDateString('ru-RU', { day: '2-digit', month: 'short' })} — ${end.toLocaleDateString('ru-RU', { day: '2-digit', month: 'short' })}`
  }

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Выбор недели / периода</h2>
      <List>
        <Section>
          <Cell
            subtitle={formatWeek(currentStart)}
            onClick={() => setSelectedWeek('current')}
            after={state.selectedWeek === 'current' ? '✓' : undefined}
          >
            Текущая неделя
          </Cell>
          <Cell
            subtitle={formatWeek(nextStart)}
            onClick={() => setSelectedWeek('next')}
            after={state.selectedWeek === 'next' ? '✓' : undefined}
          >
            Следующая неделя
          </Cell>
        </Section>
      </List>
      <div style={{ marginTop: 24 }}>
        <Button
          size="l"
          mode="filled"
          onClick={() => navigate('/shifts')}
        >
          Далее: Выбор смен
        </Button>
      </div>
    </div>
  )
}
