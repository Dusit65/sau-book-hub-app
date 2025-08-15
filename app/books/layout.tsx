import NavCategory from '@/components/NavCategory';
import React from 'react'

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
   return (
    <div>
        
        <NavCategory/>
        {children}
        
    </div>
  )
}
