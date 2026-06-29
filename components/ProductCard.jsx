import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({
  product,
  addToCart,
  addToWishlist,
}) {
  return (
    <div className="product-card">
      <Link
        to={`/product/${product.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <img src={product.image} alt={product.name} />

        <h3>{product.name}</h3>

        <p className="rating">⭐ {product.rating}</p>

        <h2 className="price">₹ {product.price}</h2>

        <p className="old-price">
          <del>₹ {product.oldPrice}</del>
        </p>

        <p className="stock">{product.stock}</p>
      </Link>

      <div className="buttons">
        <button
          className="wishlist-btn"
          onClick={() => addToWishlist(product)}
        >
          ❤️ Wishlist
        </button>

        <button
          className="cart-btn"
          onClick={() => addToCart(product)}
        >
          🛒 Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;