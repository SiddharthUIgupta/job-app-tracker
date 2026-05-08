import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
const MainLLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export default MainLLayout;
