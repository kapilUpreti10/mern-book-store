import React,{useState} from 'react'
import {Link} from 'react-router-dom'

// react icons
import { LuMenu } from "react-icons/lu";
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";


const Header = () => {
  const [showMenu,setshowMenu] = useState(false)
  const [darkMode,setDarkMode]=useState(false)
  return (
    <header>
    <div className='flex flex-row justify-between items-center my-3 md:px-10 darK:text-white'>
      <div className='flex flex-col items-center pl-5  text-md text-green-500'>
          <p className="text-[1.2rem] font-semibold"><Link to="/">Kapil Book</Link></p>
          <p className=''><Link to="/">Book for the life and love</Link></p>
      </div>
      <div className='flex gap-5 lg:gap-20 '>
      <div className='lg:order-2 cursor-pointer'>
       <MdLightMode size={30} onClick={
        ()=>setDarkMode(!darkMode)} className={`${darkMode? "hidden":""}`}/>
      <MdDarkMode size={30} className={`${darkMode? "":"hidden"}`} onClick={()=>setDarkMode(!darkMode)} />
      </div>
      <div className=' pr-5 cursor-pointer md:hidden'>
          
          <LuMenu size={30} onClick={()=>setshowMenu(!showMenu)}/>
      </div>

      <div className='hidden md:inline-flex flex-row flex-nowrap justify-between items-center'>
        <ul className='flex flex-row flex-nowrap gap-10 items-center font-semibold text-[1.1rem]'>
          <li className='hover:text-red-700 '><Link to="/">Home</Link></li>
          <li className='hover:text-red-700 '><Link to="/about">About</Link></li>
          <li className='hover:text-red-700 '><Link to="/contact">Contact</Link></li>
          <li className='hover:text-red-700 '><Link to="/project">Project</Link></li>
          <li className='hover:text-red-700 '><Link to="/signup">SignUp</Link></li>
        </ul>
      </div>
      </div>
    </div>
    <div className={`w-[60%] bg-[#f9f9f9] ${showMenu ? "" :"hidden"}`}>
      <ul className='flex flex-col gap-5 text-[1.1rem] py-5 px-3 z-30'>
        <li className='hover:bg-[#d5bdac] px-5 py-3'><Link to="/">Home</Link></li>
        <li className='hover:bg-[#d5bdac] px-5 py-3'><Link to="/about">About</Link></li>
        <li className='hover:bg-[#d5bdac] px-5 py-3'><Link to="/contact">Contact</Link></li>
        <li className='hover:bg-[#d5bdac] px-5 py-3'><Link to="/project">Project</Link></li>
        <li className='hover:bg-[#d5bdac] px-5 py-3'><Link to="/signup">Signup</Link></li>
      </ul>
    </div>
    </header>
  )
}

export default Header;
