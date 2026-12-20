import React, { useEffect, useState } from 'react'
import Login from './Login'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [sticky, setSticky] = useState(false)
  
  useEffect(()=>{
    const handelScroll = ()=>{
      if(window.scrollY > 0)
      {
        setSticky(true)
      }
      else{
        setSticky(false)
      }
    }

    window.addEventListener("scroll", handelScroll)

    return ()=>{
      window.removeEventListener("scroll", handelScroll)
    }
  }, [])

  const navItems = (
    <>
      <li><a href='/'>Home</a></li>
      <li><a href='/courses'>Course</a></li>
      <li><a href='/contact'>Contact</a></li>
      <li><a href='/about'>About</a></li>
    </>
  )
  return (
    <div className={`max-w-screen-2xl container mx-auto md:px-20 px-4 z-[200000] fixed top-0 left-0 right-0 ${sticky ? 'sticky-navbar shadow-md bg-base-300 duration-300 transition-all ease-in-out' : ""}`}>
      <div className='navbar'>
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              {navItems}
            </ul>
          </div>
          <a className="text-2xl font-bold cursor-pointer">BookStore</a>
        </div>
        <div className='navbar-end'>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {navItems}
          </ul>
        </div>
        <div className='hidden md:block mr-4'>
          <label className="input outline-none border-gray-100">
            <svg className=" h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input type="search" required placeholder="Search" />
          </label>
        </div>
        <div >
          <Link  to="/login">
          <button className=" bg-black text-white px-3 py-1 rounded-md cursor-pointer">Login</button>
          </Link>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar