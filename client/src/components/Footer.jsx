import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaFacebook, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className='border border-t-8 border-teal-500 mt-auto absolute bottom-0 w-full'>
      <div className='w-[90vw] mx-auto'>
        <div className='flex flex-row justify-between my-10'>
          <div className='flex gap-9 justify-between ml-10'>
            <ul>
              <p className='text-[1.1rem] font-semibold mb-2'>ABOUT</p>
              <li>
                <Link to="#">Help and Support</Link>
              </li>
              <li>
                <Link to="#">Donate Me</Link>
              </li>
            </ul>
            <ul>
              <p className='text-[1.1rem] font-semibold mb-2'>LEGAL</p>
              <li>
                <Link to="#">Privacy Policy</Link>
              </li>
              <li>
                <Link to="#">Terms and Conditions</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className='flex justify-around bg-[#2294ed] py-2 w-[100vw]'>
        <span className='font-semibold text-white'>
          © {new Date().getFullYear()} Kapil Book Store. All rights reserved.
        </span>
        <ul className='flex gap-5'>
          <li>
            <Link to="https://github.com/kapilUpreti10"><FaGithub size={20}/></Link>
          </li>
          <li>
            <Link to="https://www.facebook.com/profile.php?id=100092490999340"><FaFacebook size={20}/></Link>
          </li>
          <li>
            <Link to="https://www.linkedin.com/in/kapil-upreti-5a2676296"><FaLinkedin size={20}/></Link>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
