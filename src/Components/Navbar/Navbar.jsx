import React from 'react'
import {useState} from 'react'
import "./Navbar.css"
import { assets } from '../../assets/assets'
import {motion} from "framer-motion"

const Navbar = () => {
  const [Menu, setMenu] = useState("home");

  return (
    <motion.div
      className="flex justify-between items-center py-5  max-md:gap-5"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <img
        src={assets.logo}
        alt=""
        className="w-50 max-xl:w-45 max-lg:w-40 max-md:w-35"
      />
      <ul className="flex gap-20 text-[#49557e] text-[18px] cursor-pointer max-xl:gap-10 max-xl:text-[16px] max-lg:gap-5 max-lg:text-[15px]  max-md:hidden ">
        <li
          onClick={() => setMenu("home")}
          className={Menu === "home" ? "active" : ""}
        >
          Home
        </li>
        <a
          href='#menu'
          onClick={() => setMenu("menu")}
          className={Menu === "menu" ? "active" : ""}
        >
          Menu
        </a>
        <li
          onClick={() => setMenu("mobile")}
          className={Menu === "mobile" ? "active" : ""}
        >
          Mobile App
        </li>
        <a
          href='#footer'
          onClick={() => setMenu("contact")}
          className={Menu === "contact" ? "active" : ""}
        >
          Contact Us
        </a>
      </ul>
      <div className="flex gap-15 items-center  max-[1240px]:gap-7 max-lg:gap-6 max-md:gap-4">
        <img
          className=" max-xl:w-7 max-lg:w-6  max-md:w-5"
          src={assets.search_icon}
          alt=""
        />
        <div className="relative">
          <img
            className=" max-xl:w-7 max-lg:w-6 max-md:w-5"
            src={assets.basket_icon}
            alt=""
          />
          <div className="absolute min-w-[10px] min-h-[10px] bg-[#fe5026] rounded-4xl -top-2 right-2.5  max-[1240px]:right-2"></div>
        </div>
        <button className="bg-[#fe5026] text-white px-6 py-3 rounded-4xl  max-xl:px-4 max-xl:py-2 max-xl:rounded-2xl max-lg:px-3 max-lg:py-2 max-md:px-3 max-md:py-3 max-md:text-[13px]">
          Sign in
        </button>
      </div>
    </motion.div>
  );
}

export default Navbar
