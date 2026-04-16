/* eslint-disable react-hooks/immutability */
import { useEffect, useState } from "react";
import Rodal from "rodal";
import axios from "axios";
import { BASE_URL } from "../../helpers";
import { toast } from "react-toastify";
import type { Products as IProduct, Category } from "../../types";
import { SlPencil } from "react-icons/sl";
import { GoTrash } from "react-icons/go";

const Products = () => {
  const [open, setOpen] = useState(false);
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>(["", "", ""]);

  const [products, setProducts] = useState<IProduct[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  useEffect(() => {
    getCategories();
    getProducts();
  }, []);

  // DELETE
  async function handleDelete(index: number) {
    try {
      const product = products[index];
      await axios.delete(`${BASE_URL}/products/${product.id}`);
      setProducts((prev) => prev.filter((_, i) => i !== index));
      toast.success("O'chirildi!");
    } catch (error) {
      console.log(error);
    }
  }

  // SAVE
  async function handleSave() {
    if (!title || !imageUrls[0] || price === "" || !categoryId) {
      toast.error("Iltimos kerakli maydonlarni to'ldiring");
      return;
    }

    const Pro = {
      name: title,
      description,
      price: Number(price),
      imageUrls,
      categoryId,
    };

    try {
      if (editingIndex === null) {
        const { data } = await axios.post(`${BASE_URL}/products`, Pro);
        setProducts([...products, data]);
        toast.success("Qo'shildi!");
      } else {
        const product = products[editingIndex];
        const { data } = await axios.put(
          `${BASE_URL}/products/${product.id}`,
          Pro
        );

        const updated = [...products];
        updated[editingIndex] = data;
        setProducts(updated);
        setEditingIndex(null);
        toast.success("Yangilandi!");
      }

      setOpen(false);
      clearForm();
    } catch (error) {
      console.log(error);
    }
  }

  function clearForm() {
    setTitle("");
    setDescription("");
    setPrice("");
    setCategoryId("");
    setImageUrls(["", "", ""]);
    setEditingIndex(null);
  }

  // GET
  const getCategories = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}/categories`);
      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };

  const getProducts = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}/products`);
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  // EDIT
  function handleEdit(index: number) {
    const product = products[index];
    setTitle(product.name);
    setDescription(product.description);
    setPrice(product.price);
    setImageUrls(product.imageUrls || ["", "", ""]);
    setCategoryId(product.categoryId || "");
    setEditingIndex(index);
    setOpen(true);
  }

  return (
    <div className="px-3 py-2">
      <div className="d-flex align-items-center justify-content-between">
        <h1 className="dark:text-white!">Products</h1>
        <button
          onClick={() => {
            clearForm();
            setOpen(true);
          }}
          className="btn bg-amber-600! text-white"
        >
          + new
        </button>
      </div>

      <div className="mt-4 w-[1130px]">
        <table className="table">
          <thead>
            <tr>
              <th>N</th>
              <th>Image</th>
              <th>Title</th>
              <th>Category</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => {
              const category = categories.find(
                (c) => c.id === product.categoryId
              );

              return (
                <tr key={product.id}>
                  <td>{index + 1}</td>

                  <td>
                    <img
                      width={60}
                      className="rounded"
                      src={
                        product.imageUrls?.[0] ||
                        "https://via.placeholder.com/60"
                      }
                      alt=""
                    />
                  </td>

                  <td>{product.name}</td>
                  <td>{category?.name || "Noma'lum"}</td>
                  <td>{product.price.toLocaleString()} so'm</td>

                  <td>
                    <div className="d-flex gap-1">
                      <button onClick={() => handleEdit(index)}>
                        <SlPencil />
                      </button>
                      <button onClick={() => handleDelete(index)}>
                        <GoTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Rodal visible={open} onClose={() => setOpen(false)} height={480}>
        <div className="p-3">
          <h5>{editingIndex !== null ? "Edit Product" : "Add Product"}</h5>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="form-control mb-2"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="form-control mb-2"
          />

          <input
            value={price}
            onChange={(e) =>
              setPrice(e.target.value === "" ? "" : Number(e.target.value))
            }
            type="number"
            placeholder="Price"
            className="form-control mb-2"
          />

          {[0, 1, 2].map((i) => (
            <input
              key={i}
              value={imageUrls[i] || ""}
              onChange={(e) => {
                const newUrls = [...imageUrls];
                newUrls[i] = e.target.value;
                setImageUrls(newUrls);
              }}
              placeholder={`Image URL ${i + 1}`}
              className="form-control mb-2"
            />
          ))}

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="form-control mb-2"
          >
            <option value="">Kategoriya tanlang</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <button
            onClick={handleSave}
            className="btn bg-amber-600! w-100 text-white mt-2"
          >
            Save
          </button>
        </div>
      </Rodal>
    </div>
  );
};

export default Products;