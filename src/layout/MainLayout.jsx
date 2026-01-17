import { Outlet } from "react-router-dom";
import Sidebar from "../component/Main/Sidebar/Sidebar";
import Header from "../component/Main/Header/Header";
import { useState } from "react";

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  return (
    <div className="">
    <main className="w-full flex  min-h-screen">
      <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      {/* Main Content */}
      <section className="w-full h-full  md:ml-[200px] lg:ml-[250px] xl:ml-[300px]">
        <Header toggleSidebar={toggleSidebar} />
        <div className="px-[5px] lg:px-0">
        <Outlet />
        </div>
      </section>

      {/* Overlay when sidebar is open on mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30 px-10"
          onClick={toggleSidebar}
        ></div>
      )}
    </main>
    </div>
  );
};
export default MainLayout;
