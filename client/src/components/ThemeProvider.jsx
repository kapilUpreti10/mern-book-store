/* eslint-disable react/prop-types */
import React from 'react'
import {  useSelector } from 'react-redux'
const ThemeProvider = ({children}) => {
    const {theme}=useSelector(state=>state.theme);
    console.log(theme);
  return (
    <div className={`${theme}`}>
        {/* <div className="bg-white text-gray-700 dark:text-white dark:bg-[rgb(16,23,42)] min-h-screen"> */}
        <div className={`${theme==="light"?"text-black bg-white":"text-white bg-[rgb(16,23,42)]"} min-h-screen`}>
         {children}
        </div>
      
    </div>
  )
}

export default ThemeProvider;

// note in tailwind css to activate dark mode we need to have classname dark in the parent div or in the root html tag ie <html className="dark"> in index.html so it is easier to make in parent tag