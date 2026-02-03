import { Routes, Route, Navigate } from 'react-router-dom'
import { AppRoot } from '@telegram-apps/telegram-ui'
import { AppProvider } from './context/AppContext'

// Employee screens
import StartScreen from './screens/employee/StartScreen'
import RegionSelect from './screens/employee/RegionSelect'
import PointSelect from './screens/employee/PointSelect'
import WeekSelect from './screens/employee/WeekSelect'
import ShiftSelect from './screens/employee/ShiftSelect'
import WaitlistScreen from './screens/employee/WaitlistScreen'
import FreeShiftsOtherRegions from './screens/employee/FreeShiftsOtherRegions'
import ConfirmationScreen from './screens/employee/ConfirmationScreen'
import MyShiftsScreen from './screens/employee/MyShiftsScreen'

// Admin screens
import AdminDashboard from './screens/admin/AdminDashboard'
import RegionSchedule from './screens/admin/RegionSchedule'
import PointSchedule from './screens/admin/PointSchedule'
import AdminWaitlist from './screens/admin/AdminWaitlist'
import ShiftAdjustment from './screens/admin/ShiftAdjustment'
import ExportConfirmation from './screens/admin/ExportConfirmation'

import AppLayout from './components/AppLayout'

function App() {
  return (
    <AppProvider>
      <AppRoot>
        <AppLayout>
          <Routes>
            {/* Employee routes */}
            <Route path="/" element={<StartScreen />} />
            <Route path="/regions" element={<RegionSelect />} />
            <Route path="/points" element={<PointSelect />} />
            <Route path="/week" element={<WeekSelect />} />
            <Route path="/shifts" element={<ShiftSelect />} />
            <Route path="/waitlist" element={<WaitlistScreen />} />
            <Route path="/free-shifts" element={<FreeShiftsOtherRegions />} />
            <Route path="/confirmation" element={<ConfirmationScreen />} />
            <Route path="/my-shifts" element={<MyShiftsScreen />} />

            {/* Admin routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/schedule" element={<RegionSchedule />} />
            <Route path="/admin/point/:pointId" element={<PointSchedule />} />
            <Route path="/admin/waitlist" element={<AdminWaitlist />} />
            <Route path="/admin/adjust" element={<ShiftAdjustment />} />
            <Route path="/admin/export" element={<ExportConfirmation />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </AppRoot>
    </AppProvider>
  )
}

export default App
