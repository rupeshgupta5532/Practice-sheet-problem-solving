import { Link, NavLink } from "react-router-dom";
import { useCartStore } from "../../store/useCartStore";

const Header = () => {
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  const navLinkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${
      isActive
        ? "bg-blue-50 text-blue-700"
        : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
    }`;

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          className="rounded-md text-xl font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          to="/"
        >
          Product Catalog
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-2 sm:gap-3"
        >
          <NavLink className={navLinkClass} to="/" end>
            Products
          </NavLink>
          <NavLink className={navLinkClass} to="/orders">
            My Orders
          </NavLink>
          <NavLink className={navLinkClass} to="/cart">
            Cart
            <span className="ml-1.5 inline-flex min-w-6 items-center justify-center rounded-full bg-blue-700 px-2 py-0.5 text-xs font-semibold text-white">
              {totalItems}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
