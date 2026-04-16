import { useEffect, useState } from "react";
import axios from "axios";
import Rodal from "rodal";
import { MdEdit } from "react-icons/md";
import "rodal/lib/rodal.css";

const API_URL = "http://localhost:3000";

type Category = {
  id: string;
  name: string;
  image: string;
};

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [visible, setVisible] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<null | string>(null);

  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async () => {
    try {
      const { data } = await axios.get(API_URL + "/categories");
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  const resetForm = () => {
    setName("");
    setImage("");
    setCurrentCategory(null);
  };

  const saveCategory = async () => {
    try {
      const categoryObj = { name, image };
      if (currentCategory === null) {
        await axios.post(API_URL + "/categories", categoryObj);
      } else {
        await axios.put(API_URL + `/categories/${currentCategory}`, categoryObj);
      }
      getCategories();
      setVisible(false);
      resetForm();
    } catch (error) {
      console.error(error);
    }
  };

  const editCategory = (category: Category) => {
    setName(category.name);
    setImage(category.image);
    setCurrentCategory(category.id);
    setVisible(true);
  };


  return (
    <div className="p-6 w-[1150px]">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold dark:text-white!">Kategoriyalar</h1>
        <button
          className="bg-orange-500 text-white px-4 py-2 rounded-lg"
          onClick={() => setVisible(true)}
        >
          + Qo'shish
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="grid grid-cols-4 px-6 py-4 border-b text-gray-500 text-sm font-medium">
          <p>Rasm</p>
          <p>Nomi</p>
          <p>Mahsulotlar</p>
          <p>Amallar</p>
        </div>

        {categories.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-4 items-center px-6 py-4 border-b"
          >
            <div>
              <img
                src={item.image}
                alt=""
                className="w-12 h-12 rounded-lg"
              />
            </div>

            <p>{item.name}</p>

            <p>1</p>

            <div className="flex gap-3 text-gray-500 text-lg">
              <MdEdit
                className="cursor-pointer hover:text-orange-500"
                onClick={() => editCategory(item)}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Rodal visible={visible} onClose={() => { setVisible(false); resetForm(); }} height={300}>
        <h3 className="mt-2">{currentCategory ? "Kategoriyani tahrirlash" : "Yangi kategoriya qo'shish"}</h3>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Nomi..."
          className="form-control mt-2"
        />
        <input
          value={image}
          onChange={(e) => setImage(e.target.value)}
          type="text"
          placeholder="Rasm URL..."
          className="form-control mt-2"
        />
        <button
          onClick={() => { setVisible(false); resetForm(); }}
          className="btn btn-light border w-100 mt-2"
        >
          Bekor qilish
        </button>
        <button
          onClick={saveCategory}
          className="btn btn-dark w-100 mt-2"
        >
          Saqlash
        </button>
      </Rodal>
    </div>
  );
};

export default Categories;