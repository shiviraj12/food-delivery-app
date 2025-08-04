import React, { useState } from 'react';
import { assets } from '../assets/assets';

const LoginPopup = ({ setShowLogin }) => {
  const [currentState, setCurrentState] = useState("Login");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-brightness-30 bg-opacity-50 px-2 sm:px-0">
      <form className="bg-white w-full max-w-xs sm:max-w-md p-4 sm:p-8 md:p-10 rounded-xl shadow-lg relative space-y-5 ">
        {/* Header */}
        <div className="flex justify-between items-center mb-2">
          <h1 className="text-2xl font-semibold text-gray-800 mb-3">{currentState}</h1>
          <img
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt="close"
            className="w-4 h-4  cursor-pointer hover:scale-110 transition"
          />
        </div>

        {/* Input Fields */}
        <div className="flex flex-col gap-4">
          {currentState === "Sign Up" && (
            <input
              type="text"
              placeholder="Your name"
              required
              className="border rounded-md p-2 focus:outline-orange-500"
            />
          )}
          <input
            type="email"
            placeholder="Your email"
            required
            className="border rounded-md p-2 focus:outline-orange-500"
          />
          <input
            type="password"
            placeholder="Password"
            required
            className="border rounded-md p-2 focus:outline-orange-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-orange-600 text-white py-2 rounded-md font-medium hover:bg-orange-700 transition cursor-pointer"
        >
          {currentState === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {/* Checkbox Agreement */}
        <div className="flex items-start gap-2 text-sm text-gray-600">
          <input type="checkbox" required className="mt-1" />
          <p>
            By Continuing, I agree to the <span className="text-orange-600 underline">Terms of Use</span> &{" "}
            <span className="text-orange-600 underline">Privacy Policy</span>.
          </p>
        </div>

        {/* Toggle Login/Signup */}
        <p className="text-sm text-center text-gray-700">
          {currentState === "Login" ? (
            <>
              Create a new account?{" "}
              <span
                className="text-orange-600 cursor-pointer font-medium"
                onClick={() => setCurrentState("Sign Up")}
              >
                Click here
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className="text-orange-600 cursor-pointer font-medium "
                onClick={() => setCurrentState("Login")}
              >
                Login here
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default LoginPopup;
