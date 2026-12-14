import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { subtotal, items } = useCart();
  const [placed, setPlaced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPlaced(true); // static demo: no real order is sent
  };

  if (placed)
    return (
      <div className="container section center">
        <h2>🎉 Order placed!</h2>
        <p>This is a static demo, so no real order was created.</p>
      </div>
    );

  return (
    <div className="container section">
      <h2 className="section-title">Checkout</h2>
      <div className="cart-layout">
        <form className="form-card" onSubmit={handleSubmit}>
          <h3>Shipping Details</h3>
          <div className="form-row">
            <input placeholder="First name" required />
            <input placeholder="Last name" required />
          </div>
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Phone" required />
          <input placeholder="Address" required />
          <div className="form-row">
            <input placeholder="City" required />
            <input placeholder="PIN / ZIP code" required />
          </div>

          <h3>Payment Method</h3>
          <label className="radio"><input type="radio" name="pay" defaultChecked /> Cash on Delivery</label>
          <label className="radio"><input type="radio" name="pay" /> Credit / Debit Card</label>
          <label className="radio"><input type="radio" name="pay" /> UPI</label>

          <button className="btn btn-block" type="submit">Place Order</button>
        </form>

        <aside className="summary">
          <h3>Your Order</h3>
          {items.length === 0 && <p>No items in cart.</p>}
          {items.map((i) => (
            <div className="row" key={i.id}>
              <span>{i.name} × {i.qty}</span>
              <span>${(i.price * i.qty).toFixed(2)}</span>
            </div>
          ))}
          <hr />
          <div className="row total"><span>Total</span><span>${subtotal.toFixed(2)}</span></div>
        </aside>
      </div>
    </div>
  );
}