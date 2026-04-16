import type { Category } from "../types";

type Props = {
  categories: Category[];
  selectedCategory: string | null;
  search: string;
  onSearch: (value: string) => void;
  onSelectCategory: (id: string | null) => void;
  maxPrice: number;
  onPriceChange: (value: number) => void;
};

const ProductsSidebar = ({
  categories,
  selectedCategory,
  search,
  onSearch,
  onSelectCategory,
  maxPrice,
  onPriceChange,
}: Props) => {
  return (
    <div className="w-[260px] bg-white p-4 rounded-xl shadow-sm h-fit dark:bg-slate-600">
      
      {/* Search */}
      <div className="mb-6">
        <h4 className="text-sm mb-2 font-medium dark:text-white">Qidirish</h4>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Mahsulot nomi..."
          className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>

      {/* Categories */}
      <div>
        <p className="text-sm mb-2 font-medium">Kategoriyalar</p>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => onSelectCategory(null)}
            className={`py-2 rounded-lg! text-start px-2 ${
              selectedCategory === null
                ? "bg-orange-500 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            Barchasi
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`text-left py-2 px-2 rounded-lg! ${
                selectedCategory === cat.id
                  ? "bg-orange-500 text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="mt-6">
        <p className="text-sm mb-2 font-medium">Narx bo'yicha qidirish</p>

        <input
          type="range"
          min={0}
          max={20000000}
          value={maxPrice}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          className="w-full accent-amber-700"
        />

        <p className="text-sm mt-2">
          0 - {maxPrice.toLocaleString()} so'm
        </p>
      </div>
    </div>
  );
};

export default ProductsSidebar;