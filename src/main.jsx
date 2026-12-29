import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import '@fontsource-variable/figtree'
import '@fontsource-variable/figtree/wght-italic.css'
import '@fontsource-variable/azeret-mono'
import '@fontsource-variable/azeret-mono/wght-italic.css'
import '@fontsource-variable/source-serif-4/wght-italic.css'
import '@fontsource/league-script'
import '@fontsource-variable/inter'
import '@fontsource-variable/inter/wght-italic.css'
import '@fontsource/anonymous-pro'
import '@fontsource/anonymous-pro/700.css'
import '@fontsource-variable/dm-sans'
import '@fontsource/dm-serif-display'
import '@fontsource/racing-sans-one'
import './index.css'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import CostcoPage from './pages/costco/CostcoPage.jsx'
import EqualGamesPage from './pages/EqualGamesPage.jsx'
import BeautyBucketPage from './pages/BeautyBucketPage.jsx'
import TodoistPage from './pages/todoist/TodoistPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/work"
          element={<Navigate to="/#selected-works" replace />}
        />
        <Route path="/work/costco" element={<CostcoPage />} />
        <Route path="/work/equal-games" element={<EqualGamesPage />} />
        <Route path="/work/beauty-bucket" element={<BeautyBucketPage />} />
        <Route path="/work/todoist" element={<TodoistPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
