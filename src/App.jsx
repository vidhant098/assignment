import { useEffect, useState } from "react";

const PAGE_SIZE = 5;

export default function App() {
  const [products, setProducts] = useState([]);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [page, setPage] = useState(1);
  const [form, setForm] = useState({
    id: null,
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });
  const [errors, setErrors] = useState({});

  // 🔹 Debounce search (500ms)
  useEffect(() => {
    const t = setTimeout(() => {
      setFiltered(
        products.filter(p =>
          p.name.toLowerCase().includes(search.toLowerCase())
        )
      );
      setPage(1);
    }, 500);
    return () => clearTimeout(t);
  }, [search, products]);

  const validate = () => {
    const e = {};
    if (!form.name) e.name = "Name required";
    if (!form.price) e.price = "Price required";
    if (!form.category) e.category = "Category required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;

    if (form.id) {
      setProducts(p => p.map(x => (x.id === form.id ? form : x)));
    } else {
      setProducts(p => [...p, { ...form, id: Date.now() }]);
    }

    setForm({
      id: null, name: "", price: "", category: "", stock: "", description: ""
    });
  };

  const start = (page - 1) * PAGE_SIZE;
  const paginated = filtered.slice(start, start + PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Product Management</h1>

      {/* Search + Toggle */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          className="border p-2 rounded w-full"
          placeholder="Search product..."
          onChange={e => setSearch(e.target.value)}
        />
        <div className="flex gap-2">
          <button
            onClick={() => setView("list")}
            className={`px-4 py-2 rounded ${view === "list" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          >
            List
          </button>
          <button
            onClick={() => setView("grid")}
            className={`px-4 py-2 rounded ${view === "grid" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          >
            Grid
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="bg-gray-100 p-4 rounded mb-6">
        <h2 className="font-semibold mb-2">{form.id ? "Edit" : "Add"} Product</h2>

        <div className="grid md:grid-cols-2 gap-3">
          <input className="border p-2 rounded" placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })} />
          <input className="border p-2 rounded" type="number" placeholder="Price"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })} />
          <input className="border p-2 rounded" placeholder="Category"
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })} />
          <input className="border p-2 rounded" type="number" placeholder="Stock"
            value={form.stock}
            onChange={e => setForm({ ...form, stock: e.target.value })} />
        </div>

        <textarea className="border p-2 rounded w-full mt-2"
          placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })} />

        <div className="text-red-500 text-sm">
          {Object.values(errors).map((e, i) => <div key={i}>{e}</div>)}
        </div>

        <button onClick={submit}
          className="mt-3 bg-green-600 text-white px-4 py-2 rounded">
          Save
        </button>
      </div>

      {/* List / Grid */}
      {view === "list" ? (
        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map(p => (
              <tr key={p.id}>
                <td className="border p-2">{p.name}</td>
                <td className="border p-2">₹{p.price}</td>
                <td className="border p-2">
                  <button
                    className="text-blue-600"
                    onClick={() => setForm(p)}>
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {paginated.map(p => (
            <div key={p.id} className="border p-4 rounded shadow">
              <h3 className="font-semibold">{p.name}</h3>
              <p>₹{p.price}</p>
              <button
                className="text-blue-600 mt-2"
                onClick={() => setForm(p)}>
                Edit
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-6">
        <button disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">
          Prev
        </button>
        <span>Page {page}</span>
        <button disabled={page === totalPages}
          onClick={() => setPage(p => p + 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">
          Next
        </button>
      </div>
    </div>
  );
}
