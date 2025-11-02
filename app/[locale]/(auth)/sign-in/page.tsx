import { Metadata } from 'next'
// import Link from 'next/link'
import { redirect } from 'next/navigation'

import { auth } from '@/auth'
// import SeparatorWithOr from '@/components/shared/separator-or'
import { GoogleSignInForm } from './google-signin-form'
// import { Button } from '@/components/ui/button'
// import { getSetting } from '@/lib/actions/setting.actions'

export const metadata: Metadata = {
  title: 'Sign In',
}

export default async function SignInPage(props: {
  searchParams: Promise<{ callbackUrl: string }>
}) {
  const searchParams = await props.searchParams
  // const { site } = await getSetting()
  const { callbackUrl = '/' } = searchParams

  const session = await auth()
  if (session) {
    return redirect(callbackUrl)
  }

  return (
    <div className="w-full max-w-sm mx-auto">
      {/* Sign-in Section */}
      <div className="bg-gray-50 dark:bg-gray-800 p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
          Sign In
        </h1>

        <div className="flex flex-col space-y-4">
          {/* You can enable this later */}
          {/* <CredentialsSignInForm /> */}
          {/* <SeparatorWithOr /> */}

          <GoogleSignInForm />
        </div>
      </div>

      {/* Separator */}
      {/* <div className="mt-8">
        <SeparatorWithOr>New to {site.name}?</SeparatorWithOr>
      </div> */}

      {/* Create Account Button */}
      {/* <div className="mt-4">
        <Link href={`/sign-up?callbackUrl=${encodeURIComponent(callbackUrl)}`}>
          <Button
            className="w-full border border-indigo-500 text-indigo-600 hover:bg-indigo-500 hover:text-white transition-all duration-300"
            variant="outline"
          >
            Create your {site.name} account
          </Button>
        </Link>
      </div> */}
    </div>
  )
}
