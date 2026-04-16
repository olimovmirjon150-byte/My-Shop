import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../helpers";
import type { Products } from "../types";
import Header from "../components/Header";
import Footer from "../components/Footer";

const CurrentProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Products | null>(null);
  const [count, setCount] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/products/${id}`);
        setProduct(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    getProduct();
  }, [id]);

  if (!product) {
    return null;
  };

  return (
    <div>
        <Header />
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-10 mt-5">
      <div>
        <img
          src={product.imageUrls[activeImg]}
          alt={product.name}
          className="w-full rounded-2xl"
        />

        <div className="flex gap-2 mt-4">
          {product.imageUrls.map((img, i) => (
            img && (
              <img
                key={i}
                src={img}
                onClick={() => setActiveImg(i)}
                className={`w-25 h-25 object-cover rounded-lg border cursor-pointer 
                  ${activeImg === i ? "" : "opacity-60"}`}
              />
            )
          ))}
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-bold mb-2 dark:text-white!">{product.name}</h1>
        <p className="text-gray-500 mb-4">{product.description}</p>

        <h2 className="text-2xl font-semibold mb-6 dark:text-white!">
          {product.price.toLocaleString()} so'm
        </h2>

        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setCount(prev => Math.max(1, prev - 1))}
            className="px-3 py-1 border rounded-lg dark:text-white"
          >
            -
          </button>

          <span className="text-lg dark:text-white!">{count}</span>

          <button
            onClick={() => setCount(prev => prev + 1)}
            className="px-3 py-1 border rounded-lg dark:text-white!"
          >
            +
          </button>
        </div>

        <button className="w-full bg-black text-white py-3 rounded-xl! hover:bg-gray-800 transition">
          Savatga qo'shish
        </button>
        <div className="border-t mt-15 w-[700px] flex justify-between">
            <div className="flex justify-start flex-column mt-3 text-gray-500!">
                <p>Yetkazib berish</p>
                <p>Kafolar</p>
                <p>To'lov</p>
            </div>
            <div className="flex justify-start flex-column mt-3">
                <p className="dark:text-white!">1-3 ish kuni ichida</p>
                <p className="dark:text-white!">30 kunlik qaytarish</p>
                <p className="dark:text-white!">Naqd yoki karta orqali</p>
            </div>
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
};

export default CurrentProduct;