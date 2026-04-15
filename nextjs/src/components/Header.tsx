"use client";

import { useState } from "react";
import { Search, ShoppingCart, Menu, X, Info, Bell, User } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Announcement Bar */}
      <div className="bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm pt-4 pb-2 -mt-2 px-4 flex justify-center items-start gap-2 font-medium text-white text-xs md:text-sm tracking-wide pointer-events-auto">
        <p>$9 Flat Rate | Free Shipping $150+ | Duties &amp; Taxes Prepaid</p>
        <Info className="w-4 h-4 cursor-pointer hover:opacity-80 transition-opacity mt-[2px]" />
      </div>

      {/* Main Navigation Container */}
      <div className="relative z-10 w-[98%] max-w-[1920px] mx-auto pointer-events-auto">
        <div className="bg-white rounded-3xl shadow-md w-full px-8 py-4 lg:px-10 lg:py-5 flex items-center justify-between transition-all duration-300">
          
          {/* Logo & Mobile Menu Toggle */}
          <div className="flex flex-1 items-center">
            {/* Hamburger - Mobile only */}
            <button
              type="button"
              className="md:hidden mr-4 p-1 hover:text-gray-600 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
            >
              {menuOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
            </button>
            
            <Link href="/" className="text-xl md:text-2xl font-black tracking-widest uppercase">
              NOMAD
            </Link>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center justify-center gap-8 xl:gap-10">
            {["Best Sellers", "Cases", "Apple Watch", "Charging", "Tracking & Wallets", "More Gear"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-[14px] lg:text-[15px] font-semibold text-gray-900 hover:text-gray-500 transition-colors"
              >
                {item}
              </Link>
            ))}
            <Link
              href="#"
              className="text-[14px] lg:text-[15px] font-semibold text-blue-600 hover:text-blue-400 transition-colors"
            >
              Sale
            </Link>
          </nav>

          {/* Right: Action Icons */}
          <ul className="flex flex-1 justify-end items-center gap-6">
            <li className="hidden md:block">
              <button aria-label="Notifications" className="text-gray-900 hover:text-gray-500 transition-colors flex items-center">
                <Bell className="w-5 h-5 lg:w-6 lg:h-6 stroke-[1.5]" />
              </button>
            </li>
            <li className="hidden md:block">
              <button aria-label="Account" className="text-gray-900 hover:text-gray-500 transition-colors flex items-center">
                <User className="w-5 h-5 lg:w-6 lg:h-6 stroke-[1.5]" />
              </button>
            </li>
            <li className="hidden md:flex">
              <button aria-label="Search" className="text-gray-900 hover:text-gray-500 transition-colors flex items-center">
                <Search className="w-5 h-5 lg:w-6 lg:h-6 stroke-[1.5]" />
              </button>
            </li>
            <li className="flex items-center">
              <button aria-label="Cart" className="text-gray-900 hover:text-gray-500 transition-colors relative flex items-center">
                <ShoppingCart className="w-5 h-5 lg:w-6 lg:h-6 stroke-[1.5]" />
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden absolute top-auto left-4 right-4 mt-2 bg-white rounded-3xl shadow-lg border border-gray-100 p-6 flex flex-col gap-4 pointer-events-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-5 pb-4">
             {["Best Sellers", "Cases", "Apple Watch", "Charging", "Tracking & Wallets", "More Gear", "Sale"].map((item) => (
              <Link
                key={item}
                href="#"
                className={`text-lg font-semibold tracking-wide ${item === 'Sale' ? 'text-blue-600' : 'text-gray-900'}`}
              >
                {item}
              </Link>
            ))}
          </nav>
          <ul className="flex gap-8 pt-4 border-t border-gray-100 justify-center text-gray-800">
             <li><button aria-label="Notifications" className="hover:text-gray-500 transition-colors"><Bell className="w-6 h-6 stroke-[1.5]" /></button></li>
             <li><button aria-label="Account" className="hover:text-gray-500 transition-colors"><User className="w-6 h-6 stroke-[1.5]" /></button></li>
             <li><button aria-label="Search" className="hover:text-gray-500 transition-colors"><Search className="w-6 h-6 stroke-[1.5]" /></button></li>
          </ul>
        </div>
      )}
    </header>
  );
}
