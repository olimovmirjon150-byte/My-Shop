import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Admin = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="p-4">
        <Outlet />
      </div>
    </div>
  );
}

export default Admin;