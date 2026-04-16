import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";

const API_URL = "http://localhost:3000"

type Category = {
  id: number;
  name: string;
  image: string;
};

function AllCategories() {
  const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
    getCategories();
  }, []);   

  const getCategories = async () => {
    try {
      const { data } = await axios.get(API_URL + "/categories");
      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="max-w-7xl mx-auto">
      <Header />
      <div className="flex justify-between items-center mb-8 mt-14!">
        <h2 className="text-3xl font-serif dark:text-white!">Kategoriyalar</h2>
      </div>
      {/* Categories */}
      <div className="grid md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="relative h-[260px] rounded-xl overflow-hidden group cursor-pointer mb-17   !"
          >
            <img
              src={cat.image}
              alt=""
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute"></div>
            <div className="absolute bottom-4 left-5 text-white">
              <h5 className="text-lg font-serif">{cat.name}</h5>
              <p className="text-sm text-gray-200">1 mahsulot</p>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </section>
  );
}

export default AllCategories;