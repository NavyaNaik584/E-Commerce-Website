import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar({
  cartCount,
  wishlistCount,
  search,
  setSearch,
  category,
  setCategory,
}) {
  return (
    <nav className="navbar">
      {/* Logo */}
      <Link to="/" className="logo">
        🛍 ShopEasy
      </Link>

      {/* Search Box */}
      <input
        type="text"
        className="search"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category Dropdown */}
      <select
        className="category-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Accessories">Accessories</option>
        <option value="Watches">Watches</option>
      </select>

      {/* Navigation */}
      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/wishlist" className="wishlist">
          ❤️ Wishlist ({wishlistCount})
        </Link>

        <Link to="/cart" className="cart-btn">
          🛒 Cart ({cartCount})
        </Link>

        <Link to="/checkout" className="checkout-btn">
          Checkout
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;