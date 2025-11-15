
import { MdKeyboardArrowRight } from "react-icons/md";
import { GoArrowRight } from "react-icons/go";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { CiStar } from "react-icons/ci";
import { useGetAllProductsQuery } from "../slice/apiSlice";
import { IoIosPhonePortrait } from "react-icons/io";
import { HiOutlineDesktopComputer } from "react-icons/hi";
import { BsSmartwatch } from "react-icons/bs";
import { CiCamera } from "react-icons/ci";
import { CiHeadphones } from "react-icons/ci";
import { TbDeviceGamepad } from "react-icons/tb";
import { TbTruckDelivery } from "react-icons/tb";
import { FaArrowUp } from "react-icons/fa6";

function getStars(rating) {
  // Use Math.round for a more standard star rating (e.g., 4.7 rounds to 5 stars)
  const rounded = Math.round(rating || 0);
  return (
    <div className="flex">
      {Array.from({ length: 5 }, (_, i) => (
        <CiStar
          key={i}
          className={`w-5 h-5 ${
            i < rounded ? "text-[#FFAD33] fill-[#FFAD33]" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

// Helper function to calculate original price from current price and discount
function calculateOriginalPrice(price, discountPercentage) {
  if (!price || !discountPercentage) return null;
  // Formula: Original Price = Current Price / (1 - Discount/100)
  return (price / (1 - discountPercentage / 100)).toFixed(2);
}

// Sidebar categories
const categories = [
  "Woman's Fashion",
  "Men's Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby's & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

//category
const browser = [
  {
    name: "Phones",
    icon: (
      <IoIosPhonePortrait className="w-[56px] h-[56px] text-black transition-colors" />
    ),
  },
  {
    name: "Computer",
    icon: (
      <HiOutlineDesktopComputer className="w-[56px] h-[56px] text-black transition-colors" />
    ),
  },
  {
    name: "SmartWatch",
    icon: (
      <BsSmartwatch className="w-[56px] h-[56px] text-black transition-colors" />
    ),
  },
  {
    name: "Camera",
    icon: (
      <CiCamera className="w-[56px] h-[56px] text-black transition-colors" />
    ),
  },
  {
    name: "Headphones",
    icon: (
      <CiHeadphones className="w-[56px] h-[56px] text-black transition-colors" />
    ),
  },
  {
    name: "Gaming",
    icon: (
      <TbDeviceGamepad className="w-[56px] h-[56px] text-black transition-colors" />
    ),
  },
];

const countdownData = [
  { label: "Hours", value: "23" },
  { label: "Days", value: "05" },
  { label: "Minutes", value: "59" },
  { label: "Seconds", value: "35" },
];

function Home() {
  // Fetch all products data
  const { data: productData, isError, isLoading } = useGetAllProductsQuery();

  console.log(productData);

  return (
    <div className="max-w-[1440px] w-full h-full border-t border-gray-300 p-[25px]">
      <div className="flex flex-row w-full h-full">
        {/* Left Sidebar */}
        <div className="w-[217px] h-full flex flex-col gap-[16px] border-r border-gray-300 pr-[10px]">
          {categories.map((category, index) => (
            <div
              key={index}
              className="flex justify-between items-center text-[16px] h-[24px] cursor-pointer hover:text-red-500 transition-colors"
            >
              <p>{category}</p>
              {(category === "Woman's Fashion" ||
                category === "Men's Fashion") && (
                <MdKeyboardArrowRight className="w-[20px] h-[20px]" />
              )}
            </div>
          ))}
        </div>

        {/* Banner Section  */}
        <div className="relative w-[892px] h-[344px] px-[25px] py-[15px]">
          <img
            src="/assets/images/Image1.png"
            alt="iPhone Banner"
            className="w-full h-full object-cover rounded-md"
          />
          <button className="absolute bottom-[40px] left-[70px] text-white underline font-medium flex items-center gap-2 hover:no-underline transition-colors">
            Shop Now
            <GoArrowRight className="text-[16px]" />
          </button>
        </div>
      </div>

      {/* Flash Sales Section */}
      <div className=" w-full mx-auto mt-[40px] pt-[20px]">
        {/* Header: Title + Timer + Arrows  */}
        <div className="flex justify-between items-center mb-10">
          {/* Left Side: Title and Timer  */}
          <div className="flex flex-col gap-[20px]">
            <div className="flex items-center gap-[16px]">
              <span className="rounded-[4px] bg-[#DB4444] w-[20px] h-[40px]"></span>
              <span className="text-[#DB4444] text-[16px] font-semibold">
                Today's
              </span>
            </div>

            <div className="flex items-center gap-[87px]">
              <p className="text-[36px] font-semibold text-left">Flash Sales</p>

              {/* Countdown Timer */}
              <div className="flex items-center gap-[8px]">
                <div className="flex flex-col items-center">
                  <span className="text-[12px]">Days</span>
                  <span className="text-[32px] font-bold">03</span>
                </div>
                <span className="text-[#DB4444] text-[24px] font-bold">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-[12px]">Hours</span>
                  <span className="text-[32px] font-bold">23</span>
                </div>
                <span className="text-[#DB4444] text-[24px] font-bold">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-[12px]">Minutes</span>
                  <span className="text-[32px] font-bold">19</span>
                </div>
                <span className="text-[#DB4444] text-[24px] font-bold">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-[12px]">Seconds</span>
                  <span className="text-[32px] font-bold">56</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-[8px]">
            <button className="w-[46px] h-[46px] rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-colors">
              <LuArrowLeft className="w-[24px] h-[24px] text-black" />
            </button>
            <button className="w-[46px] h-[46px] rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-colors">
              <LuArrowRight className="w-[24px] h-[24px] text-black" />
            </button>
          </div>
        </div>

        {/* Product Display Section */}
        <div className="w-full">
          {isLoading && <p>Loading...</p>}
          {isError && (
            <p className="text-red-500">
              There was an error fetching products.
            </p>
          )}

          {productData?.products?.length > 0 && (
            <div className="flex gap-[30px] pb-4">
              {productData.products.slice(0, 9).map((product, index) => {
                const originalPrice = calculateOriginalPrice(
                  product.price,
                  product.discountPercentage
                );

                return (
                  <div
                    key={index}
                    className="flex-shrink-0 w-[270px] group relative"
                  >
                    {/* Image Container */}
                    <div className="relative bg-[#F5F5F5] h-[250px] flex items-center justify-center rounded-t mb-3">
                      {/* Discount Percentage Badge  */}
                      {product.discountPercentage > 0 && (
                        <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-2 py-0.5 rounded">
                          -{Math.round(product.discountPercentage)}%
                        </span>
                      )}


                      <img
                        src={product.images?.[0]}
                        alt={product.title}
                        className="max-w-full max-h-full object-contain p-2"
                      />
                    </div>

                    {/* Add to Cart Button - appears on hover */}
                    <button className="absolute left-0 right-0 bottom-[95px]  bg-black text-white py-3 text-center font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Add To Cart
                    </button>

                    <div className="p-2 pt-0">
                      <h2 className="font-semibold text-[16px] text-left truncate mb-1">
                        {product.title}
                      </h2>

                      {/* Price Display */}
                      <div className="flex items-baseline space-x-3 text-left mb-1">
                        {/* Current Price (Red and Bold) */}
                        <p className="text-[#DB4444] font-semibold text-[16px]">
                          ${product.price}
                        </p>

                        {/* Original Price  */}
                        {product.discountPercentage > 0 && originalPrice && (
                          <p className="text-gray-500 line-through text-[16px]">
                            ${originalPrice}
                          </p>
                        )}
                      </div>

                      {/* Rating Display */}
                      <div className="flex items-center gap-2 mt-1">
                        {getStars(product.rating)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* View All Products Button (Unchanged) */}
        <div className="w-full flex justify-center mt-10 border-b-1 border-gray-300 pb-[40px]">
          <button className="bg-[#DB4444] w-[234px] h-[56px] text-white py-[16px] px-[48px] rounded font-medium">
            View All Products
          </button>
        </div>
      </div>

      {/* browser category */}
      <div className="max-w-[1170px] w-full pt-[30px]">
        <div className="w-full flex justify-between items-end mb-[60px] ">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <span className="rounded-[4px] bg-[#DB4444] w-5 h-10"></span>
              <span className="text-[#DB4444] text-base font-semibold">
                Categories
              </span>
            </div>

            <span className="text-4xl font-semibold text-black">
              Browse By Category
            </span>
          </div>

          {/* Right Side: Arrows */}
          <div className="flex items-center gap-[8px]">
            <button className="w-12 h-12 rounded-full bg-[#F5F5F5] flex items-center justify-center">
              <LuArrowLeft className="w-6 h-6 text-black" />
            </button>
            <button className="w-12 h-12 rounded-full bg-[#F5F5F5] flex items-center justify-center">
              <LuArrowRight className="w-6 h-6 text-black" />
            </button>
          </div>
        </div>

        {/* cards */}

        <div className="w-[1170px] h-auto flex gap-[30px] border-b-1 border-gray-300 pb-[60px]">
          {browser.map((item, index) => (
            <div
              key={index}
              className={`w-[170px] h-[145px] border rounded flex flex-col justify-center items-center transition-all hover:bg-[#DB4444] hover:border-[#DB4444] group ${
                item.active
                  ? "bg-[#DB4444] border-[#DB4444]"
                  : "border-gray-300"
              }`}
            >
              <div className="group-hover:text-white transition-colors [&>svg]:group-hover:text-white [&>svg]:transition-colors">
                {item.icon}
              </div>
              <p className="w-full text-[16px] font-normal mt-2 text-center text-black group-hover:text-white transition-colors">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* selling product */}
      <div className="max-w-[1170px] h-[518px] mt-[60px]">
        <div className="flex  flex-col items-center gap-[60px]">
          <div className="flex justify-between w-full gap-[611px]">
            <div className="flex flex-col gap-[20px]">
              <div className="flex items-center gap-[16px]">
                <span className="rounded-[4px] bg-[#DB4444] w-[20px] h-[40px]"></span>
                <span className="text-[#DB4444] text-base font-semibold">
                  This month
                </span>
              </div>
              <span className="text-[36px] font-semibold">
                Best Selling Products
              </span>
            </div>

            <button className="w-[159px] h-[56px] text-white bg-[#DB4444] text-[16px] font-medium px-[48px] py-[16px] mt-[50px] rounded-[4px]">
              View All
            </button>
          </div>

          <div className="w-full">
            {isLoading && <p>Loading...</p>}
            {isError && (
              <p className="text-red-500">
                There was an error fetching products.
              </p>
            )}

            {productData?.products?.length > 0 && (
              <div className="flex  gap-[30px] pb-4">
                {productData.products.slice(0, 9).map((product, index) => {
                  const originalPrice = calculateOriginalPrice(
                    product.price,
                    product.discountPercentage
                  );

                  return (
                    <div
                      key={index}
                      className="flex-shrink-0 w-[270px] group relative"
                    >
                      {/* Image Container */}
                      <div className="relative bg-[#F5F5F5] h-[250px] flex items-center justify-center rounded-t mb-3">
                        {/* Discount Percentage Badge */}
                        {product.discountPercentage > 0 && (
                          <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-2 py-0.5 rounded">
                            -{Math.round(product.discountPercentage)}%
                          </span>
                        )}

                        <img
                          src={product.images?.[0]}
                          alt={product.title}
                          className="max-w-full max-h-full object-contain p-2"
                        />
                      </div>

                      {/* Add to Cart Button - appears on hover */}
                      <button className="absolute left-0 right-0 bottom-[95px]  bg-black text-white py-3 text-center font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Add To Cart
                      </button>
                      <div className="p-2 pt-0">
                        <h2 className="font-semibold text-[16px] text-left truncate mb-1">
                          {product.title}
                        </h2>

                        {/* Price Display */}
                        <div className="flex items-baseline space-x-3 text-left mb-1">
                          <p className="text-[#DB4444] font-semibold text-[16px]">
                            ${product.price}
                          </p>

                          {product.discountPercentage > 0 && originalPrice && (
                            <p className="text-gray-500 line-through text-[16px]">
                              ${originalPrice}
                            </p>
                          )}
                        </div>

                        {/* Rating Display */}
                        <div className="flex items-center gap-2 mt-1">
                          {getStars(product.rating)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      {/* images */}
      <div className="relative w-[1170px] h-[500px]  pt-[90px] ">
        {/* Image container */}
        <img
          src="/assets/images/Speaker.png"
          alt="speaker"
          className="w-full h-full object-cover"
        />

        {/* Countdown overlay */}
        <div className="absolute top-[300px] left-[50px] w-[320px] h-[62px] flex gap-[24px]">
          {countdownData.map((time, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center w-[62px] h-[62px] bg-white text-black rounded-full"
            >
              <span className="text-[16px] font-bold">{time.value}</span>
              <span className="text-[11px] font-normal">{time.label}</span>
            </div>
          ))}
        </div>
        <div className="absolute top-[400px] left-[50px] w-[171px] h-[56px] flex  gap-[10px] items-center  bg-[#00FF66] rounded-[4px]">
          <button className="w-full h-[24px] text-[16px] flex items-center justify-center text-[#FAFAFA] font-medium ">
            Buy now
          </button>
        </div>
      </div>

      {/* explore */}
      <div className="w-full mx-auto mt-[40px] pt-[20px]">
        <div className="w-[1170px] h-[900px] flex flex-col gap-[60px]">
          <div className="w-[1170px] h-[108px] flex  gap-[675px] ">
            <div className="w-[398px] h-[108px] flex flex-col gap-[20px]">
              <div className="w-full h-[108px] flex flex-row items-center gap-[16px]">
                <span className="rounded-[4px] bg-[#DB4444] w-[20px] h-[40px]"></span>
                <span className="text-[#DB4444] text-[16px] font-semibold">
                  Our Product
                </span>
              </div>
              <p className="text-[36px] font-semibold text-left">
                Explore Our Product
              </p>
            </div>
            <div className="flex gap-[8px] items-end">
              <button className="w-[46px] h-[46px] rounded-full bg-[#F5F5F5] flex items-center justify-center">
                <LuArrowLeft className="w-[24px] h-[24px] text-black" />
              </button>
              <button className="w-[46px] h-[46px] rounded-full bg-[#F5F5F5] flex items-center justify-center ">
                <LuArrowRight className="w-[24px] h-[24px] text-black" />
              </button>
            </div>
          </div>
          <div className="w-[1170px] h-[732px] flex flex-col gap-[60px]">
            <div className="w-[1170px] h-[322px] flex gap-[30px]">
              <div className="w-full">
                {isLoading && <p>Loading...</p>}
                {isError && (
                  <p className="text-red-500">
                    There was an error fetching products.
                  </p>
                )}

                {productData?.products?.length > 0 && (
                  <div className="flex gap-[30px] pb-4">
                    {productData.products.slice(0, 9).map((product, index) => {
                      return (
                        <div
                          key={index}
                          className="flex-shrink-0 w-[270px] group relative"
                        >
                          {/* Image Container */}
                          <div className="relative bg-[#F5F5F5] h-[250px] flex items-center justify-center rounded-t mb-3">
                            {/* Discount Percentage Badge */}
                            {product.discountPercentage > 0 && (
                              <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-2 py-0.5 rounded">
                                -{Math.round(product.discountPercentage)}%
                              </span>
                            )}

                            <img
                              src={product.images?.[0]}
                              alt={product.title}
                              className="max-w-full max-h-full object-contain p-2"
                            />
                          </div>

                          {/* Add to Cart Button - appears on hover */}
                          <button className="absolute left-0 right-0 bottom-[75px]  bg-black text-white py-3 text-center font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            Add To Cart
                          </button>

                          <div className="p-2 pt-0">
                            <h2 className="font-semibold text-[16px] text-left truncate mb-1">
                              {product.title}
                            </h2>

                            {/* Price Display */}
                            <div className="flex items-baseline flex-row space-x-3 text-left mb-1">
                              <p className="text-[#DB4444] font-semibold text-[16px]">
                                ${product.price}
                              </p>

                              {/* Rating Display */}
                              <div className="flex items-center self-end gap-2 mt-1 ">
                                {getStars(product.rating)}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            {/* another card */}
            <div className="w-full">
              {isLoading && <p>Loading...</p>}
              {isError && (
                <p className="text-red-500">
                  There was an error fetching products.
                </p>
              )}

              {productData?.products?.length > 0 && (
                <div className="flex  gap-[30px] pb-4">
                  {productData.products.slice(0, 9).map((product, index) => {
                    const showNewBadge = index === 0 || index === 2; // first and third product

                    return (
                      <div
                        key={index}
                        className="flex-shrink-0 w-[270px] group relative"
                      >
                        <div className="relative bg-[#F5F5F5] h-[250px] flex items-center justify-center rounded-t mb-3">
                          {showNewBadge && (
                            <span className="absolute top-3 left-3 bg-[#00FF66] text-black text-xs px-3 py-1 rounded">
                              NEW
                            </span>
                          )}
                          <img
                            src={product.images?.[0]}
                            alt={product.title}
                            className="max-w-full max-h-full object-contain p-2"
                          />
                        </div>

                        {/* Add to Cart Button - appears on hover */}
                        <button className="absolute left-0 right-0 bottom-[75px]  bg-black text-white py-3 text-center font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          Add To Cart
                        </button>

                        <div className="p-2 pt-0">
                          <h2 className="font-semibold text-[16px] text-left truncate mb-1">
                            {product.title}
                          </h2>

                          <div className="flex items-baseline space-x-3 text-left mb-1">
                            <p className="text-[#DB4444] font-semibold text-[16px]">
                              ${product.price}
                            </p>

                            <div className="flex items-center gap-2 mt-1">
                              {getStars(product.rating)}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="w-full flex justify-center mt-10  pb-[40px]">
          <button className="bg-[#DB4444] w-[234px] h-[56px] text-white py-[16px] px-[48px] rounded font-medium">
            View All Products
          </button>
        </div>
        {/* new arrival */}
        <div className="w-full mx-auto mt-[40px] pt-[20px]">
          <div className="w-[1170px] h-[768px] flex flex-col gap-[60px]">
            <div className="w-[216px] h-[108px] flex flex-col gap-[20px]">
              <div className="w-[110px] h-[40px] flex flex-row items-center gap-[16px]">
                <span className="rounded-[4px] bg-[#DB4444] w-[20px] h-[40px]"></span>
                <span className="text-[#DB4444] text-[16px] font-semibold">
                  Features
                </span>
              </div>
              <div className="w-[216px] h-[48px]">
                <p className="text-[36px] font-semibold text-left">
                  New Arrival
                </p>
              </div>
            </div>
            {/* image */}
            <div className="w-[1170px] h-[600px] flex gap-[30px]">
              <div className="w-[570px] h-[600px] relative">
                <img src="/assets/images/Joystick.png" alt="joystick" />

                <div className="absolute w-[242px] h-[122px] flex flex-col gap-[16px] top-[440px] left-[38px]">
                  <div className="w-[242px] h-[82px] flex flex-col gap-[16px]">
                    <span className="text-[24px] font-semibold w-[162px] h-[24px] text-left text-white">
                      PlayStation 5
                    </span>
                    <p className="text-[14px] font-normal text-left text-white">
                      Black and White version of the PS5 coming out on sale.
                    </p>
                  </div>
                  <p className="w-[81px] h-[24px] text-white text-[16px] ">
                    Shop Now
                  </p>
                </div>
              </div>
              <div className="w-[570px] h-[600px] flex flex-col gap-[32px]">
                <div className="w-[570px] h-[284px] relative">
                  <img src="/assets/images/Frame.png" alt="frame" />

                  <div className="absolute w-[255px] h-[122px] flex flex-col gap-[16px] top-[140px] left-[30px]">
                    <div className="w-[255px] h-[82px] flex flex-col gap-[16px]">
                      <span className="text-[24px] font-semibold w-[255px] h-[24px] text-left text-white">
                        Women's Collections
                      </span>
                      <p className="text-[14px] font-normal text-left text-white">
                        Featured woman collections that give you another vibe.
                      </p>
                    </div>
                    <p className="w-[81px] h-[24px] text-white text-[16px] ">
                      Shop Now
                    </p>
                  </div>
                </div>

                <div className="w-[570px] h-[248px] flex flex-row gap-[30px]">
                  <div className="w-[270px] h-[284px] relative">
                    <img src="assets/images/Frame1.png" alt="speaker" />

                    <div className="absolute w-[191px] h-[85px] flex flex-col gap-[8px] top-[180px] left-[30px]">
                      <div className="w-[191px] h-[53px] flex flex-col gap-[8px]">
                        <span className="text-[24px] font-semibold w-[114px] h-[24px] text-left text-white">
                          Speakers
                        </span>
                        <p className="text-[14px] font-normal text-left text-white">
                          Amazon wireless speakers
                        </p>
                      </div>
                      <p className="w-[81px] h-[24px] text-white text-[16px] ">
                        Shop Now
                      </p>
                    </div>
                  </div>

                  <div className="w-[270px] h-[284px] relative">
                    <img src="assets/images/Frame2.png" alt="Gucci" />

                    <div className="absolute w-[191px] h-[85px] flex flex-col gap-[8px] top-[180px] left-[30px]">
                      <div className="w-[191px] h-[53px] flex flex-col gap-[8px]">
                        <span className="text-[24px] font-semibold w-[114px] h-[24px] text-left text-white">
                          Perfume
                        </span>
                        <p className="text-[14px] font-normal text-left text-white">
                          GUCCI INTENSE OUD EDP
                        </p>
                      </div>
                      <p className="w-[81px] h-[24px] text-white text-[16px] ">
                        Shop Now
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full flex justify-center mt-[60px] gap-[88px]">
          <div className="w-[249px] h-[161px] flex flex-col items-center gap-[24px]">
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
          <div className="w-[249px] h-[161px] flex flex-col items-center gap-[24px]">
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
          <div className="w-[249px] h-[161px] flex flex-col items-center gap-[24px]">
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
        <div className="w-full h-[46px] flex justify-end items-center pt-[60px]">
          <span className="rounded-full  w-[46px] h-[46px] flex items-center bg-[#F5F5F5] justify-center text-center">
            <FaArrowUp className="w-[14px] h-[14px]" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default Home;
