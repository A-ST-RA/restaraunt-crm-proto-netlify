import { useNavigate } from 'react-router-dom'
import { Placeholder, Button } from '@telegram-apps/telegram-ui'

export default function StartScreen() {
  const navigate = useNavigate()

  return (
    <Placeholder
      header="Добро пожаловать!"
      description="Выберите регион и точку, укажите период и доступные смены. Минимум 3 смены в неделю для подтверждения."
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
        <p style={{ textAlign: 'center', opacity: 0.8 }}>
          Краткая инструкция: Регион → Точка → Неделя → Смены → Подтверждение
        </p>
        <Button size="l" onClick={() => navigate('/regions')}>
          Перейти к расписанию
        </Button>
      </div>
    </Placeholder>
  )
}
