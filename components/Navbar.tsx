import React from 'react'
import Link from "next/link"

const Navbar = () => {
  return (
    <header>
        <nav>
            <Link href="/" className='logo' >
                <h1>logo</h1>
                <p>Event</p>
            </Link>
            <ul>
                <Link href='/'>Home</Link>
                <Link href='/'>Events</Link>
                <Link href='/'>create</Link>
            </ul>
        </nav>
    </header>
  )
}

export default Navbar