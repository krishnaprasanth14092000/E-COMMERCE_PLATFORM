import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products({ addToCart, user }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading products...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div className="products-container">
      <div className="products-header">
        <h2>Our Products</h2>
        {user?.isAdmin && (
          <Link to="/add-product" className="add-product-btn">
            + Add Product
          </Link>
        )}
      </div>

      <div className="products-grid">
        {products.map(product => (
          <div key={product._id} className="product-card">
            <Link to={`/product/${product._id}`} className="product-link">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <h4 className="product-name">{product.name}</h4>
            </Link>
            
            <div className="product-info">
              <p className="product-price">₹{Number(product.price).toLocaleString()}</p>
              {product.category && <span className="product-category">{product.category}</span>}
            </div>

            {user ? (
              <button 
                onClick={() => {
                  addToCart(product);
                  alert(`${product.name} added to cart!`);
                }} 
                className="add-to-cart-btn"
              >
                🛒 Add to Cart
              </button>
            ) : (
              <Link to="/login" className="login-to-buy">
                Login to Buy
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;