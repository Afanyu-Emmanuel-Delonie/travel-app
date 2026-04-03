import Image from 'next/image'
import RevealWrapper from './RevealWrapper'

interface CampProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  peopleJoined: string;
}

const CampSite = ({ backgroundImage, title, subtitle, peopleJoined }: CampProps) => {
  return (
    <div className={`h-full w-full min-w-[90vw] lg:min-w-[1100px] 2xl:min-w-[860px] ${backgroundImage} bg-cover bg-no-repeat rounded-5xl`}>
      <div className='flex h-full flex-col items-start justify-between p-6 xl:p-10'>
        <div className='flex items-center gap-4'>
          <div className='rounded-full bg-green-50 p-4'>
            <Image src='/folded-map.svg' alt='map' width={28} height={28} />
          </div>
          <div className='flex flex-col'>
            <h4 className='text-base font-bold xl:text-xl text-white'>{title}</h4>
            <p className='text-sm xl:text-base text-white'>{subtitle}</p>
          </div>
        </div>

        <div className='flex items-center gap-6'>
          <span className='flex -space-x-4 overflow-hidden'>
            {Array(4).fill(1).map((_, i) => (
              <Image
                key={i}
                src={`/person-${i + 1}.png`}
                alt='person'
                width={52}
                height={52}
                className='inline-block rounded-full'
              />
            ))}
          </span>
          <p className='text-base font-bold xl:text-xl text-white'>{peopleJoined}</p>
        </div>
      </div>
    </div>
  )
}

const Camp = () => {
  return (
    <section className='2xl:max-container relative flex flex-col py-10 xl:mb-20 xl:py-20'>
      <div className='hide-scrollbar flex h-[500px] w-full items-start justify-start gap-8 overflow-x-auto lg:h-[400px] xl:h-[640px] px-6 lg:px-0 2xl:px-20 3xl:px-0'>
        <CampSite
          backgroundImage='bg-bg-img-1'
          title='Putuk Truno Camp'
          subtitle='Prigen, Pasuruan'
          peopleJoined='50+ Joined'
        />
        <CampSite
          backgroundImage='bg-bg-img-2'
          title='Mountain View Camp'
          subtitle='Somewhere in the Wild'
          peopleJoined='50+ Joined'
        />
      </div>
      <RevealWrapper className='flexEnd mt-10 px-6 lg:-mt-60 lg:mr-6'>
        <div className='reveal-left bg-green-50 p-8 lg:max-w-[500px] xl:max-w-[734px] xl:rounded-5xl xl:px-16 xl:py-20 relative w-full overflow-hidden rounded-3xl'>
          <h2 className='text-[32px] font-normal leading-[120%] 2xl:text-[64px] capitalize text-white'>
            <strong>Feeling Lost</strong> And Not Knowing The Way?
          </h2>
          <p className='text-sm xl:text-base mt-5 text-white'>
            Starting from the anxiety of the climbers when visiting a new climbing location,
            the possibility of getting lost is very large.
            That&apos;s why we are here for those of you who want to start an adventure
          </p>
          <Image
            src='/quote.svg'
            alt='quote'
            width={50}
            height={50}
            className='camp-quote'
          />
        </div>
      </RevealWrapper>
    </section>
  )
}

export default Camp
