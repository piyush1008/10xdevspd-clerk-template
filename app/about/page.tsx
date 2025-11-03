"use client";
import React from 'react'
import { useUser } from '@clerk/nextjs'
const page = () => {

    const {isSignedIn, user, isLoaded}=useUser();
    if(!isLoaded) return <div>Loading...</div>
    if(!isSignedIn) return <div>You are not signed in</div>
  return (
    <div>Your name is {user?.firstName} {user?.lastName}</div>
  )
}

export default page