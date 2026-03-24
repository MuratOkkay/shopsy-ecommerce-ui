import React from "react";
import Timg1 from "../../assets/TopProducts/Timg1.png";
import Timg2 from "../../assets/TopProducts/Timg1.png";
import Timg3 from "../../assets/TopProducts/Timg3.png";
import { FaStar } from "react-icons/fa";
const ProductsData = [
  {
    id: 1,
    img: Timg1,
    title: "Casual Wear",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus a laudantium, voluptas, id delectus unde saepe sint ipsa, dicta nisi optio modi quis deleniti suscipit dignissimos consequuntur necessitatibus reiciendis doloremque?",
  },
  {
    id: 2,
    img: Timg2,
    title: "Printed Shirt",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus a laudantium, voluptas, id delectus unde saepe sint ipsa, dicta nisi optio modi quis deleniti suscipit dignissimos consequuntur necessitatibus reiciendis doloremque?",
  },
  {
    id: 3,
    img: Timg3,
    title: "Women Shirt",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus a laudantium, voluptas, id delectus unde saepe sint ipsa, dicta nisi optio modi quis deleniti suscipit dignissimos consequuntur necessitatibus reiciendis doloremque?",
  },
];

const TopProducts = ({ handleOrderPopup }) => {
  return (
    <div>
      <div className="container mx-auto">
        {/* Header section */}
        <div className="text-left mb-24">
          <p data-aos="fade-up" className="text-sm text-(--my-primary)">
            Top Rated Products for you
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Best Products
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Esse odio
            nostrum cum quisquam sunt deleniti repellat tenetur nulla est modi.
          </p>
        </div>

        {/* Body section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
          {ProductsData.map((data) => (
            <div
              data-aos="zoom-in"
              className="rounded-2xl hover:bg-(--my-Tphover)/80 relative shadow-xl duration-high group max-w-[300px] "
            >
              {/* img section */}
              <div className="h-[100px]">
                <img
                  src={data.img}
                  alt=""
                  className="max-w-[200px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md"
                />
              </div>
              {/* details section */}
              <div className="p-4 text-center">
                {/* star rating */}
                <div className="w-full flex items-center justify-center gap-1">
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                </div>
                <h1 className="text-xl font-bold">{data.title}</h1>
                <p className="text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2 mb-2">
                  {data.description}
                </p>
                <button
                  onClick={() => handleOrderPopup()}
                  className="bg-gradient-to-r from-(--my-primary) to-(--my-secondary) transition-all duration-200 text-(--my-color) py-1 px-4 rounded-full cursor-pointer group-hover:bg-white"
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
