import React, { useState } from "react";
import { StoreContext } from "./StoreContext"; // import the context separately
import { food_list } from "../assets/assets";

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});

const addToCart = (itemId) => {
  setCartItems((prevItems) => ({
    ...prevItems,
    [itemId]: (prevItems[itemId] || 0) + 1,
  }));
};

const removeFromCart = (itemId) => {
  setCartItems((prevItems) => {
    const newItems = { ...prevItems };
    if (!newItems[itemId]) return newItems;

    if (newItems[itemId] === 1) {
      delete newItems[itemId];
    } else {
      newItems[itemId] -= 1;
    }

    return newItems;
  });
};


const getTotalCartAmount = ()=>{
  let totalAmount = 0;
  for(const item in cartItems){
    if(cartItems[item]>0){
    let itemInfo = food_list.find((product)=>product._id===item);
    totalAmount += itemInfo.price*cartItems[item];
    }


  }
  return totalAmount;
}

  // useEffect(() => {
  //   console.log(cartItems);
  // }, [cartItems]);

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
