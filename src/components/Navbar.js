import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const Navbar = () => {
  return (
    
    <header>
      <nav>
        <Link href="/" className='logo'>
        <Image src="/icons/logo.png" width={24} height = {24} alt="" />

        <p>Eventix</p>
        </Link>

        <ul className='list-none'>
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/"}>Explore Events</Link>
          </li>
          <li>
            <Link href={"/"}>Create Events</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar