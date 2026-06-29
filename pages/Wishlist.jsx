import "./Wishlist.css";

function Wishlist({ wishlist, removeFromWishlist }) {
  return (
    <div className="wishlist-container">
      <h1>❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <h2>Your Wishlist is Empty</h2>
      ) : (
        wishlist.map((product) => (
          <div className="wishlist-item" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
            />

            <div className="wishlist-details">
              <h3>{product.name}</h3>

              <p>₹ {product.price}</p>

              <button
                onClick={() =>
                  removeFromWishlist(product.id)
                }
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;