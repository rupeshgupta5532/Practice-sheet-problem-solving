import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Cart/Checkout";
import Home from "./components/Layout/Home";
import MyOrders from "./components/Orders/MyOrders";
import ProductDetails from "./components/Products/ProductDetails";
import Products from "./components/Products/Products";

function App() {
  return (
    <Router>
      <Home>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/product/:productId" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<MyOrders />} />
        </Routes>
      </Home>
    </Router>
  );
}

export default App;
