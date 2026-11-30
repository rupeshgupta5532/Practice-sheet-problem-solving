import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../../context/useCart";

const ProductDetails = () => {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const [result, setResult] = useState({
    productId: null,
    product: null,
    loading: true,
    error: "",
  });

  useEffect(() => {

    fetch(`https://fakestoreapi.com/products/${productId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load product (${response.status})`);
        }
        return response.json();
      })
      .then((product) =>
        setResult({ productId, product, loading: false, error: "" })
      )
      .catch((fetchError) => {
        if (fetchError instanceof Error && fetchError.name === "AbortError") {
          return;
        }

        setResult({
          productId,
          product: null,
          loading: false,
          error:
            fetchError instanceof Error
              ? fetchError.message
              : "Failed to load product.",
        });
      });

  }, [productId]);

  const loading = result.productId !== productId || result.loading;

  if (loading) {
    return <p>Loading product...</p>;
  }

  if (result.error) {
    return (
      <main>
        <p role="alert">{result.error}</p>
        <Link className="btn btn-ghost" to="/">
          Back to products
        </Link>
      </main>
    );
  }

  if (!result.product) {
    return <p>Product not found.</p>;
  }

  const { product } = result;

  return (
    <main className="grid gap-8 md:grid-cols-2">
      <figure className="rounded-box bg-white p-8">
        <img
          className="mx-auto max-h-96 object-contain"
          src={product.image}
          alt={product.title}
        />
      </figure>
      <section className="space-y-4">
        <p className="uppercase text-sm opacity-70">{product.category}</p>
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p>{product.description}</p>
        <p className="text-2xl font-semibold">${product.price.toFixed(2)}</p>
        {product.rating && (
          <p>
            Rating: {product.rating.rate} / 5 ({product.rating.count} reviews)
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => addToCart(product)}
          >
            Add to cart
          </button>
          <Link className="btn btn-ghost" to="/">
            Back to products
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ProductDetails;
