import React from "react";
import { Link } from "react-router-dom";


function Login() {
  return (
    <div className="w-[1305px] h-[781px] flex items-center gap-[129px] pt-[100px] mx-auto">
      {/* Left Side: Image */}
      <div className="w-[805px] h-[781px]">
        <img
          src="/assets/images/Side.png"
          alt="image"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-[371px] h-[326px] flex flex-col justify-center gap-[40px]">
        <div className="w-[339px] h-[78px] flex gap-[24px] flex-col">
          <h1 className="text-[36px] font-semibold text-left">
            Log in to Exclusive
          </h1>
          <p className="text-[16px] text-left">Enter your details below</p>
        </div>

        <form className=" w-[371px] h-[326px] flex flex-col gap-[40px] pt-[24px]">
          {/* Email or Phone Input */}
          <div className="border-b border-gray-300">
            <input
              type="text"
              placeholder="Email or Phone Number"
              className="w-full p-2 focus:outline-none"
              required
            />
          </div>

          {/* Password Input */}
          <div className="border-b border-gray-300 mb-2">
            <input
              type="password"
              placeholder="Password"
              className="w-full p-2 focus:outline-none"
              required
            />
          </div>

          {/* Create Account Button */}
          <div className="w-[371px] h-[56px] flex flex-row   gap-[87px]">
            <button
              type="submit"
              className="bg-[#DB4444] w-[143px] h-[56px] text-white  rounded font-medium "
            >
              Login
            </button>

            <Link
              to="/ForgetPassword"
              className="border-b border-black w-[141] flex justify-center items-center text-center 
               h-[28px] text-[16px] text-[#DB4444] font-medium pt-[10px]"
            >
              Forget Password
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
