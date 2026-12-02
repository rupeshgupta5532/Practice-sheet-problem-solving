import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../../services/api";
import { useCartStore } from "../../store/useCartStore";


const Products = () => {
  const addToCart = useCartStore((state) => state.addToCart);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [addedMessage, setAddedMessage] = useState("");

  const {
    data: products = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const categories = [...new Set(products.map((product) => product.category))];
  const searchTerm = search.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm);
    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedMessage(`Added "${product.title}" to cart.`);
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
  };

  if (isLoading) {
    return (
      <div role="status" className="py-12 text-center text-gray-700">
        Loading products...
      </div>
    );
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800"
      >
        {error instanceof Error ? error.message : "Failed to load products."}
      </div>
    );
  }

  return (
    <section aria-labelledby="catalog-heading" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 id="catalog-heading" className="text-2xl font-bold text-gray-900">
          Products
        </h1>
        {addedMessage && (
          <p
            role="status"
            aria-live="polite"
            className="rounded-md bg-green-50 px-3 py-1.5 text-sm font-medium text-green-800"
          >
            {addedMessage}
          </p>
        )}
      </div>

      <div className="grid gap-4 rounded-lg border border-gray-200 bg-white p-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="product-search"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Search by name
          </label>
          <input
            id="product-search"
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div>
          <label
            htmlFor="category-filter"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Category
          </label>
          <select
            id="category-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="All">All categories</option>
            {categories.map((productCategory) => (
              <option key={productCategory} value={productCategory}>
                {productCategory}
              </option>
            ))}
          </select>
        </div>

      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            >
              <Link
                to={`/product/${product.id}`}
                className="group flex flex-1 flex-col rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
              >
                <div className="mb-4 flex h-48 items-center justify-center rounded-md bg-white p-2">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-44 object-contain"
                  />
                </div>
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-600">
                  {product.category}
                </p>
                <h2 className="mb-2 text-base font-semibold text-gray-900 group-hover:text-blue-700">
                  {product.title}
                </h2>
                <p className="mb-3 line-clamp-2 text-sm text-gray-600">
                  {product.description}
                </p>
              </Link>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 pt-3">
                <div>
                  <p className="text-lg font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </p>
                  {product.rating && (
                    <p className="text-xs text-gray-600">
                      Rating: {product.rating.rate} / 5 ({product.rating.count})
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                  className="rounded-md bg-blue-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
          <p className="mb-3 text-gray-700">
            No products match your current search or filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
};

export default Products;
