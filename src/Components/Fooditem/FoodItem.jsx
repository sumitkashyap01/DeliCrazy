import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../Context/Storecontext";

function FoodItem({ id, name, price, description, image }) {
  const {cartItems,addToCart, removeFromCart} = useContext(StoreContext);
  return (
    <div className="w-full rounded-lg shadow-lg">
      <div className="relative">
        <img className="w-full rounded-t-2xl " src={image} alt="" />
        {!cartItems[id] ? (
          <img
            className="absolute bottom-2 right-1 w-10 cursor-pointer"
            onClick={() => {
            addToCart(id);
            }}
            src={assets.add_icon_white}
          ></img>
        ) : (
          <div className="flex items-center gap-2 absolute bottom-2 right-1 bg-white p-1 rounded-3xl cursor-pointer">
            <img
              className="w-8"
              onClick={() => {
                removeFromCart(id);
              }}
              src={assets.remove_icon_red}
              alt=""
            />
            <p className="text-black font-bold">{cartItems[id]}</p>
            <img
              className="w-8"
              onClick={() => {
                addToCart(id);
              }}
              src={assets.add_icon_green}
              alt=""
            />
          </div>
        )}
      </div>
      <div className="p-2">
        <div className="flex justify-between items-center mb-3">
          <p className="text-[20px] font-medium">{name}</p>
          <img className="w-20" src={assets.rating_starts} alt="" />
        </div>
        <p className="text-[#676767]">{description}</p>
        <p className="text-[tomato] text-[22px] my-2">${price}</p>
      </div>
    </div>
  );
}

export default FoodItem;
