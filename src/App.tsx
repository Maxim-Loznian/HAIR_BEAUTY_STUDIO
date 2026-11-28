
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { BookingPage } from './pages/BookingPage'
import { ContactsPage } from './pages/ContactsPage'
import { GalleryPage } from './pages/GalleryPage'
import { HomePage } from './pages/HomePage'
import { MastersPage } from './pages/MastersPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PricesPage } from './pages/PricesPage'
import { RestorationPage } from './pages/RestorationPage'
import { ReviewsPage } from './pages/ReviewsPage'
import { ScalpPage } from './pages/ScalpPage'
import { ServicesPage } from './pages/ServicesPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="poslugy" element={<ServicesPage />} />
        <Route path="vidnovlennia" element={<RestorationPage />} />
        <Route path="shkira-golovy" element={<ScalpPage />} />
        <Route path="prays" element={<PricesPage />} />
        <Route path="galereia" element={<GalleryPage />} />
        <Route path="maistry" element={<MastersPage />} />
        <Route path="zapis" element={<BookingPage />} />
        <Route path="vidguky" element={<ReviewsPage />} />
        <Route path="kontakty" element={<ContactsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
