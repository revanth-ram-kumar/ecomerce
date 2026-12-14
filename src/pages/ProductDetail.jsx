import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product)
    return (
      <div className="container section">
        <h2>Product not found</h2>
        <Link to="/">← Back to shop</Link>
      </div>
    );

  return (
    <div className="container section">
      <Link to="/" className="back">← Back to shop</Link>
      <div className="detail">
        <img src={product.image} alt={product.name} />
        <div className="detail-info">
          <span className="tag">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="rating">⭐ {product.rating} / 5</p>
          <h2 className="price">${product.price.toFixed(2)}</h2>
          <p>{product.description}</p>

          <div className="qty-row">
            <label>Quantity</label>
            <input type="number" min="1" value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))} />
          </div>

          <button className="btn" onClick={() => addToCart(product, qty)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}