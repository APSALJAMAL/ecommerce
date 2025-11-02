import { getTranslations } from 'next-intl/server'

export default async function LoadingPage() {
  const t = await getTranslations()
  return (
    <div className='flex flex-col items-center justify-center min-h-screen '>
      <div className='p-6  w-1/3 text-center'>
        {t('Loading.Loading')}
      </div>
    </div>
  )
}
