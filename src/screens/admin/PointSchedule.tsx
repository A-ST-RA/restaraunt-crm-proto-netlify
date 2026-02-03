import { useParams, useNavigate } from 'react-router-dom'
import { List, Section, Cell, Button } from '@telegram-apps/telegram-ui'
import { POINTS_BY_REGION, REGIONS, ASSIGNMENTS, EMPLOYEES } from '../../data/mock'

export default function PointSchedule() {
  const { pointId } = useParams()
  const navigate = useNavigate()

  const point = Object.values(POINTS_BY_REGION)
    .flat()
    .find(p => p.id === pointId)
  const region = point && REGIONS.find(r => POINTS_BY_REGION[r.id]?.some(p => p.id === pointId))

  const pointAssignments = ASSIGNMENTS.filter(a => a.pointId === pointId)
  const getEmployeeName = (id: string) => EMPLOYEES.find(e => e.id === id)?.name ?? '—'

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Расписание точки</h2>
      <p style={{ marginBottom: 16, opacity: 0.8 }}>
        {point?.name} • {region?.name}
      </p>
      <List>
        <Section header="Кто куда поставлен">
          {pointAssignments.length > 0 ? (
            pointAssignments.map((a, i) => (
              <Cell key={i} subtitle={a.time}>
                {a.date} — {getEmployeeName(a.employeeId)}
              </Cell>
            ))
          ) : (
            <Cell subtitle="Нет назначений">—</Cell>
          )}
        </Section>
        <Section header="Свободные слоты (дыры)">
          <Cell subtitle="Требуется назначение">
            04.02 • 09:00–15:00
          </Cell>
          <Cell subtitle="Требуется назначение">
            05.02 • 21:00–03:00
          </Cell>
        </Section>
      </List>
      <Button size="l" style={{ marginTop: 24 }} onClick={() => navigate('/admin/schedule')}>
        Назад
      </Button>
    </div>
  )
}
