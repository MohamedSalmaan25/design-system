import { useEffect, useState, type ReactNode } from 'react'
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Sidebar } from './components/Sidebar'
import { MobileDrawer } from './components/MobileDrawer'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { GettingStarted } from './pages/GettingStarted'
import { Theming } from './pages/Theming'
import { Components } from './pages/Components'

import { ButtonDoc } from './pages/button'
import { TypographyDoc } from './pages/typography'
import { CardDoc } from './pages/card'
import { TextFieldDoc } from './pages/text-field'
import { SelectDoc } from './pages/select'
import { CheckboxDoc } from './pages/checkbox'
import { SwitchDoc } from './pages/switch'
import { RadioDoc } from './pages/radio'
import { AlertDoc } from './pages/alert'
import { ChipDoc } from './pages/chip'
import { BadgeDoc } from './pages/badge'
import { AvatarDoc } from './pages/avatar'
import { RatingDoc } from './pages/rating'
import { SliderDoc } from './pages/slider'
import { LinearProgressDoc } from './pages/linear-progress'
import { SpinnerDoc } from './pages/spinner'
import { SnackbarDoc } from './pages/snackbar'
import { DialogDoc } from './pages/dialog'
import { TabsDoc } from './pages/tabs'
import { TooltipDoc } from './pages/tooltip'
import { AccordionDoc } from './pages/accordion'

function Shell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <Navbar onMenuClick={() => setMenuOpen(true)} />
      {children}
      <Footer />
      <MobileDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

function DocsLayout() {
  return (
    <div className="doc-layout">
      <Sidebar />
      <main className="doc-content">
        <Outlet />
      </main>
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Shell><Home /></Shell>} />
        <Route element={<Shell><DocsLayout /></Shell>}>
          <Route path="/getting-started" element={<GettingStarted />} />
          <Route path="/theming" element={<Theming />} />
          <Route path="/components" element={<Components />} />
          <Route path="/components/button" element={<ButtonDoc />} />
          <Route path="/components/typography" element={<TypographyDoc />} />
          <Route path="/components/card" element={<CardDoc />} />
          <Route path="/components/text-field" element={<TextFieldDoc />} />
          <Route path="/components/select" element={<SelectDoc />} />
          <Route path="/components/checkbox" element={<CheckboxDoc />} />
          <Route path="/components/switch" element={<SwitchDoc />} />
          <Route path="/components/radio" element={<RadioDoc />} />
          <Route path="/components/alert" element={<AlertDoc />} />
          <Route path="/components/chip" element={<ChipDoc />} />
          <Route path="/components/badge" element={<BadgeDoc />} />
          <Route path="/components/avatar" element={<AvatarDoc />} />
          <Route path="/components/rating" element={<RatingDoc />} />
          <Route path="/components/slider" element={<SliderDoc />} />
          <Route path="/components/linear-progress" element={<LinearProgressDoc />} />
          <Route path="/components/spinner" element={<SpinnerDoc />} />
          <Route path="/components/snackbar" element={<SnackbarDoc />} />
          <Route path="/components/dialog" element={<DialogDoc />} />
          <Route path="/components/tabs" element={<TabsDoc />} />
          <Route path="/components/tooltip" element={<TooltipDoc />} />
          <Route path="/components/accordion" element={<AccordionDoc />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
