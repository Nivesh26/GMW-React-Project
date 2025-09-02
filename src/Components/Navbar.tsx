import React, { useState } from "react";
import logo from "../assets/logo.svg";
import { Link, useNavigate } from "react-router-dom";
import booking from "../assets/Booking.svg";
import users from "../assets/User.svg";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { logout } from "../authSlice";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-md px-6 md:px-20">
      <div className="flex justify-between items-center h-[80px]">
        {/* Logo */}
        <div className="w-[100px] h-auto">
          <Link to="/">
            <img src={logo} alt="Logo" />
          </Link>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-black">
          <Link to="/" className="hover:text-red-600">
            Home
          </Link>
          <Link to="/aboutus" className="hover:text-red-600">
            About Us
          </Link>
          <Link to="/service" className="hover:text-red-600">
            Services
          </Link>
          <Link to="/product" className="hover:text-red-600">
            Products
          </Link>
          <Link to="/contact" className="hover:text-red-600">
            Contact Us
          </Link>
        </nav>

        {/* Desktop Search + Login (without logout) */}
        <div className="hidden md:flex items-center gap-2">
          <input
            type="text"
            placeholder="search..."
            className="w-[250px] px-4 py-2 border-none rounded-full bg-[#e0e0e0] text-[16px] text-[#555] outline-none"
          />
          {!isAuthenticated ? (
            <Link
              to="/login"
              className="bg-red-600 text-white hover:bg-red-700 px-5 py-2.5 rounded-[30px]"
            >
              Login
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="" className="w-9 h-9 rounded-full">
                <img src={booking} alt="booking" />
              </Link>
              <Link to="/profile" className="w-9 h-9 rounded-full">
                <img src={users} alt="User" />
              </Link>
            </div>
          )}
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
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-red-600"
            >
              Home
            </Link>
            <Link
              to="/aboutus"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-red-600"
            >
              About Us
            </Link>
            <Link
              to="/service"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-red-600"
            >
              Services
            </Link>
            <Link
              to="/product"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-red-600"
            >
              Products
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-red-600"
            >
              Contact Us
            </Link>

            <input
              type="text"
              placeholder="search..."
              className="w-full px-4 py-2 border-none rounded-full bg-[#e0e0e0] text-[16px] text-[#555] outline-none mt-2"
            />

            {/* Logout only for mobile */}
            {isAuthenticated ? (
              <div className="flex flex-col gap-2 mt-2">
                <div className="flex items-center gap-4">
                  <Link to="/booking">
                    <img
                      src={booking}
                      alt="booking"
                      className="w-9 h-9 rounded-full"
                    />
                  </Link>
                  <Link to="/profile">
                    <img
                      src={users}
                      alt="User"
                      className="w-9 h-9 rounded-full"
                    />
                  </Link>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-[30px] hover:bg-red-700"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-red-600 text-white hover:bg-red-700 px-4 py-2 rounded-[30px] text-center block"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
