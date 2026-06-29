import { Link } from "react-router-dom";
import "./OrderSuccess.css";

function OrderSuccess() {
  return (
    <div className="success-container">
      <h1>✅ Order Placed Successfully</h1>

      <h3>Thank You For Shopping With ShopEasy</h3>

      <p>Your order has been placed successfully.</p>

      <Link to="/">
        <button className="continue-btn">
          Continue Shopping
        </button>
      </Link>
    </div>
  );
}

export default OrderSuccess;