import React from 'react'
import Image from 'next/image';
const Video = () => {
  return (
    <section className='py-24 px-4 md:px-8 lg:px-16 bg-white dark:bg-neutral-950'>
        <div className='max-w-7xl mx-auto w-full'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center'>
                <div>
                    <Image 
                    src="https://images.unsplash.com/photo-1673767297196-ce9739933932?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBzdHVkaW98ZW58MXx8fHwxNzcxNDc2OTg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt='video production'
                    width={600}
                    height={600} 
                    className='rounded-3xl shadow-2xl w-full h-auto object-cover'/>
                </div>
                <div className='space-y-6'>
                    <h2 className='text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white tracking-tight'>Video Creation</h2>
                    <p className='text-xl text-slate-600 dark:text-slate-300 leading-relaxed'>
                        Create professional marketing videos, product demos, and explainer content. AI-generated scripts, voiceovers, and editing—no experience needed.
                    </p>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Video