// In your Header.js file

import React, { useEffect, useState} from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../utils/redux/slice/themeSlice';
import { MdLightMode, MdDarkMode } from "react-icons/md";
import { LuMenu } from "react-icons/lu";

const Header = () => {
  const [showMenu, setshowMenu] = useState(false);
  const theme = useSelector(state => state.theme.theme);
  const dispatch = useDispatch();

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  console.log(theme); // Check the current theme in the console

    // const handleClickOutside=(event)=>{
    //   if(showMenu && !event.target.closest('.navbar-menu')){
    //     setshowMenu(!showMenu)
    //   }
    // }
    // document.body.addEventListener("click",handleClickOutside)
// console.log(showMenu)
  return (
    <header >
      <div className={` flex flex-row justify-between items-center py-3 ${theme==="dark"? "bg-[#D69667]":"bg-[#2C3E50]"} md:px-10 dark:text-white fixed w-full `}>
        <div className={`flex flex-col items-center pl-5 text-md ${theme==="light"? "text-green-500":"text-blue-700"} `}>
          <p className="text-[1.2rem] font-semibold"><Link to="/">Kapil Book</Link></p>
          <p className=''><Link to="/">Book for the life and love</Link></p>
        </div>
        <div className='flex gap-8 lg:gap-20'>
          <div className=' '>
            <button onClick={handleThemeToggle} className="cursor-pointer order-4" >
              {theme === "light" ? (<MdLightMode size={28} />) : (<MdDarkMode size={28} />)}
            </button>
          </div>
          <div className=' pr-5 cursor-pointer md:hidden'>
            <LuMenu size={30} onClick={() => setshowMenu(!showMenu)} />
          </div>
          <div className='hidden md:inline-flex flex-row flex-nowrap justify-between items-center '>
            <ul className='flex flex-row flex-nowrap gap-5 lg:gap-10 items-center font-semibold text-[1.1rem]'>
              <li className='hover:text-red-700 '><Link to="/">Home</Link></li>
              <li className='hover:text-red-700 '><Link to="/about">About</Link></li>
              <Link to="/contact"><li className='hover:text-red-700 '>Contact</li></Link>
              <li className='hover:text-red-700 '><Link to="/project">Project</Link></li>
              <li className='hover:text-red-700 '><Link to="/signup">SignUp</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className={`navbar-menu w-[300px] ${theme==="light"? "bg-[#f9f9f9]":"text-white bg-[#333333]"} ${showMenu ? "" : "hidden"} fixed top-20 left-0  min-h-screen md:hidden`}>

        <ul className='flex flex-col gap-5 text-[1.1rem] py-5 px-3 '>
          <li className='hover:bg-[#d5bdac] px-5 py-3'><Link to="/">Home</Link></li>
          <li className='hover:bg-[#d5bdac] px-5 py-3'><Link to="/about">About</Link></li>
          <li className='hover:bg-[#d5bdac] px-5 py-3'><Link to="/contact">Contact</Link></li>
          <li className='hover:bg-[#d5bdac] px-5 py-3'><Link to="/project">Project</Link></li>
          <li className='hover:bg-[#d5bdac] px-5 py-3'><Link to="/signup">Signup</Link></li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
