import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'
import HeroSection from './HeroSection'
import ChairmanSection from './WelcomeSection'
import History from './History'
import Cards from './Cards'
import Placement from './Placement'
import NewsAndEvents from './NewsAndEvents'
import { Route, Routes } from 'react-router-dom'
import Maps from './Maps'

function HomePage() {
  return (
    <>
        <HeroSection/>
        <ChairmanSection/>
        <Cards/>
        <History/>
        <Placement/>
        <NewsAndEvents/>
        <Maps/>
    </>
  )
}

export default HomePage
