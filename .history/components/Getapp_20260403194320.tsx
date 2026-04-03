import React from 'react'
import Button from './Button'
import Image from 'next/image'

const Getapp = () => {
  return (
    <section className='flexCenter w-full flex-col pb-[100px]'>
      <div className="get-app">
        <div className="z-20 flex w-full flex-1 flex-col items-start justify-center gap-12">
          <h2 className="bold-40 lg:bold-64 xl:max-w-[320px]">Get for free now</h2>
          <p className='regular-16 text-gray-10'>Available on IOS and Andriod</p>
          <div className='flex w-full flex-col gap-3 whitespace-nowrap md:flex-row'>
          <Button type='button' title='App Store' icon='/apple.svg' variant='btn_white' full/>
          <Button type='button' title='Play Store' icon='/android.svg' variant='btn_dark_green_outline' full/>
        </div>
        </div>

        <div className='flex flex-1 items-center justify-end'>
          <Image src="/phone.png" alt='phone' width={550} height={1000} className='w-full object-cover object-center 2xl:rounded-5xl min-h-[300px] md:min-h-[400px] lg:min-h-[580px]'/>
        </div>
      </div>
    </section>
  )
}

export default Getapp