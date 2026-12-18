import { Outlet } from 'react-router-dom'
import NavbarDashboard from '../component/NavbarDashboard'

export default function DashboardLayout() {
  return (
    <div>
        <header>
            <NavbarDashboard/>
        </header>
          <main>
            <Outlet/>
        </main>
    </div>
  )
}
