import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from '@/components/theme-provider'
import HomePage from '@/pages/HomePage'
import GalleryPage from '@/pages/GalleryPage'
import SettingsPage from '@/pages/SettingsPage'
import DocumentsPage from '@/pages/DocumentsPage'
import DocumentEditorPage from '@/pages/DocumentEditorPage'
import DocumentViewPage from '@/pages/DocumentViewPage'
import Header from '@/components/Header'

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <Router>
        <div className="min-h-screen bg-background">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/documents/new" element={<DocumentEditorPage />} />
            <Route path="/documents/:id" element={<DocumentEditorPage />} />
            <Route path="/documents/:id/view" element={<DocumentViewPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App
