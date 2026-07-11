import React from 'react'
import "./explore.css"
import { menu_list } from "../../assets/assets.js";
// import { div } from 'framer-motion/m';

function Explore({ currentCategory, newCategory }) {
  return (
    <div className="flex flex-col gap-8 ">
      <h1 className="text-3xl ml-5">Explore our Menu</h1>
      <div className=" menu-list flex justify-between items-center w-full gap-2 overflow-x-scroll max-xl:">
        {menu_list.map((item, index) => {
          return (
            <div
              className="min-w-50 flex flex-col items-center max-xl:min-w-30 max-lg:min-w-20 max-md:min-w-20"
              key={index}
            >
              <img
                onClick={() => {
                  newCategory((prev) =>
                    prev === item.menu_name ? "All" : item.menu_name,
                  );
                }}
                className={`w-[8.5vw] cursor-pointer ${currentCategory === item.menu_name ? "active2" : ""} max-md:w-23`}
                src={item.menu_image}
                alt=""
              />
              <p className="text-center text-gray-700 mt-2 cursor-pointer">
                {item.menu_name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Explore
