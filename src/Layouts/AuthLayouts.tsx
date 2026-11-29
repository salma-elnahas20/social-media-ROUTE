
import React from 'react'
import { Outlet } from 'react-router'
import AuthIntro from '../components/AuthIntro/AuthIntro'

export default function AuthLayouts() {
  return (
    <main className='bg-sec min-h-screen flex items-center justify-center p-6'>
      <div className='container mx-auto'>
        <div className='grid md:grid-cols-2 items-center gap-10 max-w-6xl mx-auto'>
          
          <div className='w-full'>
            <AuthIntro />
          </div>

          <div className='w-full'>
            <Outlet />
          </div>

        </div>
      </div>
    </main>
  )
}
