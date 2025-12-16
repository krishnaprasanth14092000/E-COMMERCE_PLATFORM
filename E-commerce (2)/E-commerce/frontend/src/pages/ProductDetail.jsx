import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetail({ addToCart, user }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error('Product not found');
        }
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;
  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-detail-container">
      <div className="product-detail-card">
        <img src={product.image} alt={product.name} className="product-detail-image" />
        <div className="product-detail-info">
          <h2>{product.name}</h2>
          <p className="product-description">{product.description}</p>
          <p className="product-detail-price">₹{Number(product.price).toLocaleString()}</p>
          {product.category && <span className="product-category">{product.category}</span>}
          
          <div className="product-actions">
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
          
          <Link to="/products" className="back-link">← Back to Products</Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;