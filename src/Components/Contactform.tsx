import React from "react";

const Contactform = () => {
  return (
    <div>
      <section className="bg-[#f9f9f9] py-10 px-5 flex justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-[1000px] w-full flex justify-between gap-10 flex-wrap md:flex-nowrap">
          <div className="flex-1 min-w-[300px]">
            <h3 className="mb-5 text-lg font-semibold">Contact Us</h3>
            <p className="my-2 text-sm leading-relaxed">
              <span className="mr-2">📞</span> +977 9876543212, 01 - 1234567
            </p>
            <p className="my-2 text-sm leading-relaxed">
              <span className="mr-2">✉️</span>
              generalmechanicalworks46@gmail.com
            </p>
            <p className="my-2 text-sm leading-relaxed">
              <span className="mr-2">📍</span> Pulchowk, Lalitpur
            </p>
          </div>

          <div className="flex-1 min-w-[300px]">
            <h3 className="mb-5 text-lg font-semibold">Get in Touch</h3>
            <form className="flex flex-col gap-4">
              <div className="flex gap-3 flex-wrap">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="flex-1 p-2 text-sm border border-gray-300 rounded-md"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  required
                  className="flex-1 p-2 text-sm border border-gray-300 rounded-md"
                />
              </div>
              <input
                type="email"
                placeholder="Email"
                required
                className="p-2 text-sm border border-gray-300 rounded-md"
              />
              <textarea
                placeholder="Send Message"
                required
                rows={4}
                className="p-2 text-sm border border-gray-300 rounded-md resize-none"
              ></textarea>
              <button
                type="submit"
                className="bg-[#b30000] hover:bg-[#900000] text-white py-3 px-6 rounded-full font-bold transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contactform;
