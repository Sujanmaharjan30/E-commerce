import React from "react";
import { Link } from "react-router-dom";
import { BsTelephone } from "react-icons/bs";
import { AiOutlineMail } from "react-icons/ai";

function Contact() {
  return (
    // Outer container: Reduced top padding and made w-full for overall page content alignment
    <div className="w-full text-left pt-[80px] px-4 ">
      {/* Breadcrumbs: Used flex for cleaner alignment */}
      <div className="flex gap-2 mb-12">
        <Link to="/" className="text-sm font-normal">
          Home
        </Link>
        {" / "}
        <Link to="/contact" className="text-sm font-bold text-black">
          Contact
        </Link>
      </div>

      {/* Main Content Area: Use flex to create the two-column layout */}
      <div className="flex flex-col lg:flex-row gap-[30px]  w-full">
        
        {/* Left Column: Call To Us / Write To Us (The side panel) */}
        {/* w-[340px] and h-[457px] are kept for consistency with your original code, 
           but in a responsive design, width should ideally be relative or max-width. */}
        <div className="w-full lg:w-[340px] h-auto lg:h-[457px] bg-white shadow-sm flex-shrink-0">
          <div className="p-8 flex flex-col gap-[32px] h-full justify-start">
            
            {/* Call To Us Section */}
            <div className="flex flex-col gap-6 border-b border-solid border-[#BEBEBE] pb-6">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-[#DB4444] flex items-center justify-center">
                  <BsTelephone className="w-5 h-5 text-white" />
                </span>
                <span className="text-base font-medium text-black">
                  Call To Us
                </span>
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-sm font-normal">
                  We are available 24/7, 7 days a week.
                </p>
                <p className="text-sm font-normal">Phone: +8801611112222</p>
              </div>
            </div>

            {/* Write To Us Section */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-[#DB4444] flex items-center justify-center">
                  <AiOutlineMail className="w-5 h-5 text-white" />
                </span>
                <span className="text-base font-medium text-black">
                  Write To Us
                </span>
              </div>

              <div className="flex flex-col gap-4">
                <p className="text-sm font-normal">
                  Fill out our form and we will contact you within 24 hours.
                </p>
                <p className="text-sm font-normal">
                  Emails: customer@exclusive.com
                </p>

                <p className="text-sm font-normal">
                  Emails: support@exclusive.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        {/* Adjusted to take up remaining space (flex-1) and set background to white, matching the SS. 
            The height is set to auto to accommodate content. */}
        <div className="flex-1 w-full lg:w-[800px] h-auto bg-white shadow-sm p-8">
          <form className="flex flex-col gap-8">
            {/* Top row of inputs: Name, Email, Phone */}
            <div className="flex flex-col md:flex-row gap-4">
              
              {/* Your Name Input */}
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  className="w-full h-[50px] p-4 bg-[#F5F5F5] placeholder-gray-500 text-sm focus:outline-none"
                />
              </div>

              {/* Your Email Input */}
              <div className="flex-1">
                <input
                  type="email"
                  placeholder="Your Email *"
                  required
                  className="w-full h-[50px] p-4 bg-[#F5F5F5] placeholder-gray-500 text-sm focus:outline-none"
                />
              </div>

              {/* Your Phone Input */}
              <div className="flex-1">
                <input
                  type="tel"
                  placeholder="Your Phone *"
                  required
                  className="w-full h-[50px] p-4 bg-[#F5F5F5] placeholder-gray-500 text-sm focus:outline-none"
                />
              </div>
            </div>

            {/* Message Textarea */}
            <div className="w-full">
              <textarea
                placeholder="Your Message"
                rows="8" 
                className="w-full h-[207px] p-4 bg-[#F5F5F5] placeholder-gray-500 text-sm resize-none focus:outline-none"
              ></textarea>
            </div>

            {/* Button Container - Aligned to the right */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="w-full md:w-[215px] h-[56px] bg-[#DB4444] text-white text-base font-medium py-4 px-12 rounded-sm "
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;