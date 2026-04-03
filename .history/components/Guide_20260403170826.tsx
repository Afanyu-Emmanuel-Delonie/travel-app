import Image from 'next/image'

const Guide = () => {
  return (
    <section className='flexCenter flex-col'>
      <div className='padding-container max-container w-full pb-24'>
        <Image src="/camp.svg" alt="camp" width={50} height={50} />
        <p className='regular-18 -mt-1 mb-3 text-green-50 uppercase'>We are here for you</p>
        <div className='flex flex-wrap justify-between gap-5 lg:gap-10'>
          <h2 className='capitalize'>Guide You to easy path</h2>
          <p></p>
        </div>
      </div>
    </section>
  )
}

export default Guide