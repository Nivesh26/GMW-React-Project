import React from "react";
import AdminLayout from "../AdminLayout/AdminLayout";
import { useDispatch } from "react-redux";
import { logout } from "../authSlice";
import { useNavigate } from "react-router-dom";
import AdminProfilehero from "../AdminComponents/AdminProfilehero";

const Adminprofile: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-white px-4 sm:px-6 md:px-[80px] py-8 md:py-12">
        <AdminProfilehero />

        <div className="flex justify-center mt-20 md:mt-24">
          <button
            onClick={handleLogout}
            className="bg-red-500 px-5 py-2.5 rounded-[30px] cursor-pointer text-white hover:bg-red-600 transition-colors duration-300"
          >
            Log out
          </button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Adminprofile;
