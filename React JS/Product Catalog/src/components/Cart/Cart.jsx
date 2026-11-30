import { Link } from "react-router-dom";
import { useCart } from "../../context/useCart";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, totalItems } = useCart();
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main>
      <h1 className="mb-6 text-3xl font-bold">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="space-y-4">
          <p>Your cart is empty.</p>
          <Link className="btn btn-primary" to="/">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_20rem]">
          <section className="space-y-4" aria-label="Cart items">
            {items.map((item) => (
              <article
                key={item.id}
                className="card card-side bg-base-100 shadow-sm"
              >
                <figure className="w-32 shrink-0 bg-white p-3">
                  <img
                    className="h-28 w-full object-contain"
                    src={item.image}
                    alt={item.title}
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{item.title}</h2>
                  <p>{item.price} each</p>
                  <div className="flex items-center gap-3">
                    <button
                      className="btn btn-sm"
                      type="button"
                      aria-label={`Decrease quantity of ${item.title}`}
                      disabled={item.quantity === 1}
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                    >
                      -
                    </button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button
                      className="btn btn-sm"
                      type="button"
                      aria-label={`Increase quantity of ${item.title}`}
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                    <button
                      className="btn btn-ghost btn-sm text-error"
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                  <p className="font-semibold">
                    Item total: ${(item.price * item.quantity)}
                  </p>
                </div>
              </article>
            ))}
          </section>

          <aside className="card h-fit bg-base-100 p-6 shadow-sm">
            <h2 className="card-title">Order summary</h2>
            <p>Items: {totalItems}</p>
            <p className="text-xl font-bold">Subtotal: ${subtotal}</p>
          </aside>
        </div>
      )}
    </main>
  );
};

export default Cart;
