import React from "react";
import { Link } from "react-router-dom";
import { MdStorefront, MdAttachMoney, MdShoppingBag } from "react-icons/md";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { CiHeadphones } from "react-icons/ci";
import { TbDeviceGamepad } from "react-icons/tb";
import { TbTruckDelivery } from "react-icons/tb";

const stats = [
  {
    id: 1,
    icon: <MdStorefront className="w-[40px] h-[40px] transition-colors" />,
    value: "10.5k",
    description: "Sellers active our site",
  },
  {
    id: 2,
    icon: <MdAttachMoney className="w-[40px] h-[40px] transition-colors" />,
    value: "33k",
    description: "Monthly Product Sale",
  },
  {
    id: 3,
    icon: <MdShoppingBag className="w-[40px] h-[40px] transition-colors" />,
    value: "45.5k",
    description: "Customer active in our site",
  },
  {
    id: 4,
    icon: <MdShoppingBag className="w-[40px] h-[40px] transition-colors" />,
    value: "45.5k",
    description: "Customer active in our site",
  },
];

const teamMembers = [
  {
    id: 1,
    name: "Tom Cruise",
    position: "Founder & CEO",
    src: "/assets/images/Member.png",
    social: {
      facebook: <FaFacebookF className="w-[27px] h-[24px] text-black" />,
      twitter: <FaTwitter className="w-[27px] h-[24px] text-black" />,
      linkedin: <FaLinkedinIn className="w-[27px] h-[24px] text-black" />,
    },
  },
  {
    id: 2,
    name: "Emma Wastson",
    position: "Managing Director",
    src: "/assets/images/Member.png",
    social: {
      facebook: <FaFacebookF className="w-[27px] h-[24px] " />,
      twitter: <FaTwitter className="w-[27px] h-[24px] " />,
      linkedin: <FaLinkedinIn className="w-[27px] h-[24px] " />,
    },
  },
  {
    id: 3,
    name: "Will Smith",
    position: "Product Designer",
    src: "/assets/images/Member.png",
    social: {
      facebook: <FaFacebookF className="w-[27px] h-[24px] " />,
      twitter: <FaTwitter className="w-[27px] h-[24px] " />,
      linkedin: <FaLinkedinIn className="w-[27px] h-[24px] " />,
    },
  },
];

