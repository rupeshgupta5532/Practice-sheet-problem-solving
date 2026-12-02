import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchOrders, fetchProducts } from "../../services/api";

const MyOrders = () => {
  const {
    data: orders = [],
  } = useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders,
  });

  const { data: products = []} = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const productMap = new Map(products.map((product) => [product.id, product]));

  return (
    <section aria-labelledby="orders-heading" className="space-y-6">
      <h1 id="orders-heading" className="text-2xl font-bold text-gray-900">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-8 text-center">
          <p className="text-gray-700">You have no orders yet.</p>
          <Link
            to="/"
            className="inline-block rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const orderTotal = order.products.reduce((sum, item) => {
              const product = productMap.get(item.productId);
              return sum + (product ? product.price * item.quantity : 0);
            }, 0);

            return (
              <article
                key={order.id}
                className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
                  <div>
                    <h2 className="text-base font-bold text-gray-900">
                      Order #{order.id}
                    </h2>
                    <p className="text-xs text-gray-600">
                      Date: {new Date(order.date).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="text-base font-bold text-gray-900">
                    Total: ${orderTotal.toFixed(2)}
                  </p>
                </div>

                <ul className="divide-y divide-gray-100">
                  {order.products.map((item) => {
                    const product = productMap.get(item.productId);
                    return (
                      <li
                        key={item.productId}
                        className="flex items-center justify-between gap-4 py-3"
                      >
                        <div className="flex items-center gap-3">
                          {product ? (
                            <>
                              <img
                                src={product.image}
                                alt={product.title}
                                className="h-12 w-12 shrink-0 rounded bg-white object-contain p-1"
                              />
                              <div>
                                <Link
                                  to={`/product/${product.id}`}
                                  className="text-sm font-medium text-gray-900 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                >
                                  {product.title}
                                </Link>
                                <p className="text-xs text-gray-600">
                                  Qty: {item.quantity} &times; $
                                  {product.price.toFixed(2)}
                                </p>
                              </div>
                            </>
                          ) : (
                            <p className="text-sm text-gray-700">
                              Product #{item.productId} (Qty: {item.quantity})
                            </p>
                          )}
                        </div>
                        {product && (
                          <p className="shrink-0 text-sm font-semibold text-gray-900">
                            ${(product.price * item.quantity).toFixed(2)}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default MyOrders;
