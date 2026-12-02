import { Link } from "react-router-dom";
import { useCartStore } from "../../store/useCartStore";

const Cart = () => {
  const items = useCartStore((state) => state.items);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section aria-labelledby="cart-heading" className="space-y-6">
      <h1 id="cart-heading" className="text-2xl font-bold text-gray-900">
        Shopping Cart
      </h1>

      {items.length === 0 ? (
        <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-8 text-center">
          <p className="text-gray-700">Your cart is empty.</p>
          <Link
            className="inline-block rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            to="/"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-4" aria-label="Cart items">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-md bg-white p-2">
                  <img
                    className="h-20 w-full object-contain"
                    src={item.image}
                    alt={item.title}
                  />
                </div>

                <div className="flex-1 space-y-2">
                  <h2 className="text-base font-semibold text-gray-900">
                    <Link
                      to={`/product/${item.id}`}
                      className="rounded hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      {item.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-gray-600">
                    ${item.price.toFixed(2)} each
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <div className="inline-flex items-center rounded-md border border-gray-300">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.title}`}
                        disabled={item.quantity <= 1}
                        onClick={() => decreaseQuantity(item.id)}
                        className="px-3 py-1 text-sm font-medium text-gray-800 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      >
                        -
                      </button>
                      <span
                        aria-live="polite"
                        className="min-w-8 text-center text-sm font-medium text-gray-900"
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.title}`}
                        onClick={() => increaseQuantity(item.id)}
                        className="px-3 py-1 text-sm font-medium text-gray-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="rounded-md px-2.5 py-1 text-sm font-medium text-red-700 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <p className="text-base font-bold text-gray-900 sm:text-right">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </article>
            ))}
          </div>

          <aside className="h-fit space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Order summary</h2>
            <div className="space-y-2 border-b border-gray-200 pb-4 text-sm text-gray-700">
              <div className="flex justify-between">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-gray-900">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="block w-full rounded-md bg-blue-700 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            >
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Cart;
