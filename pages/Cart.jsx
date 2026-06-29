import "./Cart.css";

function Cart({ cart, setCart }) {

  function increaseQuantity(id) {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCart(updatedCart);
  }

  function decreaseQuantity(id) {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  }

  function removeItem(id) {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);
  }

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((product) => (
            <div className="cart-item" key={product.id}>

              <img
                src={product.image}
                alt={product.name}
              />

              <div className="cart-details">

                <h3>{product.name}</h3>

                <p>Price : ₹ {product.price}</p>

                <div className="quantity">

                  <button onClick={() => decreaseQuantity(product.id)}>
                    -
                  </button>

                  <span>{product.quantity}</span>

                  <button onClick={() => increaseQuantity(product.id)}>
                    +
                  </button>

                </div>

                <p>
                  Total : ₹ {product.price * product.quantity}
                </p>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(product.id)}
                >
                  Remove
                </button>

              </div>

            </div>
          ))}

          <hr />

          <h2>Grand Total : ₹ {totalPrice}</h2>
        </>
      )}
    </div>
  );
}

export default Cart;