const BASE_URL = "https://fakestoreapi.com";

export async function fetchProducts() {
  const response = await fetch(`${BASE_URL}/products`);
  if (!response.ok) {
    throw new Error(`Failed to load products (${response.status})`);
  }
  return response.json();
}

export async function fetchProductById(productId) {
  const response = await fetch(`${BASE_URL}/products/${productId}`);
  if (!response.ok) {
    throw new Error(`Failed to load product (${response.status})`);
  }

  const text = await response.text();
  if (!text) {
    return null;
  }

  const data = JSON.parse(text);
  return data && data.id ? data : null;
}

export async function fetchOrders() {
  const response = await fetch(`${BASE_URL}/carts`);
  if (!response.ok) {
    throw new Error(`Failed to load orders (${response.status})`);
  }
  return response.json();
}

export async function createOrder(order) {
  const response = await fetch(`${BASE_URL}/carts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });

  if (!response.ok) {
    throw new Error(`Failed to submit order (${response.status})`);
  }

  return response.json();
}
