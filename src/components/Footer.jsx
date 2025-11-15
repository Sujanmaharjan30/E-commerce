import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { AiOutlineSend } from "react-icons/ai";
export { default as Footer } from "./Footer";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white flex flex-col  justify-between py-[40px]">
      {/* Inner content container */}
      <div className=" w-full h-[236px] flex justify-between gap-[87px] px-[20px]">
        {/* Exclusive Section */}
        <div className="w-full h-[188px] flex flex-col gap-[16px] text-left">
          <h2 className="text-[24px] font-bold">Exclusive</h2>
          <p className="text-[20px]">Subscribe</p>
          <p className="text-[16px]">Get 10% off your first order</p>
          <div className="flex border border-gray-400 rounded-sm overflow-hidden">
            <input
              type="text"
              placeholder="Enter your email"
              className="bg-transparent px-3 py-2 w-full outline-none text-sm"
            />
            <button className="bg-gray-600 px-3 flex items-center justify-center hover:bg-gray-500 transition">
              <AiOutlineSend className="text-white text-[16px]" />
            </button>
          </div>
        </div>

        {/* Support Section */}
        <div className="w-full h-[188px] flex flex-col text-left gap-[24px]">
          <h3 className="text-[20px] font-semibold">Support</h3>
          <p className="text-[14px] leading-[22px]">
            111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
          </p>
          <p className="text-[14px]">exclusive@gmail.com</p>
          <p className="text-[14px]">+88015-88888-9999</p>
        </div>

        {/* Account Section */}
        <div className="w-full h-[188px] flex flex-col  text-left gap-[24px]">
          <h3 className="text-[20px] font-semibold">Account</h3>
          <ul className="flex flex-col gap-[8px] text-[14px]">
            <li>My Account</li>
            <li>Login / Register</li>
            <li>Cart</li>
            <li>Wishlist</li>
            <li>Shop</li>
          </ul>
        </div>

        {/* Quick Link Section */}
        <div className="w-full h-[188px] flex flex-col text-left gap-[24px]">
          <h3 className="text-[20px] font-semibold">Quick Link</h3>
          <ul className="flex flex-col gap-[8px] text-[14px]">
            <li>Privacy Policy</li>
            <li>Terms Of Use</li>
            <li>FAQ</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Download App Section */}
        <div className="w-full h-[188px] flex text-left flex-col gap-[24px]">
          <h3 className="text-[20px] font-semibold">Download App</h3>
          <p className="text-[12px] text-gray-400 leading-[18px]">
            Save $3 with App New User Only
          </p>
          <div className="w-[198px] h-[84px] flex flex-row gap-[8px]">
            <img
              src="assets/images/Code.png"
              alt="QR code"
              className="w-[80px] h-[80px]"
            />
            <div className="flex flex-col gap-[4px]">
              <img src="assets/images/play.png" alt="Google Play" />
              <img src="assets/images/app.png" alt="App Store" />
            </div>
          </div>
          <div className="flex items-center gap-[16px] pt-[8px]">
            <FaFacebookF className="cursor-pointer " />
            <FaTwitter className="cursor-pointer " />
            <FaInstagram className="cursor-pointer " />
            <FaLinkedinIn className="cursor-pointer " />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="w-full border-t border-gray-700 mt-[40px] flex justify-center items-center gap-[16px] pt-[20px]">
        <p className="text-[14px] text-gray-400"></p>
      </div>
    </footer>
  );
};

export default Footer;
