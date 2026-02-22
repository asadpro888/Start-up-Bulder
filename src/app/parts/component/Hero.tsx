'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className='min-h-screen flex items-center justify-center px-4 md:px-8 lg:px-16 py-20'>
      <div className='max-w-6xl mx-auto w-full'>
        <div className='flex flex-col items-center text-center space-y-8'>
          {/* Badge */}
          <div className='inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 dark:from-blue-950 dark:to-purple-950 dark:border-purple-900'>
            <span className='text-sm font-medium text-blue-600 dark:text-blue-400'>✨ Introducing AI-Powered Creation</span>
          </div>

          {/* Main Headline */}
          <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight'>
            <span className='bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600'>
              Create Stunning Content
            </span>
            <br />
            <span className='text-slate-900 dark:text-white'>in Minutes, Not Hours</span>
          </h1>

          {/* Subheadline */}
          <p className='text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed'>
            Harness the power of AI to generate professional-grade videos, graphics, and marketing content. No technical skills required.
          </p>

          {/* CTA Buttons */}
          <div className='flex flex-col sm:flex-row gap-4 pt-4'>
            <Button className='px-8 py-6 text-lg font-semibold' size='lg'>
              Get Started Free
              <ChevronRight className='w-5 h-5 ml-2' />
            </Button>
            <Button variant='outline' className='px-8 py-6 text-lg font-semibold' size='lg'>
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className='grid grid-cols-3 gap-8 pt-12 w-full'>
            <div className='flex flex-col items-center space-y-2'>
              <p className='text-3xl md:text-4xl font-bold text-blue-600'>50K+</p>
              <p className='text-sm md:text-base text-slate-600 dark:text-slate-400'>Active Users</p>
            </div>
            <div className='flex flex-col items-center space-y-2'>
              <p className='text-3xl md:text-4xl font-bold text-purple-600'>1M+</p>
              <p className='text-sm md:text-base text-slate-600 dark:text-slate-400'>Content Created</p>
            </div>
            <div className='flex flex-col items-center space-y-2'>
              <p className='text-3xl md:text-4xl font-bold text-pink-600'>4.9★</p>
              <p className='text-sm md:text-base text-slate-600 dark:text-slate-400'>Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
