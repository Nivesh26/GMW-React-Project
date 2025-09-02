import React, { useState } from "react";
import logo from "../assets/logo.svg";
import user from "../assets/User.svg";
import booking from "../assets/Booking.svg";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

const AdminNavbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md px-4 md:px-20">
      <div className="flex justify-between items-center h-[80px]">
        {/* Logo */}
        <div className="w-[100px] h-auto">
          <Link to="/adminhome">
            <img src={logo} alt="Logo" />
          </Link>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-black">
          <Link to="/adminhome" className="hover:text-red-600">
            Home
          </Link>
          <Link to="/adminuser" className="hover:text-red-600">
            Users
          </Link>
          <Link to="/adminservice" className="hover:text-red-600">
            Services
          </Link>
          <Link to="/adminproduct" className="hover:text-red-600">
            Products
          </Link>
        </nav>

        {/* Desktop Search + Icons */}
        <div className="hidden md:flex items-center gap-2">
          <input
            type="text"
            placeholder="search..."
            className="w-[250px] px-4 py-2 border-none rounded-full bg-[#e0e0e0] text-[16px] text-[#555] outline-none transition-shadow duration-300 ease-in-out"
          />

          <Link to="">
            <img src={booking} alt="booking" className="w-9 h-9 rounded-full" />
          </Link>

          <Link to="/adminprofile">
            <img src={user} alt="User" className="w-9 h-9 rounded-full" />
          </Link>
        </div>

        {/* Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-2xl focus:outline-none"
          >
            {isMobileMenuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-md px-4 pb-4">
          <nav className="flex flex-col gap-4 mt-2 text-black">
            <Link
              to="/adminhome"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-red-600"
            >
              Home
            </Link>
            <Link
              to="/adminuser"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-red-600"
            >
              Users
            </Link>
            <Link
              to="/adminservice"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-red-600"
            >
              Services
            </Link>
            <Link
              to="/adminproduct"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-red-600"
            >
              Products
            </Link>

            <input
              type="text"
              placeholder="search..."
              className="w-full px-4 py-2 border-none rounded-full bg-[#e0e0e0] text-[16px] text-[#555] outline-none mt-2"
            />

            <div className="flex gap-4 mt-2">
              <Link to="">
                <img src={booking} alt="booking" className="w-9 h-9 " />
              </Link>
              <Link to="/adminprofile">
                <img src={user} alt="User" className="w-9 h-9 rounded-full" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default AdminNavbar;
