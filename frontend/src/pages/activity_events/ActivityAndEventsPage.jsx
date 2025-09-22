import { Routes, Route } from 'react-router-dom'
import Samanvaya from './Samanvaya'
import Sangam from './Sangam'
import SRMemorialAward from './SRMemorialAward'

export default function ActivityAndEventsPage() {
    return (
        <>
            <Routes>
                <Route path="/samanvaya" element={<Samanvaya/>}/>
                <Route path="/sangam" element={<Sangam/>}/>
                <Route path="/sr-memorial-award" element={<SRMemorialAward/>}/>
            </Routes>
        </>
    )
}
