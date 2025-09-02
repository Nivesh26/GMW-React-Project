import React, { useState } from "react";
import { Link } from "react-router-dom";
import google from "../assets/google.svg";
import { useDispatch } from "react-redux";
import { addUser } from "../userSlice";
import { AppDispatch } from "../store";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import bcrypt from "bcryptjs"; // <-- Import bcryptjs

const Signup_Form = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const onlyNums = value.replace(/[^0-9]/g, "");
      setFormData({ ...formData, [name]: onlyNums });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(formData.password, 10);

    const { confirmPassword, password, ...userData } = formData;

    const userToSave = {
      ...userData,
      password: hashedPassword,
    };

    dispatch(addUser(userToSave));

    toast.success("Account created successfully!", {
      position: "top-right",
      autoClose: 3000,
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div>
      <ToastContainer /> {/* Add ToastContainer */}
      <div className="flex justify-center items-center mt-[60px] mb-[60px]">
        <div className="bg-gray-100 p-8 rounded-2xl shadow-md w-[380px]">
          <h2 className="text-2xl font-bold text-center mb-4">
            Create an Account
          </h2>
          <p className="text-center text-sm mb-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline">
              login
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="px-4 py-2 border-b border-gray-400 bg-transparent focus:outline-none text-[14px]"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="px-4 py-2 border-b border-gray-400 bg-transparent focus:outline-none text-[14px]"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
              maxLength={10}
              inputMode="numeric"
              className="px-4 py-2 border-b border-gray-400 bg-transparent focus:outline-none text-[14px]"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="px-4 py-2 border-b border-gray-400 bg-transparent focus:outline-none text-[14px] "
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="px-4 py-2 border-b border-gray-400 bg-transparent focus:outline-none text-[14px] "
            />
            <button
              type="submit"
              className="bg-red-600 text-white py-2 rounded-full hover:bg-red-700 transition cursor-pointer"
            >
              Register
            </button>
          </form>

          <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-400" />
            <span className="mx-2 text-gray-500">OR</span>
            <hr className="flex-grow border-gray-400" />
          </div>

          <button className="flex items-center justify-center w-full border border-gray-300 rounded-full py-2 hover:bg-gray-100 transition cursor-pointer">
            <img src={google} alt="Google Logo" className="w-5 h-5 mr-5" />
            Continue with Google
          </button>

          <p className="text-xs text-gray-500 text-center mt-6">
            By joining, you agree to the{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Terms
            </a>{" "}
            and{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup_Form;
