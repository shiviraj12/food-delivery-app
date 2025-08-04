import React from "react";
import { assets } from "../assets/assets";

const Header = () => {
  return (
    <div>
      <div className="relative mt-5">
        {/* Image */}
        <img
          src={assets.header_img}
          alt=""
          className="w-full h-[220px] sm:h-[320px] md:h-[400px] lg:h-[500px] xl:h-[600px] object-cover rounded-2xl"
        />

        <div className="absolute inset-0 bg-black/20 rounded-2xl"></div>

        {/* Text on top of image */}
        <div className="absolute inset-0 flex flex-col justify-center items-start px-4 sm:px-10 md:px-20 lg:px-32 xl:px-40 2xl:px-60 py-4">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-left drop-shadow-md mb-6 sm:mb-10">
            <span className="block mb-2 sm:mb-4">It's time to order</span>
            <span className="block">your favourite food</span>
          </h1>

          <p className="text-white max-w-xs sm:max-w-md md:max-w-xl text-sm sm:text-base md:text-lg drop-shadow-md mb-6 sm:mb-10">
            My favorite food is pizza. I love it because it is delicious and has
            many different toppings. I like pizza with cheese, tomatoes, and
            pepperoni.
          </p>
          <button className="bg-white text-gray-700 px-4 sm:px-6 py-2 rounded-full cursor-pointer text-sm sm:text-base">
            View Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
