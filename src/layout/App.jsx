import { Outlet } from "react-router-dom";


function Layout() {
  return (
    <div className="w-full ">
      <Header />
      <div className="flex  w-[99%] ">
        <Sections />
        <Outlet  />
        <div>
        </div>
      </div>
    </div>
  );
}

export default Layout;