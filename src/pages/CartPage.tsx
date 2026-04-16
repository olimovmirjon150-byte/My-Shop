import { FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";
import { useCartContex } from "../providers/CartProvider";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { BASE_URL } from "../helpers";
import { useNavigate } from "react-router-dom";
import { OrderStatus } from "../types";

const CartPage = () => {


  const { 
    cart, 
    calculateTotalPrice, 
    decreaseQuantity, 
    increaseQuantity, 
    removeItem 
  } = useCartContex();

  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const navigate = useNavigate();

  const handleBuy = async () => {
    if (!fullname || !phone || !address) {
      toast.error("Iltimos malumotlaringizni to'liq kiriting!");
      return;
    }

    if (cart.length <= 0) {
      navigate("/");
      return;
    }

    try {
      const userId = localStorage.getItem("token");
      if (!userId) {
        toast.error("Buyurtma berishdan oldin ro'yxatdan o'tib oling!");
        return;
      }
      const { data } = await axios.get(BASE_URL + `/users/${userId}`);
      const orderObj = {
        totalPrice: calculateTotalPrice(),
        fullname,
        phone,
        address,
        createdAt: new Date(),
        status: OrderStatus.NEW,
        orderItems: cart,
        userId: data.id, 
      }
      const { data: myData } = await axios.post(BASE_URL + "/orders", orderObj);
      console.log(myData);
      
    } catch (error) {
      toast.error("Buyurtma berishdan oldin ro'yxatdan o'tib oling!");
      console.log(error);
    }
  };

  return (
    <div>
        <Header />
    <div className="container mx-auto px-4 py-8 mt-5">
      <h1 className="text-2xl font-semibold mb-6 dark:text-white!">Savat</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* LEFT - PRODUCTS */}
        <div className="flex-1 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border rounded-xl p-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.imageUrls[0]}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg dark:text-white!"
                />
                <div>
                  <h3 className="font-medium dark:text-white!">{item.name}</h3>
                  <p className="text-gray-500 text-sm">
                    {item.price.toLocaleString()} so'm
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={() => decreaseQuantity(item.id)} className="border rounded-md p-1 dark:text-white!">
                  <FiMinus />
                </button>
                <span className="dark:text-white!">{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)} className="border rounded-md p-1 dark:text-white!">
                  <FiPlus />
                </button>
              </div>

              <div className="font-semibold dark:text-white">
                {(item.price * item.quantity).toLocaleString()} so'm
              </div>

              <button onClick={() => removeItem(item.id)} className="text-red-500">
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT - ORDER CARD */}
        <div className="w-full lg:w-[350px] border rounded-xl p-5 h-fit">
          <h3 className="font-semibold mb-3 dark:text-white!">Buyurtma berish</h3>

          <h2 className="text-xl font-bold mb-4 dark:text-white!">
            Jami: {calculateTotalPrice().toLocaleString()} so'm
          </h2>

          <input
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            type="text"
            placeholder="Ism"
            className="w-full border rounded-md p-2 mb-3 outline-none dark:text-white!"
          />

          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="text"
            placeholder="Telefon raqam"
            className="w-full border rounded-md p-2 mb-3 outline-none dark:text-white!"
          />

          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Manzil"
            className="w-full border rounded-md p-2 mb-4 outline-none dark:text-white!"
          />

          <button 
          onClick={handleBuy}
          className="w-full bg-orange-500 hover:bg-orange-600
           text-white py-2 rounded-md! font-semibold"
           >
            Buyurtma berish
          </button>
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
};

export default CartPage;