import React from "react";
import AdminLayout from "../AdminLayout/AdminLayout";
import { Link } from "react-router-dom";

const Adminuser = () => {
  return (
    <div>
      <AdminLayout>
        <div className="flex justify-center mt-25 mb-35">
          <Link to="/adminuserdata">
            <button className="bg-red-500 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-red-600 hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-50">
              Check User Data
            </button>
          </Link>
        </div>
      </AdminLayout>
    </div>
  );
};

export default Adminuser;
