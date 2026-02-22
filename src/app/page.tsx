import React from 'react'
import Navbar from './parts/component/Navbar'
import BackgroundPaths from '@/components/kokonutui/background-paths'
import BentoGrid from '@/components/kokonutui/bento-grid'
import Video from './parts/component/Video'
import CardFlip from '@/components/kokonutui/card-flip'
import FeaturesSection from './parts/component/FeaturesSection'
import TestimonialsSection from './parts/component/TestimonialsSection'
import CTASection from './parts/component/CTASection'

const page = () => {
  return (
	<div>
		<Navbar/>
		<BackgroundPaths/>
		<BentoGrid/>
		<Video/>
		<FeaturesSection/>
		<TestimonialsSection/>
		<section className='py-24 px-4 md:px-8 lg:px-16 bg-white dark:bg-slate-950'>
			<div className='max-w-7xl mx-auto w-full'>
				<div className='text-center mb-20 space-y-6'>
					<h2 className='text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white tracking-tight'>
						Explore Our Solutions
					</h2>
					<p className='text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed'>
						Discover the key features and capabilities of our platform.
					</p>
				</div>
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10'>
					<CardFlip/>
					<CardFlip/>
					<CardFlip/>
				</div>
			</div>
		</section>
		<CTASection/>
	</div>
  )
}

export default page