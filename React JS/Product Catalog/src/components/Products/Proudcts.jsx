import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/useCart";

const Proudcts = () => {
    const { addToCart } = useCart();
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    useEffect(() => {
      fetch("https://fakestoreapi.com/products")
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Failed to load products (${response.status})`);
          }
          return response.json();
        })
        .then((data) => setProducts(data))
        
    }, []);

    const categories = [...new Set(products.map((product) => product.category))];
    const searchTerm = search.trim().toLowerCase();
    const filteredProducts = products.filter((product) => {
      const matchesSearch = [
        product.title,
      ].some((value) => value.toLowerCase().includes(searchTerm));
      const matchesCategory = category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

  return (
    <div>
      <label className="input">
        <svg
          className="h-[1em] opacity-50"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <g
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2.5"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </g>
        </svg>
        <input
          type="search"
          placeholder="Search products"
          aria-label="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <select
        className="select"
        aria-label="Filter products by category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All categories</option>
        {categories.map((productCategory) => (
          <option key={productCategory} value={productCategory}>
            {productCategory}
          </option>
        ))}
      </select>

      <div className="max-w-96 flex-row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
              <div key={product.id} className="card bg-base-100 w-96 shadow-sm">
                <Link to={`/product/${product.id}`}>
                    <figure>
                    <img src={product.image} alt={product.title} />
                    </figure>
                    <div className="card-body">
                    <h2 className="card-title">{product.title}</h2>
                    <h2 className="card-title">{product.category}</h2>
                    <p>{product.description}</p>
                    </div>
                </Link>
                  <div className="card-actions justify-between">
                    <button
                      className="btn btn-primary"
                      type="button"
                      onClick={() => addToCart(product)}
                    >
                      Add to cart
                    </button>
                  </div>
              </div>
          ))
        ) : (
          <p>No products Found</p>
        )}
      </div>
    </div>
  );
}

export default Proudcts
