'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const PricingSection = () => {
  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for trying out',
      price: 'Free',
      features: [
        '5 videos/month',
        'Basic AI features',
        'Standard support',
        '720p resolution',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Professional',
      description: 'Most popular for creators',
      price: '$29',
      period: '/month',
      features: [
        'Unlimited videos',
        'Advanced AI features',
        'Priority support',
        '4K resolution',
        'Custom branding',
        'Analytics dashboard',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      description: 'For large teams',
      price: 'Custom',
      features: [
        'Everything in Professional',
        'Dedicated account manager',
        'Custom integrations',
        'API access',
        'SSO & security',
        'White-label options',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <section className='py-24 px-4 md:px-8 lg:px-16 bg-slate-50 dark:bg-slate-900'>
      <div className='max-w-7xl mx-auto w-full'>
        {/* Section Header */}
        <div className='text-center mb-20 space-y-6'>
          <h2 className='text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white tracking-tight'>
            Simple, Transparent Pricing
          </h2>
          <p className='text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed'>
            Choose the perfect plan for your needs. Always flexible to scale.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10'>
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`h-full flex flex-col justify-between p-8 md:p-10 border transition-all duration-300 rounded-2xl ${
                plan.highlighted
                  ? 'border-blue-500 shadow-2xl md:scale-105 bg-linear-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950'
                  : 'border-slate-200 dark:border-slate-700 hover:shadow-xl'
              }`}
            >
              <div className='flex flex-col gap-8'>
                <div className='space-y-3'>
                  <h3 className='text-3xl font-bold text-slate-900 dark:text-white'>
                    {plan.name}
                  </h3>
                  <p className='text-base text-slate-600 dark:text-slate-400 leading-relaxed'>
                    {plan.description}
                  </p>
                </div>

                <div className='flex items-baseline gap-2'>
                  <span className='text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white'>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className='text-lg text-slate-600 dark:text-slate-400'>
                      {plan.period}
                    </span>
                  )}
                </div>

                <div className='space-y-4 pt-2'>
                  {plan.features.slice(0, 6).map((feature, idx) => (
                    <div key={idx} className='flex items-start gap-3'>
                      <Check className='w-5 h-5 text-green-500 shrink-0 mt-1' />
                      <span className='text-slate-700 dark:text-slate-300 text-base leading-relaxed'>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className='mt-8'>
                <Button
                  className={`w-full py-4 text-lg font-semibold ${plan.highlighted ? '' : ''}`}
                  variant={plan.highlighted ? 'default' : 'outline'}
                >
                  {plan.cta}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
