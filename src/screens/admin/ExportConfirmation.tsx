import { useNavigate } from 'react-router-dom'
import { Button, Banner } from '@telegram-apps/telegram-ui'
import { SCHEDULE_DATA } from '../../data/mock'

export default function ExportConfirmation() {
  const navigate = useNavigate()
  const hasGaps = SCHEDULE_DATA.gaps > 0

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Экспорт / подтверждение</h2>
      {hasGaps && (
        <Banner
          header="Внимание"
          description={`Есть незакрытые смены (${SCHEDULE_DATA.gaps}). Отправка заблокирована.`}
          style={{ marginBottom: 24 }}
        />
      )}
      <Button
        size="l"
        mode="filled"
        disabled={hasGaps}
        onClick={() => alert('Отправлено старшему!')}
      >
        Отправить старшему
      </Button>
      <Button size="l" style={{ marginTop: 16 }} onClick={() => navigate('/admin')}>
        Назад
      </Button>
    </div>
  )
}
