import { Routes, Route } from 'react-router-dom'
import SRIMT from './SRIMT'
import SRGS from './SRGS'
import SRMBS from './SRMBS'
import SRISA from './SRISA'
import SRAyush from './SRAyush'

export default function AcademicUnitsPage() {
  return (
    <>
      <Routes>
          <Route path="/srimt" element={<SRIMT/>}/>
          <Route path="/srmbs" element={<SRMBS/>}/>
          <Route path="/srgs" element={<SRGS/>}/>
          <Route path="/srisa" element={<SRISA/>}/>
          <Route path="/srm-ayush" element={<SRAyush/>}/>
      </Routes>
    </>
  )
}
