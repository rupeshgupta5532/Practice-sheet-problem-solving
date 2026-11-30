import { Link } from "react-router-dom";
import { useCart } from "../../context/useCart";

const Header = () => {
  const { totalItems } = useCart();

  return (
    <header className="navbar mb-6 bg-base-100 shadow-sm flex-row">
      <div className="flex-1">
        <Link className="btn btn-ghost text-xl" to="/">
          Product Catalog
        </Link>
      </div>
      <nav>
        <Link className="btn btn-ghost" to="/cart">
          Cart <span className="badge badge-primary">{totalItems}</span>
        </Link>
      </nav>
    </header>
  );
};

export default Header;
