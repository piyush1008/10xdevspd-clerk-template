import React from 'react'
import {
    ClerkProvider,
    SignInButton,
    SignUpButton,
    SignedIn,
    SignedOut,
    UserButton,
  } from '@clerk/nextjs'
const Navbar = () => {
  return (
    <div>
        <header className="flex justify-end items-center p-4 gap-4 h-16">
            <SignedOut>
                <SignInButton >
                    <button className='bg-green-700 px-3 py-2 rounded-md'>Sign In</button>
                </SignInButton>
                <SignUpButton>
                <button className='bg-green-700 px-3 py-2 rounded-md'>Sign Up</button>
                </SignUpButton>
            </SignedOut>
            <SignedIn>
            <UserButton />
            </SignedIn>
        </header>
  </div>
  )
}

export default Navbar