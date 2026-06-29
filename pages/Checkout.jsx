import "./Checkout.css";
import { useNavigate } from "react-router-dom";

function Checkout({ cart }) {
  const navigate = useNavigate();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const gst = subtotal * 0.18;

  const delivery = subtotal > 0 ? 100 : 0;

  const grandTotal = subtotal + gst + delivery;

  function placeOrder() {
    navigate("/success");
  }

  return (
    <div className="checkout-container">
      <div className="checkout-box">
        <h1>Checkout</h1>

        <hr />

        {cart.length === 0 ? (
          <h3>Your Cart is Empty</h3>
        ) : (
          <>
            {cart.map((item) => (
              <div className="row" key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹ {item.price * item.quantity}
                </span>
              </div>
            ))}

            <hr />

            <div className="row">
              <span>Subtotal</span>
              <span>₹ {subtotal.toFixed(2)}</span>
            </div>

            <div className="row">
              <span>GST (18%)</span>
              <span>₹ {gst.toFixed(2)}</span>
            </div>

            <div className="row">
              <span>Delivery</span>
              <span>₹ {delivery}</span>
            </div>

            <hr />

            <div className="row total">
              <span>Grand Total</span>
              <span>₹ {grandTotal.toFixed(2)}</span>
            </div>

            <button
              className="place-order"
              onClick={placeOrder}
            >
              Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Checkout;