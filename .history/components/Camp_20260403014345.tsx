interface campProps{
  backgroundImage: string;
  title: string;
  subtitle: string;
  peopleJoined: string;
}

const CampSite = ({backgroundImage, title, subtitle, peopleJoined}: campProps ) => {
  return (
    <div className={`h-full w-full min-w-[600px] lg:min-w-[1100px] xl:min-w-[1200px] 2xl:min-w-[1400px] ${backgroundImage}
      bg-cover bg-no-repeat lg:rounded-r-5xl 2xl:rounded-5xl`}></div>
  )
}

const Camp = () => {
  return (
    <section className='w-full relative '>
     <div className="max-container padding-container flex flex-col py-10 lg:py-20 xl:mb-20">
       <div className='hide-scrollbar flex h-[340px] w-full items-start justify-start gap-8 overflow-x-auto lg:h-[400px] xl:h-[640px]'>
        <CampSite
        backgroundImage="bg-bg-img-1"
        title="Putuk Truno Camp"
        subtitle="Prigen, Pasuruan"
        peopleJoined="50k+ Joined"
        />
      </div>
     </div>
    </section>
  )
}

export default Camp