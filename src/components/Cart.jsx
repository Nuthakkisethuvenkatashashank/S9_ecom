import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    let data = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(data);
    let sum = 0;
    data.forEach(item => sum += item.price);
    setTotal(sum);
  };

  const deleteItem = (id) => {
    let data = JSON.parse(localStorage.getItem("cart")) || [];
    data = data.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(data));
    loadCart();
  };

  const getItemCount = (name) => {
    return cartItems.filter(item => item.name === name).length;
  };

  const uniqueItems = [...new Map(cartItems.map(item => [item.name, item])).values()];

  return (
    <div className="cart-container">
      <header className="header">
        <h1 className="logo">⚡ ECart</h1>
        <Link to="/products" className="cart-btn">⬅ Continue Shopping</Link>
      </header>

      <h2 className="page-title">Your Cart</h2>

      <div id="cartItems" className="cart-items">
        {cartItems.length === 0 && <p className="empty-cart">Your cart is empty</p>}

        {uniqueItems.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="item-info">
              <h4>{item.name}</h4>
              <p className="item-price">₹{item.price} each</p>
              <p className="quantity">Qty: {getItemCount(item.name)}</p>
            </div>
            <div className="item-total">
              <p>₹{item.price * getItemCount(item.name)}</p>
              <button className="delete-btn" onClick={() => deleteItem(item.id)}>Delete</button>
            </div>
          </div>
        ))}

        {cartItems.length > 0 && (
          <div className="checkout-section">
            <h3 className="total">Total: ₹{total}</h3>
            <Link to="/payment" className="checkout-btn">Proceed to Payment</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
