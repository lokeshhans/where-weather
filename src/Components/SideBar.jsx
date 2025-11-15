import Lowerhalf from "./Lowerhalf";
import Upperhalf from "./Upperhalf";

const SideBar = () => {
  return (
    <div
      className="basis-1/4 relative h-full flex flex-col items-center justify-between p-6"
      style={{ background: "rgba(221, 224, 229, 0.8) " }}
    >
      <Upperhalf />
      <Lowerhalf />
    </div>
  );
};

export default SideBar;
