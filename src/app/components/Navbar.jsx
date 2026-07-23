import React from 'react'
import Link from "next/link";

function Navbar() {
  return (
    <>
      <nav className="bg-gray-300 text-white shadow-md">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1  className="text-2xl font-bold">My Website</h1>
         
        <div className="flex gap-8 text-lg">

        <Link href="/"  className="hover:text-yellow-300 transition">Home</Link>
        <Link href="/"  className="hover:text-yellow-300 transition">About</Link>
        <Link href="/"  className="hover:text-yellow-300 transition">Contact</Link>
        
        <Link href="/"  className="hover:text-yellow-300 transition">Service</Link>

        </div>

        </div>
      </nav>
    </>
  )
}

export default Navbar
