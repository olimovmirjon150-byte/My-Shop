import { useEffect, useState } from "react";
import axios from "axios";
import { FaBox, FaUsers } from "react-icons/fa";
import { MdCategory, MdShoppingCart } from "react-icons/md";
import type { Category, Order, Products, User } from "../../types";

const API_URL = "http://localhost:3000";

const Dashboard = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Products[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const getOrders = async () => {
    try {
      const { data } = await axios.get(API_URL + "/orders");
      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  const getProducts = async () => {
    try {
      const { data } = await axios.get(API_URL + "/products");
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  };

  const getCategories = async () => {
    try {
      const { data } = await axios.get(API_URL + "/categories");
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  const getUsers = async () => {
    try {
      const { data } = await axios.get(API_URL + "/users");
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getOrders();
    getProducts();
    getCategories();
    getUsers();
  }, []);

  return (
    <div className="p-6 min-h-screen flex flex-col">
      <h1 className="text-2xl font-semibold mb-6 dark:text-white!">Dashboard</h1>

      {/* Top cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl w-[250px] p-4 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-sm">Mahsulotlar</p>
            <h2 className="text-2xl font-bold">{products.length}</h2>
          </div>
          <FaBox className="text-orange-500 text-2xl" />
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-sm">Kategoriyalar</p>
            <h2 className="text-2xl font-bold">{categories.length}</h2>
          </div>
          <MdCategory className="text-orange-500 text-2xl" />
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-sm">Buyurtmalar</p>
            <h2 className="text-2xl font-bold">{orders.length}</h2>
          </div>
          <MdShoppingCart className="text-orange-500 text-2xl" />
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-gray-500 text-sm">Foydalanuvchilar</p>
            <h2 className="text-2xl font-bold">{users.length}</h2>
          </div>
          <FaUsers className="text-orange-500 text-2xl" />
        </div>
      </div>

      {/* Orders */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-medium mb-4">So'nggi buyurtmalar</h2>

        <div className="space-y-3">
          {orders.map((item, index) => (
            <div
              key={item.id}
              className="bg-gray-100 rounded-lg p-4 flex justify-between items-center"
            >
              <p className="w-1/4">#{index + 1001}</p>
              <p className="w-1/4">{item.fullname}</p>
              <p className="w-1/4 font-semibold">{111} so'm</p>

              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  item.status === "yangi"
                    ? "bg-orange-100 text-orange-500"
                    : item.status === "yetkazilmoqda"
                    ? "bg-gray-200 text-gray-600"
                    : item.status === "yetkazildi"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-500"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;