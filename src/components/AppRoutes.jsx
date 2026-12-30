import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import TaxiPage from '../pages/TaxiPage'
import TrekkingPage from '../pages/TrekkingPage'
import CampingPage from '../pages/CampingPage'
import ParaglidingPage from '../pages/ParaglidingPage'
import GalleryPage from '../pages/GalleryPage'
import PlanTripPage from '../pages/PlanTripPage'
import ContactPage from '../pages/ContactPage'
import FaqPage from '../pages/FaqPage'
import BirToDharamshala from '../pages/BirToDharamshala'
import KangraAirportToBir from '../pages/KangraAirportToBir'
import DelhiToBir from '../pages/DelhiToBir'
import BirBillingKaisePahunche from '../pages/BirBillingKaisePahunche'
import ParaglidingPrice from '../pages/ParaglidingPrice'
import BudgetTripBir from '../pages/BudgetTripBir'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/taxi" element={<TaxiPage />} />
      <Route path="/taxi/bir-billing-to-dharamshala" element={<BirToDharamshala />} />
      <Route path="/taxi/kangra-airport-to-bir-billing" element={<KangraAirportToBir />} />
      <Route path="/taxi/delhi-to-bir-billing" element={<DelhiToBir />} />
      <Route path="/taxi/bir-billing-kaise-pahunche" element={<BirBillingKaisePahunche />} />
      <Route path="/paragliding/bir-billing-price" element={<ParaglidingPrice />} />
      <Route path="/taxi/budget-bir-billing-trip" element={<BudgetTripBir />} />
      <Route path="/trekking" element={<TrekkingPage />} />
      <Route path="/camping" element={<CampingPage />} />
      <Route path="/paragliding" element={<ParaglidingPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/plan-trip" element={<PlanTripPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/faq" element={<FaqPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}
