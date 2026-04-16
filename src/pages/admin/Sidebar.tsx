import { IoMoonOutline } from "react-icons/io5";
import { GoSun } from "react-icons/go";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const Sidebar = () => {

    const [currentTheme,setCurrentTheme]= useState<"dark" | "light">("light");

    const { pathname } = useLocation();

    const toogleDark= () => {
    setCurrentTheme((prev) => (prev === "dark" ? "light" : "dark"));
    document.documentElement.classList.toggle(
    "dark",
    );
  };

  return (
    <div className="w-[300px] border-r border-gray-300">
        <div className="p-4 flex justify-between items-center border-b border-gray-300">
      <h3 className="dark:text-white!">Admin</h3>
      <button onClick={toogleDark} className="rounded-full! flex! items-center! justify-content-center  dark:text-white!">
                {
                  currentTheme==="dark"? <GoSun size={20} /> :  <IoMoonOutline size={20} />
                }
        </button>
        </div>
        <div className="mt-3 flex justify-center items-center flex-column p-3 border-b border-gray-300">
            <Link to={"/admin/dashboard"}>
        <button className={`btn btn-outline-danger ${pathname === "/admin/dashboard" ? "bg-red-600! text-white" : "btn-outline-red"} w-65! p-2!`}>
            Dashboard
        </button>
            </Link>
            <Link to={"/admin/categories"}>
        <button className={`btn btn-outline-danger ${pathname === "/admin/categories" ? "bg-red-600! text-white" : "btn-outline-red"} w-65! mt-3!`}>
            Kategoriyalar
        </button>
            </Link>
            <Link to={"/admin/products"}>
        <button className={`btn btn-outline-danger ${pathname === "/admin/products" ? "bg-red-600! text-white" : "btn-outline-red"} w-65! mt-3!`}>
            Mahsulotlar
        </button>
            </Link>
            <Link to={"/admin/orders"}>
        <button className={`btn btn-outline-danger ${pathname === "/admin/orders" ? "bg-red-600! text-white" : "btn-outline-red"} w-65! mt-3!`}>
            Buyurtmalar
        </button>
            </Link>
            <Link to={"/admin/users"}>
        <button className={`btn btn-outline-danger ${pathname === "/admin/users" ? "bg-red-600! text-white" : "btn-outline-red"} w-65! mt-3!`}>
            Foydalanuvchilar
        </button>
            </Link>
        </div>
        <div className="flex justify-center items-center mt-3 cursor-pointer hover:text-red-500">
            <Link className="text-decoration-none text-red-500!" to={"/"}>
            <p>‹- Do'konga qaytish</p>
            </Link>
        </div>
    </div>
  );
}

export default Sidebar;