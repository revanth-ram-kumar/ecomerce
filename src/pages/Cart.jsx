import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const shipping = items.length ? 5 : 0;

  if (!items.length)
    return (
      <div className="container section center">
        <h2>Your cart is empty</h2>
        <Link to="/" className="btn">Continue Shopping</Link>
      </div>
    );

  return (
    <div className="container section">
      <h2 className="section-title">Shopping Cart</h2>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)}</p>
                <div className="qty-controls">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
              </div>
              <div className="cart-right">
                <strong>${(item.price * item.qty).toFixed(2)}</strong>
                <button className="link-btn" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <aside className="summary">
          <h3>Order Summary</h3>
          <div className="row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="row"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
          <hr />
          <div className="row total"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div>
          <Link to="/checkout" className="btn btn-block">Proceed to Checkout</Link>
        </aside>
      </div>
    </div>
  );
}