function About() {
  return (
    <div className="text-left pt-[60px]">
      
      <div className="pt-[60px]">
        <Link to="/" className="text-[14px] font-normal">
          Home
        </Link>
        {" / "}
        <Link to="/about" className="text-[14px] font-bold">
          About us
        </Link>
      </div>

      {/* Our Story Section */}
      <div className="flex flex-row justify-between items-center">
        <div className="w-[525px] flex flex-col gap-[40px]">
          <h2 className="text-[54px] font-semibold">Our Story</h2>

          <div className="flex flex-col gap-[24px]">
            <p className="text-[16px] font-normal text-left">
              Launched in 2015, Exclusive is South Asia's premier online
              shopping marketplace with an active presence in Bangladesh.
              Supported by a wide range of tailored marketing, data, and service
              solutions, Exclusive has 10,500 sellers and 300 brands and serves
              3 million customers across the region.
            </p>
            <p className="text-[16px] font-normal text-left">
              Exclusive has more than 1 million products to offer, growing very
              fast. Exclusive offers a diverse assortment in categories ranging
              from consumer goods and more.
            </p>
          </div>
        </div>

        <img
          src="/assets/images/Image3.png"
          alt="Women shopping"
          className="w-[705px] h-[609px] ml-20"
        />
      </div>

      {/* Stats Section */}
      <div className="flex pt-[100px]">
        <div className="flex justify-between w-[1170px] h-[230px] gap-[30px]">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className={`
                group
                flex flex-col items-center justify-center
                border border-gray-300
                w-[270px] h-[230px]
                bg-white text-black
                hover:bg-red-500 hover:text-white
                transition-all duration-300 ease-in-out
                cursor-pointer
              `}
            >
              {/* Inner Content */}
              <div className="w-[169px] h-[170px] flex flex-col items-center justify-center gap-[20px]">
                {/* Outer Circle */}
                <div className="relative flex items-center justify-center w-[80px] h-[80px] rounded-full bg-[#D1D1D1] transition-colors duration-300">
                  {/* Inner Icon Circle */}
                  <div
                    className="
                      flex items-center justify-center 
                      w-[48px] h-[48px] rounded-full bg-black 
                      group-hover:bg-white transition-colors duration-300
                    "
                  >
                    <div className="text-white group-hover:text-black  transition-colors duration-300">
                      {stat.icon}
                    </div>
                  </div>
                </div>

                {/* Value */}
                <p className="text-2xl font-bold transition-colors duration-300">
                  {stat.value}
                </p>

                {/* Description */}
                <p className="text-sm text-center text-gray-600 group-hover:text-white transition-colors duration-300">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="pt-[100px] w-[1170px] ">
        <div className="flex  justify-between gap-[30px]">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className=" w-[370px] h-[564px] flex flex-col items-center gap-[20px]"
            >
              <img
                src={member.src}
                alt={member.name}
                className="w-full h-[391px]"
              />
              <div className="w-full flex flex-col  gap-[16px] items-start">
                <h3 className="text-[36px] font-medium text-left">
                  {member.name}
                </h3>
                <p className="text-[16px] font-normal  text-left">
                  {member.position}
                </p>
                <div className="flex gap-4 text-left">
                  <span className="w-[40px] h-[40px]  flex items-center justify-center  ">
                    {member.social.facebook}
                  </span>
                  <span className="w-[40px] h-[40px]  flex items-center justify-center   ">
                    {member.social.twitter}
                  </span>
                  <span className="w-[40px] h-[40px]  flex items-center justify-center">
                    {member.social.linkedin}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full flex justify-center mt-[100px] gap-[88px]">
                <div className="w-[262px] h-[161px] flex flex-col items-center gap-[24px]">
                  {/* Icon Container */}
                  <div className="w-[80px] h-[80px] flex items-center justify-center rounded-full bg-gray-300">
                    <span className="w-[60px] h-[60px] flex items-center justify-center rounded-full bg-[#000000] border border-black">
                      <TbTruckDelivery className="w-[30px] h-[30px] text-white" />
                    </span>
                  </div>
      
                  {/* Text Content */}
                  <div className="flex flex-col items-center gap-[8px]">
                    <p className="text-[20px] font-semibold text-center">
                      FREE AND FAST DELIVERY
                    </p>
                    <p className="text-[14px] font-normal text-center">
                      Free delivery for all orders over $140
                    </p>
                  </div>
                </div>
                <div className="w-[262px] h-[161px] flex flex-col items-center gap-[24px]">
                  {/* Icon Container */}
                  <div className="w-[80px] h-[80px] flex items-center justify-center rounded-full bg-gray-300">
                    <span className="w-[60px] h-[60px] flex items-center justify-center rounded-full bg-[#000000] border border-black">
                      <CiHeadphones  className="w-[30px] h-[30px] text-white" />
                    </span>
                  </div>
      
                  {/* Text Content */}
                  <div className="flex flex-col items-center gap-[8px]">
                    <p className="text-[20px] font-semibold text-center">
                     24/7 CUSTOMER SERVICE
                    </p>
                    <p className="text-[14px] font-normal text-center">
                      Friendly 24/7 customer support
                    </p>
                  </div>
                </div>
                <div className="w-[262px] h-[161px] flex flex-col items-center gap-[24px]">
                  {/* Icon Container */}
                  <div className="w-[80px] h-[80px] flex items-center justify-center rounded-full bg-gray-300">
                    <span className="w-[60px] h-[60px] flex items-center justify-center rounded-full bg-[#000000] border border-black">
                      <TbTruckDelivery className="w-[30px] h-[30px] text-white" />
                    </span>
                  </div>
      
                  {/* Text Content */}
                  <div className="flex flex-col items-center gap-[8px]">
                    <p className="text-[20px] font-semibold text-center">
                      FREE AND FAST DELIVERY
                    </p>
                    <p className="text-[14px] font-normal text-center">
                      Free delivery for all orders over $140
                    </p>
                  </div>
                </div>
              </div>
              
            </div>

   
  );
}

export default About;
