interface campProps{
  backgroundImage: string;
  title: string;
  subtitle: string;
  peopleJoined: string;
}

const CampSite = ({backgroundImage, title, subtitle, peopleJoined}: campProps ) => {
  return (
    <div className={`h-full w-full min-w-[1100px] ${backgroundImage}
      bg-cover bg-no-repeat lg:rounded-r-5xl 2xl:rounded-5xl`}></div>
  )
}

const Camp = () => {
  return (
    <section className='w-full relative flex flex-col py-10 lg:py-20 xl:mb-20'>
     <div>
      
     </div>
    </section>
  )
}

export default Camp