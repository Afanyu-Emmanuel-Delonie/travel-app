'use client'

import { NAV_LINKS } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative z-30 w-full">
      <div className="flexBetween max-container padding-container py-5">
        <Link href="/">
          <Image src="/hilink-logo.svg" alt="HiLink logo" width={74} height={29} />
        </Link>

        <ul className="hidden h-full gap-12 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              href={link.href}
              key={link.key}
              className="regular-16 text-gray-50 flexCenter cursor-pointer pb-1.5 transition-all hover:font-bold hover:border-b-2 hover:border-green-50"
            >
              {link.label}
            </Link>
          ))}
        </ul>

        <div className="hidden lg:flex">
          <Button type="button" title="Login" icon="/user.svg" variant="btn_dark_green" />
        </div>

        <Image
          src="/menu.svg"
          alt="menu"
          width={32}
          height={32}
          className="inline-block cursor-pointer lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        />
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col px-6 py-4 gap-4 lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              href={link.href}
              key={link.key}
              className="regular-16 text-gray-50 cursor-pointer py-2 hover:font-bold hover:border-b-2 hover:border-green-50"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 w-full">
            <Button type="button" title="Login" icon="/user.svg" variant="btn_dark_green" full />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
