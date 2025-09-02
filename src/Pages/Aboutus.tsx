import React from "react";
import Layout from "../Layout/Layout";
import { Star, UserCheck, Diamond, Heart } from "lucide-react";
import gmwposter from "../assets/gmwposter.svg";

const Aboutus = () => {
  return (
    <Layout>
      <section className="max-w-7xl mx-auto  mt-[60px] mb-[60px]">
        <h2 className="text-[48px] font-bold text-center  tracking-wide font-sec text-primary  mb-[40px] ">
          About us
        </h2>
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Image */}
          <div className="lg:w-1/2">
            <img
              src={gmwposter}
              alt="General Mechanical Works"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>

          {/* Right Text + Icons */}
          <div className="lg:w-1/2 flex flex-col justify-center gap-8">
            <p className="text-gray-700 mb-6">
              Established in 1951, General Mechanical Works has been a trusted
              name in motorcycle repair and maintenance for over seven decades.
              Our rich history and expertise set us apart, ensuring that every
              bike we service receives top-quality care.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* 1 */}
              <div className="flex items-start gap-4">
                <Star className="w-6 h-6 text-red-600" />
                <div>
                  <h3 className="font-semibold">70+ Years of Expertise</h3>
                  <p className="text-gray-600 text-sm">
                    Mastering motorcycle repair from vintage classics to modern
                    superbikes.
                  </p>
                </div>
              </div>

              {/* 2 */}
              <div className="flex items-start gap-4">
                <UserCheck className="w-6 h-6 text-red-600" />
                <div>
                  <h3 className="font-semibold">Expert Technicians</h3>
                  <p className="text-gray-600 text-sm">
                    Skilled mechanics delivering top-notch solutions for all
                    makes and models.
                  </p>
                </div>
              </div>

              {/* 3 */}
              <div className="flex items-start gap-4">
                <Diamond className="w-6 h-6 text-red-600" />
                <div>
                  <h3 className="font-semibold">Premium Service</h3>
                  <p className="text-gray-600 text-sm">
                    Using genuine parts for peak performance and safety.
                  </p>
                </div>
              </div>

              {/* 4 */}
              <div className="flex items-start gap-4">
                <Heart className="w-6 h-6 text-red-600" />
                <div>
                  <h3 className="font-semibold">Complete Care</h3>
                  <p className="text-gray-600 text-sm">
                    From maintenance to custom mods, we handle all your bike’s
                    needs.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-gray-700 mt-6">
              At General Mechanical Works, we don’t just fix motorcycles; we
              keep your passion for riding alive. Ride with confidence, ride
              with us!
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Aboutus;
