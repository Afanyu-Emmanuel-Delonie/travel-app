import Image from "next/image"
import Link from "next/link"

const Navbar = () => {
  return (
    <nav className="border-2 border-amber-500 relative z-30 w-full">
      <div className="flexBetween max-container padding-container py-5">
        <Link href={"/"}> 
         <Image src={"/hilink-logo.svg"} />
        </Link>
      </div>
    </nav>
  )
}

export default Navbar