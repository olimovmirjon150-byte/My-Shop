import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../helpers";
import type { Order } from "../../types";


const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    getOrders();
  }, []);

  

  const getOrders = async () => {
    try {
      const { data } = await axios.get(BASE_URL + "/orders");
      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6 w-[1150px]">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold dark:text-white!">Buyurtmalar</h1>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-300">
        {/* Head */}
        <div className="grid grid-cols-6 p-2 px-3 border-b text-gray-500 text-sm font-medium bg-gray-100">
          <p>Id</p>
          <p>Buyurtmachi</p>
          <p>Sana</p>
          <p>Miqdor</p>
          <p>Narx</p>
          <p>Status</p>
          <p></p>
        </div>

        {/* Body */}
        {orders.map((order, index) => (
          <div
            key={order.id}
            className="grid grid-cols-6 items-center px-6 py-4 border-b border-gray-200"
          >
            <p>#{index + 1001}</p>
            <p>{order.fullname}</p>
            <p>{new Date(order.createdAt).toLocaleString()}</p>
            <p>{order.orderItems?.length} ta</p>

            <p>{order.totalPrice} UZS</p>
            <p className={`px-3 py-1 text-center rounded-full text-sm ${
                  order.status === "yangi"
                    ? "bg-orange-100 text-orange-500"
                    : order.status === "yetkazilmoqda"
                    ? "bg-gray-200 text-gray-600"
                    : order.status === "yetkazildi"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-500"
                }`}>{order.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;