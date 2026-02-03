import { useNavigate } from 'react-router-dom'
import { List, Section, Cell, Button } from '@telegram-apps/telegram-ui'
import { useApp } from '../../context/AppContext'
import { POINTS_BY_REGION } from '../../data/mock'

export default function PointSelect() {
  const navigate = useNavigate()
  const { state, addPoint, removePoint } = useApp()

  const points = state.selectedRegions.flatMap(region => {
    const list = POINTS_BY_REGION[region.id] || []
    return list.map(p => ({
      ...p,
      regionId: region.id,
      regionName: region.name,
    }))
  })

  const togglePoint = (point: { id: string; name: string; regionId: string; concept?: string }) => {
    if (state.selectedPoints.some(p => p.id === point.id)) {
      removePoint(point.id)
    } else {
      addPoint({
        id: point.id,
        name: point.name,
        regionId: point.regionId,
      })
    }
  }

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Выбор точки</h2>
      <p style={{ marginBottom: 16, opacity: 0.8 }}>
        Точки в выбранных регионах
      </p>
      <List>
        <Section>
          {points.map(p => (
            <Cell
              key={p.id}
              subtitle={p.concept}
              onClick={() => togglePoint(p)}
              after={state.selectedPoints.some(s => s.id === p.id) ? '✓' : undefined}
            >
              {p.name} ({p.regionName})
            </Cell>
          ))}
        </Section>
      </List>
      <div style={{ marginTop: 24 }}>
        <Button
          size="l"
          mode="filled"
          disabled={state.selectedPoints.length === 0}
          onClick={() => navigate('/week')}
        >
          Далее: Выбор недели
        </Button>
      </div>
    </div>
  )
}
