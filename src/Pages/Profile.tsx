import React from "react";
import Layout from "../Layout/Layout";
import user from "../assets/User.svg";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../authSlice";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <Layout>
      <div className="min-h-screen bg-white px-4 sm:px-6 md:px-12 lg:px-20">
        {/* Cover & Profile */}
        <div className="relative mt-9">
          <div className="h-48 bg-red-700 rounded-2xl overflow-hidden"></div>
          <button className="absolute top-4 right-4 bg-white text-black text-sm font-medium py-2 px-4 rounded-full shadow">
            Upload Cover
          </button>

          <div className="absolute left-4 sm:left-8 -bottom-20 flex flex-col sm:flex-row sm:items-center gap-6 w-full">
            <div className="flex flex-col items-center sm:items-start">
              <img
                src={user}
                alt="profile"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl border-4 border-white object-cover shadow"
              />

              <div className="flex gap-4 mt-2 text-sm text-red-600 font-medium">
                <button className="hover:underline">Change</button>
                <button className="hover:underline">Delete</button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start w-full mt-4 sm:mt-0">
              <h2 className="text-lg sm:text-xl font-bold text-red-600 mb-2 sm:mb-0">
                Hello, Nivesh
              </h2>

              <div className="flex gap-4 text-sm">
                <button className="hover:text-red-600">PROFILE</button>
                <button className="hover:text-red-600">SECURITY</button>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="mt-32 sm:mt-28 px-2 sm:px-8">
          <div className="space-y-6">
            {[
              { label: "First Name", value: "Nivesh" },
              { label: "Last Name", value: "Shrestha" },
              { label: "Phone Number", value: "9861219290" },
              { label: "Date of Birth", value: "2057-11-14" },
              { label: "Gender", value: "Male" },
              { label: "Location", value: "Pulchowk, Lalitpur, Nepal" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-2"
              >
                <span className="font-semibold text-gray-700 w-full sm:w-1/3">
                  {item.label}
                </span>
                <span className="w-full sm:w-1/3">{item.value}</span>
                <button className="text-red-600 hover:underline mt-1 sm:mt-0">
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Logout Button */}
        <div className="flex justify-center items-center mt-10 mb-9">
          <button
            onClick={handleLogout}
            className="bg-red-500 px-5 py-2.5 rounded-[30px] cursor-pointer text-white w-full sm:w-auto"
          >
            Log out
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
