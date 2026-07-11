import React, { useContext } from 'react'
import { StoreContext } from '../../Context/Storecontext'
import FoodItem from '../Fooditem/FoodItem'
import { motion } from 'framer-motion'


function FoodDisplay({currentCategory}) {
    const {food_list} = useContext(StoreContext)
  return (
    <div className="flex flex-col mt-10">
      <h2 className="text-3xl" id="menu">
        Dishes we serve
      </h2>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 100 }}
        transition={{ duration: 1 }}
        className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-10"
      >
        {food_list.map((item, index) => {
          if (currentCategory === "All" || currentCategory === item.category) {
            return (
              <FoodItem
                key={item._id}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            );
          }
        })}
      </motion.div>
    </div>
  );
}

export default FoodDisplay
