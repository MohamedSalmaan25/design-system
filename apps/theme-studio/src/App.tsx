import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { MobileMenu } from './components/MobileMenu'
import { LandingPage } from './pages/LandingPage'
import { ThemeStudioPage } from './pages/ThemeStudioPage'
import { UsageGuidePage } from './pages/UsageGuidePage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <Navbar onMenuClick={() => setMenuOpen(true)} />
      <main>
        <Outlet />
      </main>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/theme-studio" element={<ThemeStudioPage />} />
          <Route path="/usage-guide" element={<UsageGuidePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
