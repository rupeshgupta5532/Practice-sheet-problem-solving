import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Cart from "./components/Cart/Cart";
import Home from "./components/Layout/Home";
import ProductDetails from "./components/Products/ProductDetails";
import Proudcts from "./components/Products/Proudcts";
import { CartProvider } from "./context/CartProvider";

function App() {
  return (
    <Router>
      <CartProvider>
        <Routes>
          <Route
            path="/"
            element={
              <Home>
                <Proudcts />
              </Home>
            }
          />
          <Route
            path="/product/:productId"
            element={
              <Home>
                <ProductDetails />
              </Home>
            }
          />
          <Route
            path="/cart"
            element={
              <Home>
                <Cart />
              </Home>
            }
          />
        </Routes>
      </CartProvider>
    </Router>
  );
}

export default App;
