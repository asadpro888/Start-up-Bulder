'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSession } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

export default function Dashboard() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  if (isPending) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <Loader2 className='w-8 h-8 animate-spin' />
      </div>
    );
  }

  if (!session) {
    return (
      <div className='min-h-screen flex items-center justify-center p-4'>
        <Card className='max-w-md p-8 text-center space-y-4'>
          <h2 className='text-2xl font-bold'>Not Signed In</h2>
          <p className='text-slate-600 dark:text-slate-400'>
            You need to sign in to access the dashboard.
          </p>
          <Button onClick={() => router.push('/better-auth')} className='w-full'>
            Go to Sign In
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className='min-h-screen p-8'>
      <div className='max-w-4xl mx-auto'>
        <div className='flex justify-between items-center mb-8'>
          <h1 className='text-4xl font-bold'>Dashboard</h1>
          <Button
            variant='outline'
            onClick={() => {
              // You would typically call signOut() here
              router.push('/');
            }}
          >
            Sign Out
          </Button>
        </div>

        <Card className='p-8 space-y-6'>
          <div>
            <h2 className='text-2xl font-semibold mb-4'>Welcome, {session.user.name || 'User'}!</h2>
            <div className='space-y-3'>
              <div className='flex justify-between'>
                <span className='text-slate-600 dark:text-slate-400'>Email:</span>
                <span className='font-medium'>{session.user.email}</span>
              </div>
              <div className='flex justify-between'>
                <span className='text-slate-600 dark:text-slate-400'>User ID:</span>
                <span className='font-medium text-sm'>{session.user.id}</span>
              </div>
              {session.user.image && (
                <div className='flex justify-between items-center'>
                  <span className='text-slate-600 dark:text-slate-400'>Profile:</span>
                  <Image
                    src={session.user.image}
                    alt={session.user.name || 'User'}
                    className='w-10 h-10 rounded-full'
                    width={40}
                    height={40}
                  />
                </div>
              )}
            </div>
          </div>

          <div className='pt-4 border-t border-slate-200 dark:border-slate-700'>
            <p className='text-sm text-slate-600 dark:text-slate-400'>
              Session ID: {session.token?.substring(0, 8)}...
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
