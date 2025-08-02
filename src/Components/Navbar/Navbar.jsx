import React, { useState } from 'react';
import './Navbar.css'
import logo from '../Assets/logo.jpg'
import cart_icon from '../Assets/cart_icon.png'
import { Link } from 'react-router-dom';

export const Navbar = () => {
    const [menu , setMenu] = useState("shop");
  return (
    <div className='navbar'>
    <img src={logo} alt='' className='nav-logo-img' />
      <div className='nav-logo'>
        <p>Kurti Kindness</p>
      </div>

      <ul className='nav-menu'>
        <li onClick={()=>{setMenu("shop")}}><Link style={ {textDecoration : 'none'}} to='/'>Shop</Link>{menu==="shop"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("kurtis")}}><Link style={ {textDecoration : 'none'}} to='/kurtis'>Kurtis</Link>{menu==="kurtis"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("about")}}><Link style={ {textDecoration : 'none'}} to='/about'>About</Link>{menu==="about"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("contactus")}}><Link style={ {textDecoration : 'none'}} to='/contactus'>Contact Us</Link>{menu==="contactus"?<hr/>:<></>}</li>
      </ul>

      <div className='nav-login-cart'>
        <Link to='/login'><button>Login</button></Link>
        <Link to='/cart'><img src={cart_icon} alt='Cart' /></Link>
        <div className='nav-cart-count'>0</div>
      </div>
    </div>
  )
}
