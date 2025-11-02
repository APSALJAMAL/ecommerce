import { getSetting } from '@/lib/actions/setting.actions'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { site } = await getSetting()

  return (
    <div className='flex flex-col lg:flex-row min-h-screen animate-fadeIn'>
      {/* LEFT SIDE — Auth Form */}
      <div className='flex flex-col justify-center items-center w-full lg:w-1/2 p-8 bg-white dark:bg-gray-900 transition-all duration-700'>
        {/* Header */}
        {/* <header className='mb-6'>
          <Link href='/' className='flex items-center gap-x-2 group'>
            <Image
              src='/icons/logo.svg'
              alt='logo'
              width={64}
              height={64}
              priority
              className='transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3'
            />
            <span className='text-2xl font-extrabold text-gray-800 dark:text-gray-100'>
              {site.name}
            </span>
          </Link>
        </header> */}

        {/* Auth Form Card */}
        <main className='w-full max-w-sm bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1'>
          {children}
        </main>

        {/* Footer */}
        <footer className='mt-8 w-full text-center text-sm text-gray-500'>
          <div className='flex justify-center flex-wrap gap-4 mb-2'>
            <Link
              href='/page/conditions-of-use'
              className='hover:text-indigo-600 hover:underline transition-colors'
            >
              Conditions of Use
            </Link>
            <Link
              href='/page/privacy-policy'
              className='hover:text-indigo-600 hover:underline transition-colors'
            >
              Privacy Notice
            </Link>
            <Link
              href='/page/help'
              className='hover:text-indigo-600 hover:underline transition-colors'
            >
              Help
            </Link>
          </div>
          <p>{site.copyright}</p>
        </footer>
      </div>

      {/* RIGHT SIDE — Animated Gradient + Floating Logo */}
      <div className='hidden lg:flex w-1/2 bg-animated-gradient items-center justify-center text-white relative overflow-hidden'>
        <div className='text-center px-8 animate-float'>
          <Image
            src='/icons/logo.svg'
            alt='Brand Illustration'
            width={120}
            height={120}
            className='mx-auto mb-4 drop-shadow-lg'
          />
          <h1 className='text-4xl font-bold mb-2 drop-shadow-lg'>
            Welcome to {site.name}
          </h1>
          <p className='text-lg opacity-90'>
            Securely sign in and explore your dashboard.
          </p>
        </div>
      </div>
    </div>
  )
}
