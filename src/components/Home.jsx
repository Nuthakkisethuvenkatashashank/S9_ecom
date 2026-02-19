import { Link } from "react-router-dom";

function Home({ onLogout }) {
  const handleLogout = () => {
    onLogout();
  };

  const userEmail = localStorage.getItem("userEmail");

  return (
    <div>
      <header className="header">
        <h1 className="logo">⚡ ECart</h1>
        <div className="header-right">
          <span className="user-email">{userEmail}</span>
          <Link to="/cart" className="cart-btn">🛒 Cart</Link>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </header>

      <section className="hero">
        <img src="https://images.pexels.com/photos/4195325/pexels-photo-4195325.jpeg" alt="Shopping" className="hero-bg" />
        <div className="hero-content">
          <h2>Discover</h2>
          <h1>Smart Shopping</h1>
          <p>Best deals on mobiles, fridges and gadgets</p>
          <Link to="/products" className="shop-btn">Shop Now</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
