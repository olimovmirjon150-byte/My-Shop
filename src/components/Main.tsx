import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { PiShoppingCartSimpleLight } from "react-icons/pi";
import { IoMdHeartEmpty } from "react-icons/io";
import type { Products, Category } from "../types";
import { Link, useNavigate } from "react-router-dom";
import { useCartContex } from "../providers/CartProvider";
import { toast } from "react-toastify";

const BASE_URL = "http://localhost:3000";

function Main() {
  const [products, setProducts] = useState<Products[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const navigate = useNavigate();

  const { addToCart } = useCartContex();

  const handleClick = (product: Products) => {
    toast.success("Tovar savatga qo'shildi");
    addToCart(product);
  };

  useEffect(() => {
    getProducts();
    getCategories();
  }, []);

  const getProducts = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/products`);
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getCategories = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/categories`);
      setCategories(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-serif dark:text-white!">Mashhur mahsulotlar</h2>
        <button onClick={() => navigate("/allProducts")} className="text-gray-500 hover:text-orange-500">
          Barchasi →
        </button>
      </div>

      {/* Products */}
      <div className="grid md:grid-cols-4 gap-6">
        {products.slice(0, 8).map((product) => {
          const category = categories.find(
            (c) => c.id === product.categoryId
          );

          return (
            <div
              key={product.id}
              className="border rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition relative"
            >
              <img
                src={
                  product.imageUrls?.[0]
                }
                alt=""
                className="w-full h-[280px] object-cover"
              />

              <button className="bg-gray-200 absolute top-2 right-2 p-2 rounded-full! hover:bg-white">
                <IoMdHeartEmpty />
              </button>

              <div className="p-4">
                <p className="text-sm text-gray-500">
                  {category?.name}
                </p>

                <Link className="text-decoration-none" to={`/products/${product.id}`}>
                    <p className="font-medium mt-1 hover:text-orange-500 cursor-pointer">
                  {product.name}
                </p>
                </Link>

                <div className="flex justify-between items-center mt-3">
                  <p className="font-semibold text-lg">
                    {product.price.toLocaleString()} so'm
                  </p>

                  <button onClick={() => handleClick(product)} className="bg-black text-white p-2 rounded-full! hover:scale-105 transition">
                    <PiShoppingCartSimpleLight size={18} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}

export default Main;