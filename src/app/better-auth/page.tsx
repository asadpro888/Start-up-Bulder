import React from 'react'
import SignIn from './sign-in'
import SignUp from './sign-up'

const page = () => {
  return (
    <div className='min-h-screen flex items-center justify-center p-4 bg-slate-900'>
      <div className='grid md:grid-cols-2 gap-8 max-w-2xl w-full'>
        <SignIn />
        <SignUp />
      </div>
    </div>
  )
}

export default page