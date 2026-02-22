import React from 'react'
import Link from 'next/link'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { RippleButton } from "@/components/ui/ripple-button"
const Navbar = () => {
  return (
    <nav className='sticky top-0 z-50 py-4 px-4 md:px-8 lg:px-16'>
        <div className='max-w-7xl mx-auto'>
            <div className='flex justify-between items-center p-4 md:p-6 bg-white/10 dark:bg-black/30 backdrop-blur-md rounded-2xl border border-white/20 dark:border-white/10 hover:border-white/30 dark:hover:border-white/20 transition-colors'>
                <NavigationMenu>
                    <NavigationMenuList>
                        <NavigationMenuItem>
                            <NavigationMenuTrigger className='text-base font-medium text-neutral-900 dark:text-white'>Item One</NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <NavigationMenuLink className='text-base font-medium text-neutral-900 dark:text-white'>Link</NavigationMenuLink>
                            </NavigationMenuContent>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
                
                <div className='flex justify-end gap-3 md:gap-4 items-center'>
                    <RippleButton className='text-base font-medium text-neutral-900 dark:text-white'><Link href='/better-auth'>Sign in</Link></RippleButton>
                    <RippleButton className='text-base font-medium text-neutral-900 dark:text-white'><Link href='/'>Get Started</Link></RippleButton>
                    <AnimatedThemeToggler className='text-neutral-900 dark:text-white' />
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar