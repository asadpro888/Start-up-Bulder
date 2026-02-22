'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Zap, BarChart3, Lock, Smartphone, Palette, Headphones } from 'lucide-react';

const FeatureSection = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Generate high-quality content in seconds with our AI-powered engine.',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Track performance and optimize your content strategy with detailed metrics.',
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Your data is protected with industry-leading encryption and compliance.',
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      description: 'Create and manage content on-the-go with our mobile-friendly platform.',
    },
    {
      icon: Palette,
      title: 'Customization',
      description: 'Personalize every aspect of your content to match your brand identity.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Get help anytime with our dedicated customer success team.',
    },
  ];

  return (
    <section className='py-24 px-4 md:px-8 lg:px-16 bg-slate-50 dark:bg-slate-900'>
      <div className='max-w-7xl mx-auto w-full'>
        {/* Section Header */}
        <div className='text-center mb-20 space-y-6'>
          <h2 className='text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white tracking-tight'>
            Powerful Features
          </h2>
          <p className='text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed'>
            Everything you need to create professional content at scale.
          </p>
        </div>

        {/* Features Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10'>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className='p-8 hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700 h-full flex flex-col'
              >
                <div className='space-y-5 flex-1'>
                  <div className='inline-flex items-center justify-center w-14 h-14 rounded-xl bg-linear-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900'>
                    <Icon className='w-7 h-7 text-blue-600 dark:text-blue-400' />
                  </div>
                  <h3 className='text-2xl font-semibold text-slate-900 dark:text-white leading-tight'>
                    {feature.title}
                  </h3>
                  <p className='text-slate-600 dark:text-slate-400 leading-relaxed text-base'>
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
