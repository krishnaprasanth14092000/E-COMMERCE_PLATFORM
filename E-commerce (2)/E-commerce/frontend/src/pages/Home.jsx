import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to TechShop</h1>
          <p>Your one-stop destination for premium electronics and accessories</p>
          <Link to="/products" className="cta-button">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card">
            <h3>🚚 Free Shipping</h3>
            <p>Free delivery on orders above ₹999</p>
          </div>
          <div className="feature-card">
            <h3>🔒 Secure Payment</h3>
            <p>100% secure payment gateway</p>
          </div>
          <div className="feature-card">
            <h3>📞 24/7 Support</h3>
            <p>Round the clock customer support</p>
          </div>
          <div className="feature-card">
            <h3>↩️ Easy Returns</h3>
            <p>30-day hassle-free returns</p>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          <div className="category-card">
            <h3>Electronics</h3>
            <p>Latest gadgets and devices</p>
          </div>
          <div className="category-card">
            <h3>Accessories</h3>
            <p>Essential tech accessories</p>
          </div>
          <div className="category-card">
            <h3>Audio</h3>
            <p>Premium sound experience</p>
          </div>
          <div className="category-card">
            <h3>Storage</h3>
            <p>Reliable storage solutions</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;