import React from "react";
import user from "../assets/User.svg";

const AdminProfilehero = () => {
  return (
    <div>
      <div className="relative mt-9 ">
        <div className="h-48 bg-red-700 rounded-2xl overflow-hidden"></div>
        <button className="absolute top-4 right-4 bg-white text-black text-sm font-medium py-2 px-4 rounded-full shadow">
          Upload Cover
        </button>

        <div className="absolute left-8 -bottom-20 flex items-center gap-6 w-[calc(100%-64px)]">
          <div className="flex flex-col items-center">
            <img
              src={user}
              alt="profile"
              className="w-28 h-28 rounded-xl border-4 border-white object-cover shadow"
            />

            <div className="flex gap-4 mt-2 text-sm text-red-600 font-medium">
              <button className="hover:underline">Change</button>
              <button className="hover:underline">Delete</button>
            </div>
          </div>

          <div className=" items-center mt-5">
            <h2 className="text-xl font-bold text-red-600">Hello Admin</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfilehero;
