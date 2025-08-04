import { useContext } from "react";
import { assets } from "../assets/assets";
import { StoreContext } from "../Context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);


  return (
    <div className="w-[90vw] max-w-[260px] bg-white rounded-xl shadow-md mb-3 mt-2 overflow-hidden flex-shrink-0">
      {/* Image section with conditional buttons */}
      <div className="relative h-[160px] sm:h-[180px] md:h-[200px] w-full overflow-hidden">
        <img src={image} alt={name} className="h-full w-full object-cover" />

        {!cartItems[id]  ? (
          <img
            src={assets.add_icon_white}
            alt="add"
            onClick={() => addToCart(id)}
            className="absolute bottom-3 right-3 w-10 h-10 cursor-pointer z-10"
          />
        ) : (
          <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-white px-2 py-1 rounded-full shadow-md z-10">
            <img
              src={assets.remove_icon_red}
              alt="remove"
              onClick={() => removeFromCart(id)}
              className="w-6 h-6 cursor-pointer"
            />
            <p className="text-sm font-semibold">{cartItems[id]}</p>
            <img
              src={assets.add_icon_green}
              alt="add"
              onClick={() => addToCart(id)}
              className="w-6 h-6 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Content section */}
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-lg font-semibold">{name}</p>
          <img src={assets.rating_starts} alt="rating" className="h-4" />
        </div>
        <p className="text-sm text-gray-500 mb-4">{description}</p>
        <p className="text-lg font-semibold text-orange-600">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
