import React from "react";
import gmw from "../assets/gmw@3x.svg";

const Footer = () => {
  return (
    <footer className="bg-[#1e1e1f] text-white font-sans ">
      <div className="px-[80px]">
        <div className="flex flex-wrap justify-between pt-10 pb-40">
          {/* Logo Section  */}
          <div className="flex-shrink-0 basis-[250px] max-w-[300px]">
            <img src={gmw} className="w-[120px] mb-2.5" />
            <p className="text-sm my-2.5">
              Every service is rigorously screened and constantly rated to
              ensure you get the best service.
            </p>
            <h4 className="my-5 text-base font-bold">Follow our Socials</h4>
          </div>

          {/* Quick Links */}
          <div className="flex-shrink-0 basis-[200px] my-5">
            <h4 className="text-base mb-4 font-bold">Quicks links</h4>
            <ul className="list-none p-0">
              <li className="mb-2.5 text-sm cursor-pointer">Home</li>
              <li className="mb-2.5 text-sm cursor-pointer">About us</li>
              <li className="mb-2.5 text-sm cursor-pointer">Services</li>

              <li className="mb-2.5 text-sm cursor-pointer">Products</li>
              <li className="mb-2.5 text-sm cursor-pointer">Contact Us</li>
            </ul>
          </div>

          {/* Popular Services */}
          <div className="flex-shrink-0 basis-[200px] my-5">
            <h4 className="text-base mb-4 font-bold">Popular Services</h4>
            <ul className="list-none p-0 text-sm">
              <li className="mb-2.5 cursor-pointer">Service Work</li>
              <li className="mb-2.5 cursor-pointer">Engine Repair</li>
              <li className="mb-2.5 cursor-pointer">Tyre Repair</li>
              <li className="mb-2.5 cursor-pointer">Bike Wash</li>
              <li className="mb-2.5 cursor-pointer">Dent Painting</li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="flex-shrink-0 basis-[220px] my-5">
            <h4 className="text-base mb-4 font-bold">Contact Us</h4>
            <p className="my-2.5 text-sm">+977 9876543212, 01 - 1234567</p>
            <p className="my-2.5 text-sm">generalmechanicalworks46@gmail.com</p>
            <p className="my-2.5 text-sm">Pulchowk, Lalitpur</p>
          </div>
        </div>
      </div>

      <div className="bg-[#be1e2d] text-white p-4 text-center text-[16px]">
        <p>
          &copy; 2025 General Mechanical Works | All rights reserved | Designed
          by{" "}
          <a href="#" className="underline">
            GMW
          </a>{" "}
          |{" "}
          <a href="#" className="underline">
            Privacy Policy
          </a>{" "}
          |{" "}
          <a href="#" className="underline">
            Terms of Service
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
