import React from "react";

const HighlightBox = ({title,temperature}) => {
  return (
    <div className="bg-white  flex flex-col items-center w-full rounded-lg">
      <div className="flex items-start  px-4 w-full">
        <h1 className="text-gray-300 font-bold">{title}</h1>
      </div>
      <div class="weather-icon  h-20 w-20 flex items-center justify-center">
        <span className="text-4xl">{temperature}</span>
      </div>
      <div className="flex items-start  px-4 w-full ">
        <span className="unit">Low</span>
      </div>
    </div>
  );
};

export default HighlightBox;
