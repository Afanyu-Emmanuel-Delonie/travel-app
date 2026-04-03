import { FEATURES } from "@/constants"
import Image from "next/image"

type FeatureItemProps = {
  title: string;
  icon: string;
  variant: string;
  description: string;
}

const FeatureItem = ({ title, icon, variant, description }: FeatureItemProps) => {
  const bgColor = variant === 'green' ? 'bg-green-50' : 'bg-orange-50'

  return (
    <li className="flex w-full flex-1 flex-col items-start">
      <div className={`rounded-full p-4 lg:p-7 mb-5 ${bgColor}`}>
        <Image src={icon} alt={title} width={28} height={28} />
      </div>
      <h3 className="text-xl font-bold lg:text-2xl">{title}</h3>
      <p className="text-sm lg:text-base mt-3 text-gray-30">{description}</p>
    </li>
  )
}

const Features = () => {
  return (
    <section className="flexCenter overflow-hidden bg-feature-bg bg-center bg-no-repeat py-24">
      <div className="max-container padding-container relative w-full flex justify-end -gap-20">
        <div className="flex flex-1 lg:min-h-[900px]">
          <Image src="/phone.png" alt="phone" width={440} height={1000} className="feature-phone" />
        </div>
        <div className="z-20 flex w-full flex-col lg:w-[60%]">
          <div className="relative">
            <Image src="/camp.svg" alt="camp" width={50} height={50} className="absolute left-[-5px] top-[-28px] w-10 lg:w-[50px]" />
            <h2 className="text-[40px] font-bold leading-[120%] lg:text-[64px]">Our Features</h2>
          </div>
          <ul className="mt-10 grid gap-10 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <FeatureItem
                key={feature.title}
                title={feature.title}
                icon={feature.icon}
                variant={feature.variant}
                description={feature.description}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Features
