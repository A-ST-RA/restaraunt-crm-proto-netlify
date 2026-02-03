import { useNavigate } from 'react-router-dom'
import { List, Section, Cell, Button } from '@telegram-apps/telegram-ui'
import { REGIONS, POINTS_BY_REGION } from '../../data/mock'

export default function RegionSchedule() {
  const navigate = useNavigate()

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Расписание региона</h2>
      <p style={{ marginBottom: 16, opacity: 0.8 }}>
        Таблица по точкам • Даты / смены / сотрудники • Подсветка «дыр»
      </p>
      <List>
        {REGIONS.map(region => {
          const points = POINTS_BY_REGION[region.id] || []
          return (
            <Section key={region.id} header={region.name}>
              {points.map(point => (
                <Cell
                  key={point.id}
                  subtitle={point.concept}
                  onClick={() => navigate(`/admin/point/${point.id}`)}
                  after="→"
                >
                  {point.name}
                </Cell>
              ))}
            </Section>
          )
        })}
      </List>
      <Button size="l" style={{ marginTop: 24 }} onClick={() => navigate('/admin')}>
        Назад
      </Button>
    </div>
  )
}
