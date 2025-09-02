import React from "react";

const Adminproductcard = ({ img, name, price }) => {
  return (
    <div className="border border-gray-300 shadow-md w-[300px]">
      <div className="w-[300px] h-[300px] mb-[20px]">
        <img
          src={img}
          alt={name}
          adminaddproduct
          className="w-full h-full object-cover object-center cursor-pointer"
        />
      </div>

      <div className="border-t-4 border-red-500 -mt-1 text-center py-2">
        <h3 className="text-[24px] text-black font-semibold">{name}</h3>
        <p className="text-[18px] font-medium text-black">{price}</p>
      </div>
    </div>
  );
};

export default Adminproductcard;
