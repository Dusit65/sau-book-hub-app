import Link from 'next/link'
import React from 'react'

export default function NavBarMain() {
  return (
    <nav>
      <div className="h-screen w-60 bg-amber-300 fixed top-0 left-0 flex flex-col p-5 gap-4">
        <Link className="hover:font-bold" href="/">Home</Link>
        <Link className="hover:font-bold" href="/books">Book list</Link>
        <Link className="hover:font-bold" href="/reviews">Review</Link>
        <Link className="hover:font-bold" href="/community">Community</Link>
        <Link className="hover:font-bold" href="/profile">Profile</Link>
        <Link className="hover:font-bold" href="/admin">Admin</Link>
        <Link className="hover:font-bold" href="/about">About</Link>

        {/* ดันไปล่างสุด */}
        <Link className="hover:font-bold mt-170" href="/login">Login</Link>
      </div>
    </nav>
  )
}
