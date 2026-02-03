import type { ReactNode } from 'react'
import { FixedLayout } from '@telegram-apps/telegram-ui'
import { Link } from 'react-router-dom'

interface AppLayoutProps {
  children: ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div style={{ paddingBottom: 60 }}>
      {children}
      <FixedLayout vertical="bottom">
        <div style={{
          display: 'flex',
          gap: 8,
          padding: 8,
          backgroundColor: 'var(--tgui--plain_background_color)',
          borderTop: '1px solid var(--tgui--plain_foreground_color)',
        }}>
          <Link to="/" style={{ flex: 1, textAlign: 'center', padding: 8, textDecoration: 'none', color: 'inherit' }}>
            Сотрудник
          </Link>
          <Link to="/admin" style={{ flex: 1, textAlign: 'center', padding: 8, textDecoration: 'none', color: 'inherit' }}>
            Руководитель
          </Link>
        </div>
      </FixedLayout>
    </div>
  )
}
