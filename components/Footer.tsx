import { FOOTER_CONTACT_INFO, FOOTER_LINKS, SOCIALS } from '@/constants'
import Image from 'next/image'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className='bg-white border-t border-gray-10'>
      <div className='padding-container max-container flex w-full flex-col gap-14 py-16'>

        {/* Top - 5 columns */}
        <div className='flex flex-col gap-10 md:flex-row md:justify-between'>

          {/* Col 1 - Logo */}
          <div className='flex flex-col gap-4'>
            <Link href='/'>
              <Image src='/hilink-logo.svg' alt='HiLink logo' width={74} height={29} />
            </Link>
          </div>

          {/* Col 2 & 3 - Footer Links */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title} className='flex flex-col gap-4'>
              <h4 className='text-base font-bold text-gray-90'>{col.title}</h4>
              <ul className='flex flex-col gap-3'>
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href='/' className='text-sm text-gray-50 hover:text-gray-90 transition-colors'>
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Col 4 - Contact */}
          <div className='flex flex-col gap-4'>
            <h4 className='text-base font-bold text-gray-90'>{FOOTER_CONTACT_INFO.title}</h4>
            <ul className='flex flex-col gap-3'>
              {FOOTER_CONTACT_INFO.links.map((item) => (
                <li key={item.label} className='flex flex-col'>
                  <span className='text-sm text-gray-50'>{item.label}</span>
                  <span className='text-sm font-bold text-gray-90'>{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5 - Socials as row */}
          <div className='flex flex-col gap-4'>
            <h4 className='text-base font-bold text-gray-90'>{SOCIALS.title}</h4>
            <div className='flex flex-row gap-3'>
              {SOCIALS.links.map((icon) => (
                <Link href='/' key={icon}>
                  <Image src={icon} alt='social icon' width={24} height={24} />
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className='flex flex-col items-center justify-between gap-4 border-t border-gray-10 pt-8 md:flex-row'>
          <p className='text-sm text-gray-50'>2024 HiLink | All rights reserved</p>
          <p className='text-sm text-gray-50'>
            Reference:{' '}
            <Link href='https://www.jsmastery.pro' target='_blank' rel='noopener noreferrer' className='font-bold text-green-50 hover:underline'>
              JavaScript Mastery
            </Link>
            {' '} | Built by{' '}
            <Link href='https://afanyu.netlify.app/' target='_blank' rel='noopener noreferrer' className='font-bold text-green-50 hover:underline' style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              &lt;Afanyu /&gt;
            </Link>
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
