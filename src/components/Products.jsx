import { Link } from "react-router-dom";
import { useState } from "react";

function Products() {
  const [notification, setNotification] = useState({ show: false, message: "", itemName: "" });

  const products = [
    { name: "Mobile Phone", price: 15000, image: "https://images.pexels.com/photos/29020349/pexels-photo-29020349.jpeg?_gl=1*9p5au8*_ga*NzU0NzI3MTIzLjE3NTcyMTcwMjI.*_ga_8JE65Q40S6*czE3NjkzMjYyMTUkbzckZzEkdDE3NjkzMjYzMjUkajEzJGwwJGgw" },
    { name: "Refrigerator", price: 25000, image: "https://images.pexels.com/photos/9395976/pexels-photo-9395976.jpeg?_gl=1*wgv64p*_ga*NzU0NzI3MTIzLjE3NTcyMTcwMjI.*_ga_8JE65Q40S6*czE3NjkzMjYyMTUkbzckZzEkdDE3NjkzMjY1MjYkajIyJGwwJGgw" },
    { name: "Laptop", price: 45000, image: "https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?_gl=1*1vfpw14*_ga*NzU0NzI3MTIzLjE3NTcyMTcwMjI.*_ga_8JE65Q40S6*czE3NjkzMjYyMTUkbzckZzEkdDE3NjkzMjY4NTQkajE4JGwwJGgw" },
    { name: "Headphones", price: 2000, image: "https://images.pexels.com/photos/14935011/pexels-photo-14935011.jpeg?_gl=1*101gepx*_ga*NzU0NzI3MTIzLjE3NTcyMTcwMjI.*_ga_8JE65Q40S6*czE3NjkzMjYyMTUkbzckZzEkdDE3NjkzMjcwMjMkajM1JGwwJGgw" },
    { name: "Smart TV 55in", price: 35000, image: "https://images.pexels.com/photos/5202925/pexels-photo-5202925.jpeg?_gl=1*8kh547*_ga*NzU0NzI3MTIzLjE3NTcyMTcwMjI.*_ga_8JE65Q40S6*czE3NjkzMjYyMTUkbzckZzEkdDE3NjkzMjc1NDEkajIwJGwwJGgw" },
    { name: "Smartwatch", price: 8000, image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg" },
    { name: "Tablet", price: 20000, image: "https://images.pexels.com/photos/8533349/pexels-photo-8533349.jpeg?_gl=1*37sxwo*_ga*NzU0NzI3MTIzLjE3NTcyMTcwMjI.*_ga_8JE65Q40S6*czE3NjkzNDg4MTgkbzgkZzEkdDE3NjkzNDg4NTIkajI2JGwwJGgw" },
    { name: "Digital Camera", price: 30000, image: "https://images.pexels.com/photos/3802602/pexels-photo-3802602.jpeg?_gl=1*4vd0vl*_ga*NzU0NzI3MTIzLjE3NTcyMTcwMjI.*_ga_8JE65Q40S6*czE3NjkzNDg4MTgkbzgkZzEkdDE3NjkzNDg5NDkkajMxJGwwJGgw" },
    { name: "Bluetooth Speaker", price: 3500, image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg" },
    { name: "Air Conditioner", price: 28000, image: "https://i0.wp.com/acs-installations.co.uk/wp-content/uploads/2022/03/Air-vs-water-cooled-ac-2-1024x536.png" },
    { name: "Microwave Oven", price: 8500, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAFQHN8DisNPiK8n24DqbhTYZX_qbIttG-Tg&s" },
    { name: "Washing Machine", price: 22000, image: "https://rukminim2.flixcart.com/image/480/640/xif0q/washing-machine-new/j/b/h/10-565-fl-wm-fhp1410z7p-5-260-600-45-lg-850-original-imaghyefph5pfrus.jpeg?q=90" },
    { name: "Gaming Console", price: 40000, image: "https://in.store.asus.com/media/catalog/product/a/l/ally_x_black_01_1.png?quality=80&bg-color=255,255,255&fit=bounds&height=800&width=800&canvas=800:800" },
    { name: "Keyboard & Mouse", price: 3000, image: "https://i5.walmartimages.com/asr/4583b1d8-766d-44d5-af7c-00dbab138901.faa0b2570902144e944e33b2ac1884e5.jpeg" },
    { name: "Monitor 27in", price: 15000, image: "https://m.media-amazon.com/images/I/71-4q2Qn2BL._AC_UF1000,1000_QL80_.jpg" }
  ];

  function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ id: Date.now(), name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // Show popup notification
    setNotification({ show: true, message: `${name} added to cart!`, itemName: name });
    setTimeout(() => {
      setNotification({ show: false, message: "", itemName: "" });
    }, 2500);
  }

  return (
    <div className="products-container">
      <header className="header">
        <h1 className="logo">⚡ ECart</h1>
        <Link to="/cart" className="cart-btn">🛒 Cart</Link>
      </header>

      <h2 className="page-title">Electronic Items</h2>
      
      {notification.show && (
        <div className="popup-notification">
          <div className="notification-content">
            <span className="notification-icon">✓</span>
            <p>{notification.message}</p>
          </div>
        </div>
      )}

      <div className="products">
        {products.map((product, index) => (
          <div className="card" key={index}>
            <img src={product.image} alt={product.name} className="product-image" />
            <h3>{product.name}</h3>
            <p className="price">₹{product.price}</p>
            <button onClick={() => addToCart(product.name, product.price)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
