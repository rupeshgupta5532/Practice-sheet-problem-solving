import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { createOrder } from "../../services/api";
import { useCartStore } from "../../store/useCartStore";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postalCode: "",
};

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } 

  if (!values.address.trim()) {
    errors.address = "Address is required.";
  }

  if (!values.city.trim()) {
    errors.city = "City is required.";
  }

  return errors;
}

const Checkout = () => {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const orderMutation = useMutation({
    mutationFn: createOrder,
    onSuccess: (createdOrder) => {
      setConfirmedOrder({
        orderId: createdOrder?.id ?? "Confirmed",
        customerName: formValues.fullName.trim(),
        itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
        total: totalPrice,
      });
      clearCart();
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    orderMutation.mutate({
      userId: 1,
      date: new Date().toISOString().split("T")[0],
      products: items.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    });
  };

  if (confirmedOrder) {
    return (
      <section
        aria-labelledby="confirmation-heading"
        className="mx-auto max-w-xl space-y-4 rounded-lg border border-green-200 bg-white p-8 text-center shadow-sm"
      >
        <h1
          id="confirmation-heading"
          className="text-2xl font-bold text-gray-900"
        >
          Order Confirmed
        </h1>
        <p className="text-gray-700">
          Thank you,{" "}
          <span className="font-semibold">{confirmedOrder.customerName}</span>!
          Your order has been placed.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/"
            className="rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          >
            Continue Shopping
          </Link>
          <Link
            to="/orders"
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          >
            View My Orders
          </Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section
        aria-labelledby="checkout-heading"
        className="space-y-4 rounded-lg border border-gray-200 bg-white p-8 text-center"
      >
        <h1 id="checkout-heading" className="text-2xl font-bold text-gray-900">
          Checkout
        </h1>
        <p className="text-gray-700">
          Your cart is empty. Add items before checking out.
        </p>
        <Link
          to="/"
          className="inline-block rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
        >
          Browse products
        </Link>
      </section>
    );
  }

  const fields = [
    {
      name: "fullName",
      label: "Full Name",
      type: "text",
      autoComplete: "name",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      autoComplete: "email",
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "tel",
      autoComplete: "tel",
    },
    {
      name: "address",
      label: "Address",
      type: "text",
      autoComplete: "street-address",
    },
    {
      name: "city",
      label: "City",
      type: "text",
      autoComplete: "address-level2",
    },
    {
      name: "postalCode",
      label: "Postal Code",
      type: "text",
      autoComplete: "postal-code",
    },
  ];

  return (
    <section aria-labelledby="checkout-heading" className="space-y-6">
      <h1 id="checkout-heading" className="text-2xl font-bold text-gray-900">
        Checkout
      </h1>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <form
          noValidate
          onSubmit={handleSubmit}
          className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-gray-900">
            Shipping Details
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => {
              const errorMessage = errors[field.name];
              const errorId = `${field.name}-error`;
              const isFullWidth =
                field.name === "fullName" || field.name === "address";

              return (
                <div
                  key={field.name}
                  className={isFullWidth ? "sm:col-span-2" : ""}
                >
                  <label
                    htmlFor={field.name}
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    value={formValues[field.name]}
                    onChange={handleChange}
                    className={`w-full rounded-md border px-3 py-2 text-sm text-gray-900 focus:outline-none `}
                  />
                  {errorMessage && (
                    <p
                      id={errorId}
                      role="alert"
                      className="mt-1 text-xs font-medium text-red-700"
                    >
                      {errorMessage}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={orderMutation.isPending}
              className="w-full rounded-md bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 sm:w-auto"
            >
              {orderMutation.isPending ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </form>

        <aside className="h-fit space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
          <ul className="divide-y divide-gray-200 text-sm">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-2 py-2">
                <span className="text-gray-700">
                  {item.title} &times; {item.quantity}
                </span>
                <span className="shrink-0 font-medium text-gray-900">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-bold text-gray-900">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Checkout;
