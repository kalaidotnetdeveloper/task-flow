import React from 'react'
import Header from '@/components/custom/Header'
import Hero from './components/custom/Hero'
import { Feather } from 'lucide-react'
import Features from './components/custom/Features'
import Testimonial from './components/custom/Testimonial'
import CallToAction from './components/custom/CallToAction'
import Footer from './components/custom/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background ">
      <Header />
      {/* <Hero/> */}
      <Features/>
      <Testimonial/>
      <CallToAction/>
      <Footer/>
    </div>
  )
}

export default App
