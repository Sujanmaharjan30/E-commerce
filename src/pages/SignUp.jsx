import React from "react";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";

function SignUp() {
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

      <div className="w-[371px] h-[530px] flex flex-col justify-center gap-[24px]">
        <div className="w-[339px] h-[78px] flex gap-[24px] flex-col">
          <h1 className="text-[36px] font-semibold text-left">
            Create an account
          </h1>
          <p className="text-[16px] text-left">Enter your details below</p>
        </div>

        <form className=" w-[371px] h-[404px] flex flex-col gap-[48px] pt-[24px]">
          {/* Name Input */}
          <div className="border-b border-gray-300">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-2 focus:outline-none"
              required
            />
          </div>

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
          <div className="w-[371px] flex flex-col items-center justify-center gap-[16px]">
            <button
              type="submit"
              className="bg-[#DB4444] w-full h-[56px] text-white py-4 rounded font-medium"
            >
              Create Account
            </button>

            <button
              type="button"
              className="w-full h-[56px] flex items-center justify-center gap-2 border border-gray-300 py-4 rounded text-black font-medium"
            >
              <FcGoogle className="w-5 h-5" />
              Sign up with Google
            </button>

            <p className="text-center text-gray-700 flex gap-[16px] w-[248px] h-[28px] text-[16px] font-normal">
              Already have account?
              <Link
                to="/Login"
                className="text-black  border-b border-black w-[47px] h-[28px] text-[16px] font-medium "
              >
                Log in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
