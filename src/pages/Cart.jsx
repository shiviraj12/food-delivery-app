import React, { useContext } from "react";
import { StoreContext } from "../Context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount } = useContext(StoreContext);

  const navigate =  useNavigate();

  // const subtotal = food_list.reduce((acc, item) => {
  //   if (cartItems[item._id] > 0) {
  //     return acc + item.price * cartItems[item._id];
  //   }
  //   return acc;
  // }, 0);

  // const total = subtotal + DELIVERY_FEE;

  return (
    <div className="px-2 sm:px-4 md:px-10 lg:px-20 py-6 sm:py-10 w-full max-w-screen-2xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-semibold mb-6 sm:mb-8">Cart</h1>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm md:text-base">
          <thead>
            <tr className="border-b border-gray-300 text-gray-700">
              <th className="py-2">Items</th>
              <th className="py-2">Title</th>
              <th className="py-2">Price</th>
              <th className="py-2">Quantity</th>
              <th className="py-2">Total</th>
              <th className="py-2">Remove</th>
            </tr>
          </thead>

          <tbody>
            {food_list.map((item) => {
              if (cartItems[item._id] > 0) {
                return (
                  <tr key={item._id} className="border-b border-gray-300 hover:bg-gray-50">
                    <td className="py-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded"
                      />
                    </td>
                    <td className="py-2">{item.name}</td>
                    <td className="py-2">${item.price}</td>
                    <td className="py-2">{cartItems[item._id]}</td>
                    <td className="py-2">
                      ${item.price * cartItems[item._id]}
                    </td>
                    <td
                      className="py-2 text-orange-500 text-xl cursor-pointer font-bold"
                      onClick={() => removeFromCart(item._id)}
                    >
                      x
                    </td>
                  </tr>
                );
              }
              return null;
            })}
          </tbody>
        </table>
      </div>

      {/* Cart Totals and Promo Code Section */}
      <div className="mt-8 sm:mt-12 flex flex-col lg:flex-row justify-between gap-8 sm:gap-10">
        {/* Cart Totals */}
        <div className="w-full lg:w-1/3">
          <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">Cart Totals</h2>
          <div className="rounded-lg space-y-3 sm:space-y-4">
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
          </div>
          <button onClick={()=>navigate("/order")} className="mt-5 sm:mt-6 bg-orange-500 text-white px-4 sm:px-5 py-2 sm:py-3 rounded-md hover:bg-orange-600 cursor-pointer transition-all w-full sm:w-auto">
            PROCEED TO CHECKOUT
          </button>
        </div>

        {/* Promo Code Section */}
        <div className="w-full lg:w-1/3 mx-0 lg:mx-18 mt-6 lg:mt-0">
          <p className="mb-2 text-gray-700 text-sm sm:text-base">
            If you have a promo code, Enter it here
          </p>
          <div className="flex">
            <input
              type="text"
              placeholder="promo code"
              className="flex-1 bg-[#ececec] px-3 sm:px-4 py-2 rounded-l-md outline-none"
            />
            <button className="bg-black cursor-pointer text-white px-4 sm:px-5 py-2 rounded-r-md hover:bg-gray-800 transition-all">
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
