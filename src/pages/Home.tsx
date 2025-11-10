import { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../component_con/ProductCard";
import Pagination from "../component_con/SplitPage";
import SearchBar from "../component_con/Searchingbar";
import FilterBar from "../component_con/FilterBar";

const Home = () => {
  const { state, dispatch } = useContext(ProductContext);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<{ cat: string; min: number; max: number }>({ cat: "", min: 0, max: Infinity });
  const [page, setPage] = useState(1);

  const filtered = state.products.filter((p) => {
    let matchName = p.ten.toLowerCase().includes(search.toLowerCase());
    let matchCat = true;
    let matchPrice = true;

    if (filter.cat) {
      matchCat = p.danhMuc === filter.cat;
    }

    if (p.gia < filter.min || p.gia > filter.max) {
      matchPrice = false;
    }

    if (matchName && matchCat && matchPrice) {
      return true;
    } else {
      return false;
    }
  });

  const pageSize = 6;
  const totalPages = Math.ceil(filtered.length / pageSize);
  const start = (page - 1) * pageSize;
  const displayed = filtered.slice(start, start + pageSize);

  function handleDelete(id: number) {
    // eslint-disable-next-line no-restricted-globals
    const ok = confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (ok) {
      dispatch({ type: "DELETE", payload: id });
    }
  }

  return (
    <div>
      <SearchBar value={search} onChange={setSearch} />
      <FilterBar
        onFilter={(cat, min, max) => {
          setFilter({ cat, min, max });
        }}
      />

      <div>
        {displayed.map((p) => {
          return <ProductCard key={p.id} product={p} onDelete={handleDelete} />;
        })}
      </div>

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      <p>Tổng sản phẩm: {filtered.length}</p>
    </div>
  );
}
export default Home;
