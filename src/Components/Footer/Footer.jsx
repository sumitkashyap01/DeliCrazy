import React from "react";
import { assets } from "../../assets/assets";

function Footer() {
  return (
    <div id="footer" className="text-[#d9d9d9] flex flex-col items-center bg-[#323232] mt-20 px-30 pt-30 pb-2 gap-15 max-sm:items max-sm:mt-0 max-sm:pt-10 max-sm:px-0">
      <div className="flex max-md:gap-10 max-sm:flex-col max-sm:mr-auto max-sm:pl-5">
        <div className="flex-2 flex flex-col gap-2 max-sm:items-start">
          <img className="w-50" src={assets.logo} alt="" />
          <p className="max-md:text-sm max-md:w-50">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita
            quibusdam eius, veniam animi libero provident consequatur
            exercitationem maxime ipsum dolores placeat aliquid earum
            distinctio, omnis impedit. Aliquam ad laborum totam.
          </p>
          <div className="flex gap-5 cursor-pointer">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="flex-1 flex flex-col items-center max-sm:items-start">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl text-[#fc4c29] font-bold">Company</h2>
            <ul className="flex flex-col items-start cursor-pointer">
              <li>Home</li>
              <li>About us</li>
              <li>Delivery</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
        </div>
        <div className="flex-1 flex flex-col items-center max-sm:items-start">
          <h2 className="text-3xl font-bold text-[#fc4c29]">Get in touch</h2>
          <ul className="flex flex-col items-start">
            <li>+1-2738-4637</li>
            <li>Contact@tomato.com</li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col w-screen gap-10">
        <hr className="border-gray-600" />
        <p className="self-center">
          Copyright 2024 &copy; Delicrazy.com - All Rights Reserved
        </p>
      </div>
    </div>
  );
}

export default Footer;
