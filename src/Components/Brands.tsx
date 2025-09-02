import React from "react";
import trx from "../assets/trx.svg";
import yamaha from "../assets/yamaha.svg";
import tata from "../assets/tata.svg";
import honda from "../assets/honda.svg";

const Brands = () => {
  return (
    <div>
      <div className="text-center py-12 px-5 overflow-hidden font-sec text-primary font-bold tracking-[4px] text-3xl mb-[60px] mt-[60px] ">
        Brand We Serve
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        {[trx, honda, tata, yamaha].map((logo, index) => (
          <div
            key={index}
            className="flex items-center justify-center p-6 bg-gray-100 rounded-lg border-2 border-transparent w-[160px] h-[120px] box-border mx-auto transition-colors duration-300 hover:border-red-500"
          >
            <img
              src={logo}
              alt="brand logo"
              className="max-w-full max-h-full object-contain block"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brands;
