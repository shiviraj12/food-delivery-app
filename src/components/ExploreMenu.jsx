import React from "react";
import Slider from "react-slick";
import { menu_list } from "../assets/assets";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ExploreMenu = ({category, setCategory}) => {

  const settings = {
    dots: false,
    infinite: false,
    speed: 0,
    slidesToShow: 8,
    slidesToScroll: 1,
    swipeToSlide: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1536,
        settings: {
          slidesToShow: 6,
        },
      },
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 5,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-2 sm:px-4 md:px-8 lg:px-12">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold mt-8 mb-2 text-center" id="explore-menu">
        Have a Look at Our Dishes
      </h1>
      <p className="text-base sm:text-lg text-gray-700 mb-6 text-center">
        Can’t decide what to eat? Our menu’s got your cravings covered! From
        cheesy delights to spicy treats — take your pick and let the feast begin
      </p>

      <Slider {...settings}>
        {menu_list.map((item, index) => (
          <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className="px-2 sm:px-4 cursor-pointer">
            <img src={item.menu_image} alt={item.menu_name} className={category===item.menu_name?"border-4 border-orange-600 rounded-full p-[2px]":""} />
            <p className="text-center text-sm sm:text-base md:text-lg mt-2 sm:mt-3">{item.menu_name}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ExploreMenu;
