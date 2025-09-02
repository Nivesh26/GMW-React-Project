import React from "react";
import offer1 from "../assets/offer1.svg";
import offer2 from "../assets/offer2.svg";
import offer3 from "../assets/offer3.svg";

const Latestoffer = () => {
  const offers = [
    { id: 1, img: offer1 },
    { id: 2, img: offer2 },
    { id: 3, img: offer3 },
  ];

  return (
    <div className="px-5">
      {/* Heading */}
      <div className="text-center py-12 font-sec text-primary font-bold tracking-[4px] text-2xl sm:text-3xl md:text-4xl mb-12 mt-12">
        LATEST OFFERS
      </div>

      {/* Responsive grid for offers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center">
        {offers.map((offer) => (
          <img
            key={offer.id}
            src={offer.img}
            alt={`Offer ${offer.id}`}
            className="w-full max-w-[300px] rounded-2xl shadow-md hover:scale-105 transition-transform duration-300"
          />
        ))}
      </div>
    </div>
  );
};

export default Latestoffer;
