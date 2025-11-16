import claud from "../../assets/nightClaud.png";

const Day = ({day}) => {
  return (
    <div className="bg-white  flex flex-col items-center w-[12%] rounded-lg">
        <div><h1 className="text-black font-bold">{day}</h1></div>
      <div class="weather-icon  h-20 w-20">
        <img id="icon" src={claud} alt="" />
      </div>
      <div className="temperature flex ">
        <h1 className="text-2xl font-bold" id="temp">
          0
        </h1>
        <span class="temp-unit">°C</span>
      </div>
    </div>
  );
};

export default Day;
