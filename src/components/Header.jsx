import React from "react";

import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";

function Header() {
  const navItems = [
    { name: "Home", slug: "/" },
    { name: "Contact", slug: "/contact" },
    { name: "About", slug: "/about" },
    { name: "SignUp", slug: "/sign-up" },
  ];

  return (
    <header className=" w-full h-[38px]">
      
     
        <nav className="flex items-center space-between gap-[148px] h-[38px]">
          <div>
            <img src="/assets/Logo.png" alt="logo image" />
          </div>

          <ul className="flex items-center  gap-[48px]">
            {navItems.map((item) => (
              <li key={item.name} className="text-[16px]  font-normal ">
                <a
                  href={item.slug}
                  className="text-gray-900 hover:text-gray-600 "
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="max-w-[347px] h-[38px] flex items-center gap-[24px]">
            <div className="w-full relative">
              <input
                type="text"
                placeholder="What are you looking for"
                className="w-full h-[38px] pl-3 pr-10 border-2 bg-[#F5F5F5] "
              />
              <FaSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 w-[16px] h-[16px]" />
            </div>
            <FaRegHeart className="w-[32px] h-[32px]" />
            <IoCartOutline className="w-[32px] h-[32px]" />
          </div>
        </nav>
      
    </header>
  );
}

export default Header;
