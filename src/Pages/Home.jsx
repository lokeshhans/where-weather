import MainData from "../Components/MainData/MainData";
import SideBar from "../Components/SideBar";
import night from '../assets/night.avif'


const Home = () => {
  return (
    <div className="h-[99vh] w-screen  flex items-center justify-center " style={{backgroundImage:`linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5)),url(${night})`,backgroundSize:'cover',backgroundPosition:'center'}}>
      <div className="h-[80%] w-[80%]  flex rounded-2xl overflow-hidden shadow-lg">
        <SideBar />
        <MainData />
      </div>
    </div>
  );
};

export default Home;
