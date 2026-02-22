'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Marketing Manager',
      company: 'TechStart Inc',
      image: '🧑‍💼',
      content:
        'This platform has cut our content creation time in half. The quality is incredible, and our team loves how intuitive it is.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Content Creator',
      company: 'Digital Creators Co',
      image: '👨‍💻',
      content:
        'I went from struggling with editing to producing professional videos daily. Absolutely game-changing tool for creators.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder',
      company: 'Creative Studio',
      image: '👩‍🎨',
      content:
        'The AI understands our brand voice perfectly. Our engagement rates have increased by 300% since we started using it.',
      rating: 5,
    },
  ];

  return (
    <section className='py-24 px-4 md:px-8 lg:px-16 bg-white dark:bg-slate-950'>
      <div className='max-w-7xl mx-auto w-full'>
        {/* Section Header */}
        <div className='text-center mb-20 space-y-6'>
          <h2 className='text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white tracking-tight'>
            Loved by Creators
          </h2>
          <p className='text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed'>
            See what our users are saying about their experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10'>
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className='p-10 border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 h-full flex flex-col'
            >
              <div className='space-y-6 flex-1 flex flex-col'>
                {/* Stars */}
                <div className='flex gap-1'>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className='w-5 h-5 fill-yellow-400 text-yellow-400'
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className='text-lg text-slate-700 dark:text-slate-300 italic leading-relaxed flex-1'>
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className='flex items-center gap-4 pt-6 border-t border-slate-200 dark:border-slate-700 mt-auto'>
                  <div className='text-4xl shrink-0'>{testimonial.image}</div>
                  <div className='min-w-0'>
                    <p className='font-semibold text-slate-900 dark:text-white text-base'>
                      {testimonial.name}
                    </p>
                    <p className='text-sm text-slate-600 dark:text-slate-400 truncate'>
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
