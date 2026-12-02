import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchProductById } from "../../services/api";
import { useCartStore } from "../../store/useCartStore";

const ProductDetails = () => {
  const { productId } = useParams();
  const addToCart = useCartStore((state) => state.addToCart);
  const [addedMessage, setAddedMessage] = useState("");

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => fetchProductById(productId),
  });

  if (isLoading) {
    return (
      <div role="status" className="py-12 text-center text-gray-700">
        Loading product...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">
          Unable to load product
        </h1>
        
        <Link
          className="inline-block rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          to="/"
        >
          Back to products
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Product not found</h1>
        <p className="text-gray-600">
          The product you are looking doesn't exist.
        </p>
        <Link
          className="inline-block rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          to="/"
        >
          Back to products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAddedMessage("Added to cart.");
  };

  return (
    <div className="space-y-6">
      <Link
        className="inline-block rounded-md text-sm font-medium text-blue-700 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
        to="/"
      >
        &larr; Back to products
      </Link>

      <div className="grid gap-8 rounded-lg border border-gray-200 bg-white p-6 md:grid-cols-2">
        <figure className="flex items-center justify-center rounded-md bg-white p-6">
          <img
            className="max-h-96 object-contain"
            src={product.image}
            alt={product.title}
          />
        </figure>

        <section className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
            {product.category}
          </p>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {product.title}
          </h1>
          <p className="leading-relaxed text-gray-700">{product.description}</p>
          <p className="text-2xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              className="rounded-md bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
              type="button"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
            <Link
              className="rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
              to="/cart"
            >
              View Cart
            </Link>
          </div>

          {addedMessage && (
            <p
              role="status"
              aria-live="polite"
              className="text-sm font-medium text-green-800"
            >
              {addedMessage}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProductDetails;
