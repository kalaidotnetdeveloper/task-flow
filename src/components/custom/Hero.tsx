import React from 'react'
import { Button } from '../ui/button'
const heroImage = require('../../assets/img-1.jpg') as string;
const Hero = () => {
  return (
    <div className='px-6 mt-10 grid grid-cols-2 items-center gap-4 '>
      <div className='max-w-4xl mx-auto'>
        <h2 className='text-5xl space-y-5'>Organize projects. <br />Empower teams.<br />Deliver faster</h2>
        <p className='text-xl text-grey-500 mt-5'>TaskFlow is your all-in-one workspace to plan, assign, and track projects with your team.</p>
        <div className='flex gap-5  mt-5'>
          <Button>Get Started</Button>
           <Button variant={'destructive'}>View Dashboard Demo</Button>
        </div>
      </div>
      <div>
        <img src={heroImage} alt="Diverse team collaborating around a laptop with task cards and progress charts visible on the screen; bright, upbeat, productive tone" />
      </div>

    </div>
  )
}

export default Hero