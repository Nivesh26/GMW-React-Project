import React from "react";
import { Link } from "react-router-dom";

const Productcard = ({ id, img, name, price }) => {
  return (
    <div className="border border-gray-300 shadow-md w-[300px]">
      <div className="w-[300px] h-[300px] mb-[20px]">
        <img
          src={img || "/images/placeholder.svg"} // fallback if image missing
          alt={name}
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="border-t-4 border-red-500 -mt-1 text-center py-2">
        <Link to={`/productdetail/${id}`}>
          <h3 className="text-[24px] text-black font-semibold cursor-pointer">
            {name}
          </h3>
          <p className="text-[18px] font-medium text-black cursor-pointer">
            Rs. {price}.00
          </p>
        </Link>
      </div>
    </div>
  );
};

export default Productcard;
