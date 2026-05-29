import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import GenericPage from './pages/GenericPage'
import NotFoundPage from './pages/NotFoundPage'
import { pageConfigs } from './data/siteData'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        {pageConfigs.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={<GenericPage title={page.title} subtitle={page.subtitle} image={page.image} />}
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}
