import axios from 'axios';
import { API_URL } from '../config';
import React, { useContext, useEffect, useState } from 'react'
import { FaCartShopping, FaMagnifyingGlass, FaUser, FaBars, FaXmark } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { CartContext } from '../pages/frontend/CartContext';
import logo from '../assets/logo.png';

function Header() {
   let { state } = useContext(CartContext)
   let [category, setCategory] = useState([])
   let [isMenuOpen, setIsMenuOpen] = useState(false);

   useEffect(() => {
      axios.get(`${API_URL}/categories`).then(a => setCategory(a.data));
   }, [])

   return (
      <>
         {/* Top Bar / Navbar */}
         <header className='sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100'>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex justify-between items-center h-16 gap-8">

                  {/* Logo */}
                  <div className="flex-shrink-0 flex items-center">
                     <Link to="/" className='flex items-center'>
                        <img src={logo} alt="Krishna Majhi" className="h-12 w-auto object-contain" />
                     </Link>
                  </div>

                  {/* Search Bar - Hidden on mobile */}
                  <div className="hidden md:flex flex-1 max-w-2xl relative">
                     <div className="relative w-full">
                        <input
                           type="text"
                           placeholder="Search for products, brands and more..."
                           className="w-full pl-4 pr-10 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-gray-50 text-gray-700 transition"
                        />
                        <button className="absolute right-0 top-0 h-full px-4 text-gray-400 hover:text-green-600 transition">
                           <FaMagnifyingGlass />
                        </button>
                     </div>
                  </div>

                  {/* Right Icons */}
                  <div className="hidden md:flex items-center space-x-6">
                     <Link to="/contact" className="text-gray-600 hover:text-green-600 font-medium text-sm transition">
                        Contact
                     </Link>
                     <Link to="/admin" className="text-gray-600 hover:text-green-600 transition">
                        <FaUser className="text-xl" />
                     </Link>
                     <Link to="/cart" className='group flex items-center gap-2 relative'>
                        <div className="relative p-2 text-gray-600 group-hover:text-green-600 transition">
                           <FaCartShopping className="text-xl" />
                           {state.cart.length > 0 && (
                              <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-orange-500 rounded-full">
                                 {state.cart.length}
                              </span>
                           )}
                        </div>
                        <span className="font-medium text-gray-700 group-hover:text-green-600 hidden lg:block">Cart</span>
                     </Link>
                  </div>

                  {/* Mobile menu button */}
                  <div className="md:hidden flex items-center">
                     <Link to="/cart" className='mr-4 relative p-1 text-gray-600'>
                        <FaCartShopping className="text-xl" />
                        {state.cart.length > 0 && (
                           <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold leading-none text-white bg-orange-500 rounded-full">
                              {state.cart.length}
                           </span>
                        )}
                     </Link>
                     <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-green-600 focus:outline-none">
                        {isMenuOpen ? <FaXmark className="text-2xl" /> : <FaBars className="text-2xl" />}
                     </button>
                  </div>
               </div>
            </div>

            {/* Mobile Navigation & Search */}
            {isMenuOpen && (
               <div className="md:hidden bg-white border-t border-gray-100">
                  <div className="px-4 pt-4 pb-2">
                     <div className="relative">
                        <input
                           type="text"
                           placeholder="Search..."
                           className="w-full pl-4 pr-10 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-green-500 bg-gray-50 text-sm"
                        />
                        <FaMagnifyingGlass className="absolute right-3 top-2.5 text-gray-400" />
                     </div>
                  </div>
                  <nav className="px-2 pt-2 pb-4 space-y-1">
                     <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:bg-green-50 hover:text-green-600" onClick={() => setIsMenuOpen(false)}>Home</Link>
                     {category.map(a => (
                        <Link to={`/products/category/${a._id}`} key={a._id} className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-green-50 hover:text-green-600" onClick={() => setIsMenuOpen(false)}>
                           {a.name}
                        </Link>
                     ))}
                     <Link to="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-green-50 hover:text-green-600" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                  </nav>
               </div>
            )}
         </header>

         {/* Secondary Navbar (Categories) - Desktop Only */}
       <nav className="hidden md:block bg-white border-b border-gray-200 sticky top-0 z-40">
  <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-8">
    <div className="flex items-center space-x-8 h-14 overflow-x-auto no-scrollbar">

      {/* Home */}
      <Link
        to="/"
        className="relative text-lg font-bold text-gray-900 hover:text-green-600 transition duration-200
                   after:absolute after:left-0 after:-bottom-2 after:h-[3px] after:w-0 after:bg-green-600
                   hover:after:w-full after:transition-all after:duration-300 whitespace-nowrap"
      >
        Home
      </Link>

      {/* Categories */}
      {category.map((a) => (
        <Link
          key={a._id}
          to={`/products/category/${a._id}`}
          className="relative text-lg font-semibold text-gray-700 hover:text-green-600 transition duration-200
                     after:absolute after:left-0 after:-bottom-2 after:h-[3px] after:w-0 after:bg-green-600
                     hover:after:w-full after:transition-all after:duration-300 whitespace-nowrap"
        >
          {a.name}
        </Link>
      ))}
    </div>
  </div>
       </nav>


      </>
   )
}

export default Header