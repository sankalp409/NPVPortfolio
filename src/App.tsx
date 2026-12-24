import { Route, Routes } from 'react-router-dom'
import { SiteShell } from './components/SiteShell'
import { AboutPage, ContactPage, HomePage, ProjectArchivePage, ProjectDetailPage, UpdatesPage } from './pages'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteShell />}>
        <Route index element={<HomePage />} />
        <Route path="projects" element={<ProjectArchivePage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="updates" element={<UpdatesPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>
    </Routes>
  )
}
