import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="bg-[#323232] text-[#d9d9d9] pt-10 sm:pt-16 md:pt-20 px-4 sm:px-8 md:px-20" id="footer">
      {/* Container with consistent width */}
      <div className="max-w-8xl mx-auto">
        {/* Top Grid Row */}
        <div className="flex flex-col md:flex-row justify-evenly gap-10 md:gap-20 lg:gap-30">
          {/* Logo & Description */}
          <div className="flex-2 pl-0 md:pl-10 lg:pl-20 mb-8 md:mb-0">
            <img
              src={assets.logo}
              alt="logo"
              className="h-12 sm:h-16 md:h-20 w-auto mb-4 filter brightness-0 invert"
            />
            <p className="text-base text-gray-300 mb-4 max-w-xs sm:max-w-sm">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Tempore
              debitis perferendis quisquam!
            </p>
            <div className="flex items-center gap-4 mt-4">
              <img
                src={assets.facebook_icon}
                alt="Facebook"
                className="w-8 h-8 sm:w-10 sm:h-10 cursor-pointer hover:scale-110 transition"
              />
              <img
                src={assets.twitter_icon}
                alt="Twitter"
                className="w-8 h-8 sm:w-10 sm:h-10 cursor-pointer hover:scale-110 transition"
              />
              <img
                src={assets.linkedin_icon}
                alt="LinkedIn"
                className="w-8 h-8 sm:w-10 sm:h-10 cursor-pointer hover:scale-110 transition"
              />
            </div>
          </div>

          {/* Company Links */}
          <div className="flex-2 mb-8 md:mb-0">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">COMPANY</h2>
            <ul className="space-y-2 text-base cursor-pointer">
              <li className="hover:text-white">Home</li>
              <li className="hover:text-white">About us</li>
              <li className="hover:text-white">Delivery</li>
              <li className="hover:text-white">Privacy policy</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex-1">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">GET IN TOUCH</h2>
            <ul className="space-y-2 text-base">
              <li className="hover:text-white">+1-456-3433-567</li>
              <li className="hover:text-white">contact@phuket.com</li>
            </ul>
          </div>
        </div>

        {/* Divider & Copyright */}
        <hr className="border-gray-500 mt-8 md:mt-12 cursor-pointer" />
        <p className="text-center text-base text-gray-400 p-2 mt-1">
          © 2024 Phuket.com — All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
