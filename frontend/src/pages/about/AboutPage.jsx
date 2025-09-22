import React from 'react'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import AboutSrgi from './AboutSrgi'
import ChairmansMessage from './ChairmansMessage'
import ViceChairmansMessage from './ViceChairmansMessage'
import ChairpersonsMessage from './ChairpersonsMessage'
import ViceChairpersonsMessage from './ViceChairpersonsMessage'
import Navbar from '../Navbar'
import Footer from '../Footer'

export default function AboutPage() {
    return (
        <>
            <Routes>
                <Route path='/' element={<AboutSrgi/>}/>
                <Route path="/chairmans-message" element={<ChairmansMessage/>}/>
                <Route path='/vice-chairmans-message' element={<ViceChairmansMessage/>}/>
                <Route path="/chairpersons-message" element={<ChairpersonsMessage/>}/>
                <Route path='/vice-chairpersons-message' element={<ViceChairpersonsMessage/>}/>
            </Routes>
        </>
    )
}
