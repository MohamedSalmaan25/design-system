import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { LandingPage } from './pages/LandingPage'
import { ThemeStudioPage } from './pages/ThemeStudioPage'
import { UsageGuidePage } from './pages/UsageGuidePage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'

function MarketingLayout() {
  return (
    <main>
      <Outlet />
    </main>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<><Navbar /><Outlet /></>}>
          <Route element={<MarketingLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/usage-guide" element={<UsageGuidePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>
          <Route path="/theme-studio" element={<ThemeStudioPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
