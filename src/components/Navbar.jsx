import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { StoreContext } from "../Context/StoreContext";

const Navbar = ({setShowLogin}) => {
  const [menu, setMenu] = useState("home");
  const {getTotalCartAmount} = useContext(StoreContext)

  return (
    <div className="bg-white shadow-md sticky top-0 z-50">
      <div className="w-full mx-auto flex flex-col md:flex-row justify-between items-center px-4 sm:px-8 md:px-20 py-3 md:py-4 gap-2 md:gap-0">
        {/* Logo */}
        <Link to="/">
          <img src={assets.logo} alt="logo" className="h-8 sm:h-10 w-auto" />
        </Link>

        {/* Center Nav Menu */}
        <ul className="flex flex-wrap justify-center items-center text-gray-700 text-base sm:text-lg gap-4 sm:gap-8 my-2 md:my-0">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setMenu("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`$ {
              menu === "home"
                ? "border-b-2 border-orange-600 text-orange-600"
                : ""
            } cursor-pointer hover:text-orange-600`}
          >
            Home
          </a>

          <a
            href="#explore-menu"
            onClick={() => setMenu("menu")}
            className={`$ {
              menu === "menu"
                ? "border-b-2 border-orange-600 text-orange-600"
                : ""
            } cursor-pointer hover:text-orange-600`}
          >
            Menu
          </a>

          <a
            href="#app-download"
            onClick={() => setMenu("mobile-app")}
            className={`$ {
              menu === "mobile-app"
                ? "border-b-2 border-orange-600 text-orange-600"
                : ""
            } cursor-pointer hover:text-orange-600`}
          >
            Mobile App
          </a>

          <a
            href="#footer"
            onClick={() => setMenu("contact-us")}
            className={`$ {
              menu === "contact-us"
                ? "border-b-2 border-orange-600 text-orange-600"
                : ""
            } cursor-pointer hover:text-orange-600`}
          >
            Contact Us
          </a>
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-4 sm:gap-6 cursor-pointer">
          <img src={assets.search_icon} alt="search" className="h-5 w-5 sm:h-6 sm:w-6" />
          <div className="relative">
            <Link to="/cart"><img src={assets.basket_icon} alt="basket" className="h-6 w-6 sm:h-7 sm:w-7" /></Link>
            <div className={getTotalCartAmount()===0 ? "" : "absolute top-0 right-0 h-2 w-2 bg-orange-600 rounded-full"}></div>
          </div>
          <button onClick={()=>setShowLogin(true)} className="border border-orange-600 px-3 sm:px-4 py-1 rounded-full hover:bg-gray-100 cursor-pointer text-sm sm:text-base">
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
