import React, { useContext } from "react";
import { StoreContext } from "../Context/StoreContext";
import FoodItem from "./FoodItem";

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);

  if (!food_list || food_list.length === 0) {
    return <p className="mt-4 text-gray-500">No food items to display.</p>;
  }

  const selectedCategory = category?.toLowerCase() || "all";

  const filteredItems = food_list.filter((item) =>
    selectedCategory === "all"
      ? true
      : item.category?.toLowerCase() === selectedCategory
  );

  return (
    <div className="w-full max-w-screen-2xl mx-auto px-2 sm:px-4 md:px-8 lg:px-12">
      <h2 className="mt-8 text-2xl sm:text-3xl md:text-4xl font-semibold text-center">
        Most Ordered Dishes Around
      </h2>
      <div className="mt-4 flex flex-wrap justify-center cursor-pointer gap-4 sm:gap-6 md:gap-8 overflow-x-auto">
        {filteredItems.map((item) => (
          <FoodItem
            key={item._id}
            id={item._id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
};

export default FoodDisplay;
