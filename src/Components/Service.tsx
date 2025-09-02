import React from "react";
import { Link } from "react-router-dom";

const Service = () => {
  const services = [
    {
      id: 1,
      icon: "🛠️",
      title: "Service Work",
      desc: "Motorbike care, Servicing",
    },
    { id: 2, icon: "🛞", title: "Tyre Repair", desc: "Tyre Fitting Service" },
    {
      id: 3,
      icon: "🧼",
      title: "Bike Wash",
      desc: "Premium Bike Washing,Deep Cleaning",
    },
    { id: 4, icon: "⚙️", title: "Engine Repair", desc: "Repairing Engine" },
    { id: 5, icon: "🎨", title: "Dent Painting", desc: "Repair Dent, Paint" },
    {
      id: 6,
      icon: "🏍️",
      title: "Modify Bike",
      desc: "Modifying Bikes, Tune Engine",
    },
  ];

  return (
    <section>
      {/* Section Title */}
      <h1 className=" text-primary font-sec font-bold text-center text-[48px] tracking-wider mb-[40px] mt-[60px]">
        SERVICE
      </h1>

      <section className="px-5 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-[1000px] mx-auto">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-[#f8ecec] p-6 rounded-[15px] text-center transition-all duration-300 relative cursor-pointer text-black hover:bg-[#b80f1c] hover:text-white"
            >
              <div className="text-[40px] bg-black text-white w-[60px] h-[60px] flex items-center justify-center mx-auto mb-3 rounded-full">
                {service.icon}
              </div>

              <h3 className="mt-2 mb-1 text-[18px]">{service.title}</h3>

              <p className="text-[14px] whitespace-pre-line">{service.desc}</p>

              <span className="inline-block mt-4 text-[20px]">→</span>
            </div>
          ))}
        </div>

        <Link to="/service">
          <div className="mt-8 text-center mb-[60px]">
            <button className="bg-[#b80f1c] text-white px-6 py-2 rounded-[25px] text-[14px] transition duration-300 hover:bg-[#f38484] hover:text-red-600">
              View All
            </button>
          </div>
        </Link>
      </section>
    </section>
  );
};

export default Service;
