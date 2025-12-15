import React from 'react'
import "./Navbar.css";
const Navbar = () => {
  return (
    <div className='navbar'>
      <ul className='nav-links'>
        <li> About</li>
         <li> Blog</li> 
         <li> Templates</li>
         {/* <li className='logo'>Logo</li> */}
         <li> Courses</li>
         <li> Service</li>
         <li> Contact</li>
      </ul>
    </div>
  )
}

export default Navbar
