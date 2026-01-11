"use client"
import React,{useState} from "react";
import { useSession, signIn, signOut } from "next-auth/react"
import Link from 'next/link'

const Navbar = () => {
  const { data: session } = useSession()
const [showdropdown,setShowdropdown]=useState(false)

  return (
    <nav className='bg-blue-900 shadow-lg text-white flex justify-between items-center px-4 h-16'>
      <div className='logo font-bold text-lg flex justify-center items-center'>
        <span>Get me a Chai</span>
      </div>

      <div>
        {session && <><button
      onClick={()=>setShowdropdown(!showdropdown)}id="dropdownDefaultButton"
  data-dropdown-toggle="dropdown"
  className="  mx-4 justify-center text-white bg-blue-700 hover:bg-blue-800 bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
  type="button"
>
Welcome {session.user.email}
  <svg
    className="w-4 h-4 ms-1.5 -me-0.5"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="m19 9-7 7-7-7"
    />
  </svg>
</button> 

<div
  id="dropdown"
  className= {`z-10 ${showdropdown?"": "hidden"} absolute bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44 dark:bg-gray-700`}>
  <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownDefaultButton">
    <li>
      <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">
        Dashboard
      </a>
    </li>
    <li>
      <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">
        Settings
      </a>
    </li>
    <li>
      <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">
        Earnings
      </a>
    </li>
    <li>
      <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">
        Sign out
      </a>
    </li>
  </ul>
</div>
</>  }

          {!session &&
          (<Link href={"/dashboard"}>
            <button className='text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5'>
              Dashboard
            </button>
          </Link>
        )}

      {!session &&(
        
            <button className='text-white bg-gradient-to-br from-purple-600 to-blue-500 mx-1 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5' onClick={()=>{signOut()}}>
              LogOut
            </button>
        )}
        {!session &&(
          <Link href={"/login"}>
            
            <button className='text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5' >
              Login
            </button>
          </Link>)}
      </div>
    </nav>
  )
}

export default Navbar
