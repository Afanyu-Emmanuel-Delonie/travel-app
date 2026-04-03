import { NAV_LINKS } from "@/constants"
import Image from "next/image"
import Link from "next/link"

const Navbar = () => {
  return (
    <nav className="relative z-30 w-full">
      <div className="flexBetween max-container padding-container py-5">
        <Link href={"/"}> 
         <Image src="/hilink-logo.svg" alt="HiLink logo" width={74} height={29} />

         <ul className="hidden h-full gap-12 lg:flex">
            {NAV_LINKS.map(link) => (
                <Link 
            )}
         </ul>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar