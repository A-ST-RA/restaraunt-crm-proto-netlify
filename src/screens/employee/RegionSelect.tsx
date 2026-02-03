import { useNavigate } from 'react-router-dom'
import { List, Section, Cell, Button } from '@telegram-apps/telegram-ui'
import { useApp } from '../../context/AppContext'
import { REGIONS } from '../../data/mock'

export default function RegionSelect() {
  const navigate = useNavigate()
  const { state, addRegion, removeRegion } = useApp()

  const toggleRegion = (id: string, name: string) => {
    if (state.selectedRegions.some(r => r.id === id)) {
      removeRegion(id)
    } else {
      addRegion({ id, name })
    }
  }

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Выбор региона</h2>
      <p style={{ marginBottom: 16, opacity: 0.8 }}>
        Можно выбрать несколько регионов
      </p>
      <List>
        <Section>
          {REGIONS.map(r => (
            <Cell
              key={r.id}
              onClick={() => toggleRegion(r.id, r.name)}
              after={state.selectedRegions.some(s => s.id === r.id) ? '✓' : undefined}
            >
              {r.name}
            </Cell>
          ))}
        </Section>
      </List>
      <div style={{ marginTop: 24 }}>
        <Button
          size="l"
          mode="filled"
          disabled={state.selectedRegions.length === 0}
          onClick={() => navigate('/points')}
        >
          Далее: Выбор точки
        </Button>
      </div>
    </div>
  )
}
