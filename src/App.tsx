import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { Layout } from '@/components/layout/Layout'
import HomePage from '@/pages/HomePage'

const CabinsPage = lazy(() => import('@/pages/CabinsPage'))
const CabinPage = lazy(() => import('@/pages/CabinPage'))
const ServicesPage = lazy(() => import('@/pages/ServicesPage'))
const BookingPage = lazy(() => import('@/pages/BookingPage'))
const StyleGuidePage = lazy(() => import('@/pages/StyleGuidePage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="cabanas" element={<CabinsPage />} />
        <Route path="cabanas/:slug" element={<CabinPage />} />
        <Route path="servicios" element={<ServicesPage />} />
        <Route path="reserva" element={<BookingPage />} />
        {/* Guía visual: solo existe mientras se desarrolla. */}
        {import.meta.env.DEV && <Route path="estilos" element={<StyleGuidePage />} />}
        {/* Dirección de la versión anterior. */}
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
