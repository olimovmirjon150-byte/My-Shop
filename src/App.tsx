import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Admin from "./pages/admin/Admin";
import Dashboard from "./pages/admin/Dashboard";
import Categories from "./pages/admin/Categories";
import Products from "./pages/admin/Products";
import Orders from "./pages/admin/Orders";
import Users from "./pages/admin/Users";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import axios from "axios";
import { BASE_URL } from "./helpers";
import { useEffect } from "react";
import { toast,ToastContainer } from "react-toastify";
import AllCategories from "./pages/AllCategories";
import AllProducts from "./pages/AllProducts";
import CurrentProduct from "./pages/CurrentProduct";
import CartProvider from "./providers/CartProvider";
import CartPage from "./pages/CartPage";

function App() {

  const blockedPages = [
    "/admin",
     "/admin/dashboard",
      "/admin/categories",
       "/admin/products",
        "/admin/orders",
         "admin/users"
  ];

  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (blockedPages.includes(pathname)) {
      checkUser();
    }
  }, [pathname]);

  const checkUser = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get(`${BASE_URL}/users/${token}`);
      if (data.role !== "admin") {
        navigate("/");
        return;
      }
    } catch (error) {
      console.log(error);
      toast.error("Siz bu sahifaga kira olmaysiz!");
      navigate("/");
      return;
    }
  };

  return (
    <CartProvider>
    <div className="dark:bg-slate-900">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/allCategories" element={<AllCategories />} />
        <Route path="/products/:id" element={<CurrentProduct />} />
        <Route path="/cartPage" element={<CartPage />} />
        {/* auth routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* admin routes */}
        <Route path="/admin" element={<Admin />} >
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/categories" element={<Categories />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/admin/users" element={<Users />} />
        </Route>
        {/* Products routes */}
        <Route path="/allProducts" element={<AllProducts />} />
      </Routes>
      <ToastContainer position="top-center" />
    </div>
    </CartProvider> 
  );
}

export default App;