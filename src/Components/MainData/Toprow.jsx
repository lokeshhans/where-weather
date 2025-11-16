import React from "react";

const Toprow = () => {
  return (
    <div className="flex items-center justify-between px-4 py-2">
      <div className="flex items-center gap-4">
        <div>
          <button>Today</button>
        </div>
        <div>
          <button>Week</button>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="p-2 bg-black rounded-full text-white">
          <button>
            <sup>o</sup>C
          </button>
        </div>
        <div className="p-2 bg-white rounded-full">
          <button>
            <sup>o</sup>F
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toprow;
