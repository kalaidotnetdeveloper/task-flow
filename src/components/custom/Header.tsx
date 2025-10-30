import React from 'react'
import { Button } from '@/components/ui/button'

const Header = () => {
  return (
<div className='flex justify-between items-center px-5 py-4 shadow-md bg-white'>
    <h2 className='text-xl text-foreground'>TaskFlow</h2>
    <Button>Get Started</Button>
</div>
  )
}

export default Header