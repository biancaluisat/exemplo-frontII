import Link from 'next/link'

export default function page() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center gap-4'>
        <h1 className='text-2xl font-bold'>2TDS1</h1>
        <h2 className='text-lg'>Desenvolvimento de Sistemas</h2>
        <h3 className='text-base'>Front-End II</h3>
        <h4 className='text=sm'>Bianca</h4>

        <Link
        href='/pac'
        className='bg-pink-300 px-4 py-y text-white rounded-2xl hover:bg-pink-300'>
          Ir para Rota pac
          </Link>
    </main>
  )
}
