import { Outlet } from 'react-router-dom'
import NavbarApp from '../component/Navbar'
import FooterApp from '../component/FooterApp'

export default function HomeLayout() {
  return (
    <div>
      <header>
        <NavbarApp/>
      </header>
        <main>
            <Outlet/>
        </main>

        <footer>
          <FooterApp/>
        </footer>
    </div>
  )
}
