import React from 'react'
import Navbar from './components/Navbar'
import GradientControls from './components/GradientControls'
import Preview from './components/Preview'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className='font-poppins bg-background min-h-screen text-foreground'>
      <Navbar />
      <div className='container my-4 mx-auto px-4 sm:px-6 lg:px-8 xl:px-20 2xl:px-24'>
        <div className='flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8 xl:gap-12 pt-16 sm:pt-20 lg:pt-24 pb-8'>
          <div className='w-full lg:w-1/2 xl:w-1/2'>
            <GradientControls />
          </div>
          <div className='w-full lg:w-1/2 xl:w-1/2'>
            <Preview />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}