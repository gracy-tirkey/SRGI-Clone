import HomePage from "./pages/home/HomePage"
import { Routes, Route } from 'react-router-dom'
import AboutPage from "./pages/about/AboutPage"
import Navbar from "./pages/Navbar"
import Footer from "./pages/Footer"
import FaqsPage from "./pages/faqs/FaqsPage"
import ContactPage from "./pages/contact/ContactPage"
import EnquiryPage from "./pages/enquiry/EnquiryPage"
import AcademicUnitsPage from "./pages/academic_units/AcademicUnitsPage"
import ActivityAndEventsPage from "./pages/activity_events/ActivityAndEventsPage"

function App() {
  return (
    <>
        <Navbar/>
        <Routes>
          <Route path="/*" element={<HomePage/>}/>
          <Route path="/about/*" element={<AboutPage/>}/>
          <Route path="/faqs" element={<FaqsPage/>}/>
          <Route path="/contact" element={<ContactPage/>}/>
          <Route path="/enquiry" element={<EnquiryPage/>}/>
          <Route path='/academic-units/*' element={<AcademicUnitsPage/>}/>
          <Route path='/activities-events/*' element={<ActivityAndEventsPage/>}/>
        </Routes>
        <Footer/>
    </>
  )
}

export default App
