import React, { useState } from "react";
import { LogIn, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = <>

  <NavLink to='/livechat'>LIve-Chat</NavLink>
  <NavLink to=''>AI Therapist</NavLink>
  <NavLink to=''>Quiz</NavLink>
  <NavLink to=''>Anonymous Sharing</NavLink>
  <NavLink to=''>About Us</NavLink>
  </>

  return (
    <div className="flex justify-between items-center max-w-11/12 mx-auto mt-6 px-4 font-semibold">
      {/* Logo */}
      <div className="text-xl font-bold">Logo <span className='text-sm '>(স্যার আপনে একটা লোগো ঠিক করে দিতে পারেন)</span></div>

      {/* Desktop Menu */}
      <div className="hidden md:block">
        <ul className="flex justify-center items-center gap-6">
          {menuItems}
        </ul>
      </div>

      {/* Login Button */}
      <div className="hidden md:flex items-center gap-2 cursor-pointer hover:text-blue-600">
        <p>Log in</p>
        <LogIn />
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-transparent shadow-md md:hidden mb-11">
          <ul className="flex flex-col items-center gap-2 py-3">
           
              {menuItems}
            
            <li className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
              <p>Log in</p>
              <LogIn />
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
