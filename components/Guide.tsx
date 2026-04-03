import Image from "next/image";
import RevealWrapper from "./RevealWrapper";

const Guide = () => {
  return (
    <section className="flexCenter flex-col">
      <RevealWrapper className="padding-container max-container w-full pb-24">
        <Image src="/camp.svg" alt="camp" width={50} height={50} className="reveal" />
        <p className="reveal reveal-delay-1 regular-18 -mt-1 mb-3 text-green-50 uppercase">
          We are here for you
        </p>
        <div className="flex flex-wrap justify-between gap-5 lg:gap-10">
          <h2 className="reveal reveal-delay-2 text-[32px] font-bold leading-[120%] 2xl:text-[64px] 2xl:max-w-[390px] md:max-w-[200px] capitalize">
            Guide You to easy path
          </h2>
          <p className="reveal reveal-delay-3 regular-16 text-gray-30 xl:max-w-[520px] 2xl:max-w-[600px] text-justify">
            Only with the hilink application you will no longer get lost and get
            lost again, because we already support offline maps when there is no
            internet connection in the field. Invite your friends, relatives and
            friends to have fun in the wilderness through the valley and reach
            the top of the mountain
          </p>
        </div>
      </RevealWrapper>

      <RevealWrapper className="flexCenter max-container relative w-full">
        <Image
          src="/boat.png"
          alt="boat"
          width={1440}
          height={580}
          className="reveal w-full object-cover object-center 2xl:rounded-5xl min-h-[300px] md:min-h-[400px] lg:min-h-[580px]"
        />
        <div className="reveal-left reveal-delay-2 absolute flex bg-white py-8 pl-5 pr-7 gap-3 rounded-3xl shadow-md md:left-[5%] lg:top-20">
          <Image src="/meter.svg" alt="compass" width={16} height={158} className="h-full w-auto"/>
          <div className="flexBetween flex-col">
            <div className="flex w-full flex-col">
              <div className="flexBetween w-full">
                <p className="regular-16 text-gray-20">Destination</p>
                <p className="bold-16 text-green-50">50 Min</p>
              </div>
              <p className="bold-20 mt-2">Aguas Calientes</p>
            </div>
            <div className="flex w-full flex-col">
              <p className="regular-16 text-gray-20">Start Track</p>
              <p className="bold-20 mt-2">Wonorejo Pasuruan</p>
            </div>
          </div>
        </div>
      </RevealWrapper>
    </section>
  );
};

export default Guide;
