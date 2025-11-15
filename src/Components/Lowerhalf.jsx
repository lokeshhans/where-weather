import React from "react";
import { RiWaterPercentFill } from "react-icons/ri";
import { FaLocationDot } from "react-icons/fa6";

import { FaCloudMoon } from "react-icons/fa";

const Lowerhalf = () => {
  return (
    <div className='h-[40%] w-full flex flex-col justify-between pb-4 px-8'>
      <div>
        <div className="divider "></div>
        <div className="condition-rain ">
          <div className="condition location flex items-center gap-2">
            <FaCloudMoon />
            <p id="condition">condition</p>
          </div>
          <div className="rain location flex items-center gap-2">
            <RiWaterPercentFill />
            <p id="rain">perc - 0%</p>
          </div>
        </div>
      </div>
      <div className="location flex items-center gap-2">
        <div className="location-icon">
          <FaLocationDot />
        </div>
        <div className="location-text">
          <p id="location">location</p>
        </div>
      </div>
    </div>
  );
};

export default Lowerhalf;
