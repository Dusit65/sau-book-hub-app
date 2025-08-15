import Link from 'next/link'
import React from 'react'

export default function NavCategory() {
  return (
    <nav>
        <div className='flex justify-center gap-6 bg-red-300 py-5'>
            <Link className='hover:font-bold' href="/books/categories/actions">Action</Link>
            <Link className='hover:font-bold' href="/books/categories/comedy">Comedy</Link>
            <Link className='hover:font-bold' href="/books/categories/horrors">Horror</Link>
            <Link className='hover:font-bold' href="/books/categories/sadness">Sadness</Link>

            
        </div>
    </nav>
  )
}