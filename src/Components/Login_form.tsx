import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import google from "../assets/google.svg";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { login } from "../authSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import bcrypt from "bcryptjs"; // <-- Import bcryptjs

const Login_form = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );
  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === "admin") navigate("/adminhome");
      else navigate("/");
    }
  }, [isAuthenticated, user, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // Admin check
    if (email === "Admin" && password === "123") {
      dispatch(login({ email, role: "admin" }));
      toast.success("Admin login successful!", {
        position: "top-right",
        autoClose: 3000,
      });
      navigate("/adminhome");
      return;
    }

    // Normal user check with bcrypt
    const foundUser = users.find((u) => u.email === email);

    if (foundUser) {
      const isPasswordValid = await bcrypt.compare(
        password,
        foundUser.password
      ); // Compare hashed password
      if (isPasswordValid) {
        dispatch(login({ email: foundUser.email, role: "user" }));
        toast.success("Login successful!", {
          position: "top-right",
          autoClose: 3000,
        });
        navigate("/");
        return;
      }
    }

    setError("Invalid email or password");
    toast.error("Invalid email or password", {
      position: "top-right",
      autoClose: 3000,
    });
  };

  return (
    <div className="flex justify-center items-center mt-[60px] mb-[60px]">
      <ToastContainer />
      <div className="bg-gray-100 p-8 rounded-2xl shadow-md w-[380px]">
        <h2 className="text-2xl font-bold text-center mb-4">Login</h2>
        <p className="text-center text-sm mb-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Signup
          </Link>
        </p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          {error && <p className="text-red-600 text-sm">{error}</p>}

          <input
            type="text"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-2 border-b border-gray-400 bg-transparent focus:outline-none text-[14px]"
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-4 py-2 border-b border-gray-400 bg-transparent focus:outline-none text-[14px]"
          />

          <Link
            to="/forgot_password"
            className="text-[12px] text-red-600 hover:underline ml-4 text-right"
          >
            Forget Password?
          </Link>

          <button
            type="submit"
            className="bg-red-600 text-white py-2 rounded-full hover:bg-red-700 transition cursor-pointer"
          >
            Login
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
  );
};

export default Login_form;
