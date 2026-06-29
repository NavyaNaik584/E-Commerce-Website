import "./ProductDetails.css";
import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="details">

      <img
        src={product.image}
        alt={product.name}
      />

      <div>

        <h1>{product.name}</h1>

        <h2>₹ {product.price}</h2>

        <p>
          This is a premium quality product available at the best price.
        </p>

        <button>Add To Cart</button>

      </div>

    </div>
  );
}

export default ProductDetails;