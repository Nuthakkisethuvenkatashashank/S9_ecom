import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Payment() {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    paymentMethod: "card"
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let data = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(data);
    let sum = 0;
    data.forEach(item => sum += item.price);
    setTotal(sum);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handlePayment = (e) => {
    e.preventDefault();

    // Validate form
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.zipCode) {
      alert("Please fill all fields");
      return;
    }

    // Simulate payment processing
    const orderNum = "ORD" + Date.now();
    setOrderNumber(orderNum);
    setOrderPlaced(true);

    // Clear cart after successful payment
    setTimeout(() => {
      localStorage.removeItem("cart");
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="payment-container">
        <header className="header">
          <h1 className="logo">⚡ ECart</h1>
          <Link to="/" className="cart-btn">🏠 Home</Link>
        </header>

        <div className="order-success">
          <div className="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for your purchase</p>
          <div className="order-details">
            <p><strong>Order Number:</strong> {orderNumber}</p>
            <p><strong>Total Amount:</strong> ₹{total}</p>
            <p><strong>Name:</strong> {formData.fullName}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Delivery Address:</strong> {formData.address}, {formData.city} - {formData.zipCode}</p>
          </div>
          <p className="delivery-text">Your order will be delivered within 3-5 business days</p>
          <Link to="/" className="continue-btn">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <header className="header">
        <h1 className="logo">⚡ ECart</h1>
        <Link to="/cart" className="cart-btn">⬅ Back to Cart</Link>
      </header>

      <h2 className="page-title">Payment & Checkout</h2>

      <div className="payment-content">
        <div className="payment-form-section">
          <form className="payment-form" onSubmit={handlePayment}>
            <div className="form-group">
              <h3>Delivery Information</h3>
              
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />
              
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
              
              <textarea
                name="address"
                placeholder="Street Address"
                value={formData.address}
                onChange={handleInputChange}
                required
              />
              
              <div className="form-row">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="text"
                  name="zipCode"
                  placeholder="Zip Code"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <h3>Payment Method</h3>
              
              <div className="payment-methods">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === "card"}
                    onChange={handleInputChange}
                  />
                  <span>💳 Credit/Debit Card</span>
                </label>
                
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === "upi"}
                    onChange={handleInputChange}
                  />
                  <span>📱 UPI Payment</span>
                </label>
                
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="wallet"
                    checked={formData.paymentMethod === "wallet"}
                    onChange={handleInputChange}
                  />
                  <span>👛 Digital Wallet</span>
                </label>
                
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleInputChange}
                  />
                  <span>🚚 Cash on Delivery</span>
                </label>
              </div>
            </div>

            <button type="submit" className="pay-btn">Pay ₹{total}</button>
          </form>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cartItems.map((item, index) => (
              <div key={index} className="summary-item">
                <span>{item.name}</span>
                <span>₹{item.price}</span>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <strong>Total Amount</strong>
            <strong className="amount">₹{total}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
