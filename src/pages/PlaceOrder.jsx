import React, { useContext } from "react";
import { StoreContext } from "../Context/StoreContext";

const PlaceOrder = () => {
  const { getTotalCartAmount } = useContext(StoreContext);

  return (
    <div className="min-h-screen px-2 sm:px-6 md:px-12 lg:px-32 py-6 sm:py-10 bg-white font-sans w-full max-w-screen-2xl mx-auto">
      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto justify-between gap-8 sm:gap-12 mt-10 sm:mt-20">
        {/* Left - Delivery Info */}
        <form className="w-full lg:w-2/4">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4 sm:mb-6">Delivery Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
            <input
              type="text"
              placeholder="First name"
              className="border border-gray-300 p-2 sm:p-3 rounded w-full"
            />
            <input
              type="text"
              placeholder="Last name"
              className="border border-gray-300 p-2 sm:p-3 rounded w-full"
            />
          </div>
          <input
            type="email"
            placeholder="Email address"
            className="border border-gray-300 p-2 sm:p-3 rounded w-full mb-3 sm:mb-4"
          />
          <input
            type="text"
            placeholder="Street"
            className="border border-gray-300 p-2 sm:p-3 rounded w-full mb-3 sm:mb-4"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
            <input
              type="text"
              placeholder="City"
              className="border border-gray-300 p-2 sm:p-3 rounded w-full"
            />
            <input
              type="text"
              placeholder="State"
              className="border border-gray-300 p-2 sm:p-3 rounded w-full"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
            <input
              type="text"
              placeholder="Zip code"
              className="border border-gray-300 p-2 sm:p-3 rounded w-full"
            />
            <input
              type="text"
              placeholder="Country"
              className="border border-gray-300 p-2 sm:p-3 rounded w-full"
            />
          </div>
          <input
            type="text"
            placeholder="Phone"
            className="border border-gray-300 p-2 sm:p-3 rounded w-full"
          />
        </form>

        {/* Right - Cart Totals */}
        <div className="w-full lg:w-1/3 mt-8 lg:mt-0">
          <h2 className="text-xl sm:text-3xl font-semibold mb-4 sm:mb-6">Cart Totals</h2>
          <div className="space-y-3 sm:space-y-4 text-base">
            <div className="flex justify-between">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr className="border-gray-300"/>
            <div className="flex justify-between">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount()===0?0:2}</p>
            </div>
            <hr className="border-gray-300"/>   
            <div className="flex justify-between font-semibold text-base sm:text-lg">
              <p>Total</p>
              <p>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</p>
            </div>
            <button className="w-full sm:w-[60%] mt-5 sm:mt-6 bg-orange-500 text-white py-2 sm:py-3 rounded cursor-pointer hover:bg-orange-600 transition">
              PROCEED TO PAYMENT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
