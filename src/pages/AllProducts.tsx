import ProductsSidebar from "./ProductsSidebar";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Products, Category } from "../types";
import { IoMdHeartEmpty } from "react-icons/io";
import { PiShoppingCartSimpleLight } from "react-icons/pi";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:3000";

const AllProducts = () => {
  const [products, setProducts] = useState<Products[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState<number>(20000000);

  const navigate = useNavigate();

  useEffect(() => {
    getProducts();
    getCategories();
  }, []);

  const getProducts = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}/products`);
      setProducts(data);
    } catch (error) {
      console.error("Products error:", error);
    }
  };

  const getCategories = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}/categories`);
      setCategories(data);
    } catch (error) {
      console.error("Categories error:", error);
    }
  };


  const filteredProducts = products.filter((p) => {
    const matchCategory = selectedCategory
      ? p.categoryId === selectedCategory
      : true;

    const matchSearch = p.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchPrice = p.price <= maxPrice;

    return matchCategory && matchSearch && matchPrice;
  });

  return (
    <div className="flex flex-col mt-5">
      <Header />

      <div className="flex gap-6 px-6 py-8">
        {/* Sidebar */}
        <ProductsSidebar
          categories={categories}
          selectedCategory={selectedCategory}
          search={search}
          onSearch={setSearch}
          onSelectCategory={setSelectedCategory}
          maxPrice={maxPrice}
          onPriceChange={setMaxPrice}
        />

        {/* Products */}
        <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-6 dark:text-white!">
            Mahsulotlar
          </h2>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const category = categories.find(
                (c) => c.id === product.categoryId
              );

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden relative"
                >
                  <img
                    src={product.imageUrls?.[0] || "/no-image.png"}
                    alt={product.name}
                    className="w-full h-[260px] object-cover"
                  />

                  <button className="absolute top-3 right-3 bg-white p-2 rounded-full! shadow">
                    <IoMdHeartEmpty />
                  </button>

                  <div className="p-4">
                    <p className="text-sm text-gray-500">
                      {category?.name}
                    </p>
              
                    <p onClick={() => navigate(`/products/${product.id}`)} className="font-medium mt-1 text-blue-500 hover:text-orange-500 cursor-pointer">
                      {product.name}
                    </p>

                    <div className="flex justify-between items-center mt-3">
                      <p className="font-semibold">
                        {Number(product.price).toLocaleString()} so'm
                      </p>

                      <button className="bg-black text-white p-2 rounded-full!">
                        <PiShoppingCartSimpleLight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <p className="text-center mt-10 text-gray-500">
              Hech narsa topilmadi 😕
            </p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AllProducts;