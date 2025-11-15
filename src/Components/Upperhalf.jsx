import React from "react";
import { FaSearchLocation } from "react-icons/fa";
import claud from "../assets/nightClaud.png";

const Upperhalf = () => {
  return (
    <div className="h-[60%] flex flex-col px-4  ">
      <form className="p-1 flex w-full " type="search" id="search">
        <input
          className="px-2 py-2 basis-3/4  bg-white rounded-tl-md rounded-bl-md"
          type="text"
          id="query"
          placeholder="Search..."
        />
        <button className="px-2 rounded-tr-md rounded-br-md bg-blue-300">
          <FaSearchLocation />
        </button>
      </form>
      <div class="weather-icon w-full h-[60%]">
        <img id="icon" src={claud} alt="" />
      </div>
      <div className="temperature flex ">
        <h1 className="text-7xl" id="temp">0</h1>
        <span class="temp-unit">°C</span>
      </div>
      <div className="date-time text-xl">
          <p id="date-time">Monday, 12:00</p>
        </div>
    </div>
  );
};

export default Upperhalf;
