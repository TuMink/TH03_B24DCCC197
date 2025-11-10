import { useState } from "react";

const FilterBar = ({onFilter}: {onFilter: (cat: string, min: number, max: number) => void}) => {
  const [cat, setCat] = useState("");
  const [min, setMin] = useState<string>("");
  const [max, setMax] = useState<string>("");

  function handleFilter() {
    let minVal = Number(min);
    let maxVal = Number(max);

    if (!minVal) minVal = 0;
    if (!maxVal) maxVal = Infinity;

    onFilter(cat, minVal, maxVal);
  }

  return (
    <div>
      <select
        value={cat}
        onChange={(e) => setCat(e.target.value)}
      >
        <option value="">Tất cả danh mục</option>
        <option value="Điện tử">Điện tử</option>
        <option value="Quần áo">Quần áo</option>
        <option value="Đồ ăn">Đồ ăn</option>
        <option value="Sách">Sách</option>
        <option value="Khác">Khác</option>
      </select>

      <input
        type="number"
        placeholder="Giá min"
        value={min}
        onChange={(e) => setMin(e.target.value)}
      />
      <input
        type="number"
        placeholder="Giá max"
        value={max}
        onChange={(e) => setMax(e.target.value)}
      />
      <button
        onClick={handleFilter}
      >
        Lọc
      </button>
    </div>
  );
}
export default FilterBar;
