import React from "react";
import { Link } from "react-router-dom";

const Forgetpassword_form = () => {
  return (
    <div>
      <div className="flex justify-center items-center mt-[60px] mb-[60px]">
        <div className="bg-gray-100 p-8 rounded-2xl shadow-md w-[380px]">
          <h2 className="text-2xl font-bold text-center mb-4">Can’t Login ?</h2>
          <p className="text-center text-sm mb-6">
            We’ll send a recovery link to
          </p>

          <form className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email"
              required
              className="px-4 py-2 border-b border-gray-400 bg-transparent focus:outline-none text-[14px] mb-[20px]"
            />

            <button
              type="submit"
              className="bg-red-600 text-white py-2 rounded-full hover:bg-red-700 transition cursor-pointer"
            >
              Send Recovery Link
            </button>
          </form>

          <div className="text-center mt-3.5">
            <Link
              to="/login"
              className="text-[14px]  hover:underline text-red-600 "
            >
              Return to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forgetpassword_form;
