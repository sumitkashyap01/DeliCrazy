import React from 'react'
import "./header.css"
import {motion} from "framer-motion";

export default function Header() {
  return (
    <div className="text-white h-[34vw] my-[30px] mx-auto bg-[url(/header_img.png)] bg-contain relative max-sm:h-[34vw] max-sm:w-full">
      <div className="absolute inset-0 bg-black/15 z-0 rounded-2xl"></div>
      <div className="header-contents flex flex-col gap-5 h-full items-start justify-center p-10 max-sm:hidden">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 100 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-7xl z-10 w-130 font-bold max-xl:text-6xl max-lg:text-5xl max-lg:w-90 max-md:text-4xl max-sm:text-3xl max-sm:w-70"
        >
          Food that gets you going
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 100 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="w-120 max-lg:text-md max-md:text-sm max-md:w-80 max-sm:hidden"
        >
          Choose from a variety of dishes crafted with love and dedication.feast
          on dishes made withfinest ingredients and culinary expertise.our
          mission is to elevate your dining experience
        </motion.p>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 100 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="border-2  z-10  bg-white/20 border-white/20 text-white px-10 py-3 rounded-3xl shadow-lg cursor-pointer hover:scale-103 active:scale-100
        max-xl:px-7 max-xl:py-2 max-lg:px-5 max-lg:py-2 max-md:px-3 max-md:py-2"
        >
          View Menu
        </motion.button>
      </div>
    </div>
  );
}
