import { IoMoonOutline } from "react-icons/io5";
import { GoSun } from "react-icons/go";
import { IoMdHeartEmpty } from "react-icons/io";
import { PiShoppingCartSimpleLight } from "react-icons/pi";
import { AiOutlineUser } from "react-icons/ai";
import { MdOutlineLogout } from "react-icons/md"; 
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../helpers";
import { useEffect, useState } from "react";
import type { User } from "../types";
import { useCartContex } from "../providers/CartProvider";

const Header = () => {

  const navigate = useNavigate();
  
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentTheme,setCurrentTheme]= useState<"dark" | "light">("light");

const { cart } = useCartContex();

  useEffect(() => {
    getCurrentUser();
  }, []);

  const getCurrentUser = async () => {
    try {
      const userId = localStorage.getItem("token");
      if (!userId) {
        setCurrentUser(null);
        return;
      }
      const { data } = await axios.get<User>(`${BASE_URL}/users/${userId}`);
      setCurrentUser(data);
    } catch (error) {
      console.log(error);
      setCurrentUser(null);
    }
  };

  const handleLogOut = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const toogleDark=()=>{
    setCurrentTheme((prev)=>(prev==="dark"?"light":"dark"))
    document.documentElement.classList.toggle(
    "dark",
    );
  };

  return (
    <div className="p-2 px-5 fixed-top w-100  flex align-items-center justify-content-between  top-0! z-10 bg-background/80! backdrop-blur-md! dark:bg-slate-800">
      <div>
        <h3 className="text-white dark:text-white!">My Shop</h3>
      </div>
      <div>
        <ul className="d-flex gap-3 cursor-pointer">
          <Link to={"/"} className="text-decoration-none text-amber-700!">
            <li className="text-white hover:text-amber-600! dark:text-white!">
              Bosh sahifa
            </li>{" "}
          </Link>
          <Link
            to={"/allCategories"}
            className="text-decoration-none text-amber-700!"
          >
            <li className="text-white hover:text-amber-600! dark:text-white!">
              Kategoriyalar
            </li>{" "}
          </Link>
          <Link
            to={"/allProducts"}
            className="text-decoration-none text-amber-700!"
          >
            <li className="text-white hover:text-amber-600! dark:text-white!">
              Mahsulotlar
            </li>{" "}
          </Link>
        </ul>
      </div>
      <div className="text-white d-flex gap-4 align-items-center dark:text-white!">
          <button onClick={toogleDark} className="rounded-full! flex! items-center! justify-content-center  dark:text-white!">
          {
            currentTheme==="dark"? <GoSun size={20} /> :  <IoMoonOutline size={20} />
          }
        </button>
          {currentUser && currentUser.role === "admin" && (
            <button onClick={() => navigate("/admin")}>
              <MdOutlineAdminPanelSettings size={23} />
            </button>
            )}
        <button className="rounded-full! flex! items-center! justify-content-center">
          <IoMdHeartEmpty size={20} />
        </button>
        {currentUser ? (
          <button
            onClick={handleLogOut}
            className="rounded-full! flex! items-center! justify-content-center"
          >
            <MdOutlineLogout size={20} />
          </button>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="rounded-full! flex! items-center! justify-content-center"
          >
            <AiOutlineUser size={20} />
          </button>
        )}
        <button onClick={() => navigate("/cartPage")} className="rounded-full! flex! items-center! justify-content-center relative">
          <div className="bg-orange-500! text-white rounded-full! w-5 h-5 flex items-center justify-center absolute top-0 left-4">
            {cart.length}
          </div>
          <PiShoppingCartSimpleLight size={22} />
        </button>
      </div>
    </div>
  );

}

export default Header;