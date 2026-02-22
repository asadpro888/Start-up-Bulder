'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className='py-24 px-4 md:px-8 lg:px-16 bg-white dark:bg-neutral-950'>
      <div className='max-w-5xl mx-auto'>
        <div className='relative rounded-3xl bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 p-16 md:p-20 overflow-hidden'>
          {/* Decorative background */}
          <div className='absolute inset-0 opacity-20'>
            <div className='absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl'></div>
            <div className='absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl'></div>
          </div>

          {/* Content */}
          <div className='relative z-10 text-center space-y-10'>
            <div className='space-y-6'>
              <h2 className='text-5xl sm:text-6xl font-bold text-white tracking-tight'>
                Ready to Turn your idea to actual buisness?
              </h2>
              <p className='text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed'>
                Join thousands of creators and marketers who are saving hours on content creation every week.
              </p>
            </div>

            <div className='flex flex-col sm:flex-row gap-6 justify-center pt-6'>
              <Button
                size='lg'
                className='px-10 py-7 text-lg font-semibold bg-white text-blue-600 hover:bg-slate-100 rounded-xl'
              >
                Start Your Free Trial
                <ArrowRight className='w-5 h-5 ml-2' />
              </Button>
              <Button
                size='lg'
                variant='outline'
                className='px-10 py-7 text-lg font-semibold border-2 border-white text-white hover:bg-white/10 rounded-xl'
              >
                Schedule a Demo
              </Button>
            </div>

            {/* Trust badges */}
            <div className='flex flex-col sm:flex-row items-center justify-center gap-8 pt-10 border-t border-white/20'>
              <div className='text-white text-center'>
                <p className='text-base opacity-80'>✓ No credit card required</p>
              </div>
              <div className='text-white text-center'>
                <p className='text-base opacity-80'>✓ 7-day free trial</p>
              </div>
              <div className='text-white text-center'>
                <p className='text-base opacity-80'>✓ Cancel anytime</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
