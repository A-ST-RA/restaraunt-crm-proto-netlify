import { useNavigate } from 'react-router-dom'
import { Button, Placeholder, Blockquote } from '@telegram-apps/telegram-ui'

export default function ConfirmationScreen() {
  const navigate = useNavigate()

  return (
    <div style={{ padding: 16 }}>
      <h2 style={{ margin: '0 0 16px' }}>Подтверждение данных</h2>
      <Blockquote style={{ marginBottom: 24 }}>
        Я подтверждаю выход на выбранные смены и обязуюсь соблюдать график и правила работы точки.
      </Blockquote>
      <Placeholder description="Нажмите для подтверждения">
        <Button
          size="l"
          mode="filled"
          onClick={() => navigate('/my-shifts')}
        >
          Подтвердить выход на смены
        </Button>
      </Placeholder>
    </div>
  )
}
