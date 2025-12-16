// import { useState, useEffect } from "react";

// function Cart() {
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
//     setCartItems(savedCart);
//   }, []);

//   const handleRemove = (productId) => {
//     const updatedCart = cartItems.filter(item => item._id !== productId);
//     setCartItems(updatedCart);
//     localStorage.setItem("cart", JSON.stringify(updatedCart));
//   };

//   if (cartItems.length === 0) {
//     return <div><h2>Your Cart is Empty!</h2></div>;
//   }

//   return (
//     <div>
//       <h1>Your Cart</h1>
//       {cartItems.map(item => (
//         <div key={item._id}>
//           <img src={item.image} alt={item.name} />
//           <h3>{item.name}</h3>
//           <p>₹{item.price}</p>
//           <button onClick={() => handleRemove(item._id)}>Remove</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Cart;





function Cart({ cart, removeFromCart }) {
  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <h2 style={{ color: 'white', textAlign: 'center' }}>Your Cart is Empty!</h2>
        <p style={{ color: 'white', textAlign: 'center' }}>Add some products to get started</p>
      </div>
    );
  }

  const total = cart.reduce((sum, item) => sum + (Number(item.price) * item.quantity), 0);

  return (
    <div className="cart-container">
      <h1 style={{ color: 'white', marginBottom: '2rem' }}>Your Cart</h1>

      {cart.map(item => (
        <div key={item._id} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div className="cart-item-info">
            <h3>{item.name}</h3>
            <p>Price: ₹{Number(item.price).toLocaleString()}</p>
            <p>Quantity: {item.quantity}</p>
            <p>Subtotal: ₹{(Number(item.price) * item.quantity).toLocaleString()}</p>
          </div>
          <button onClick={() => removeFromCart(item._id)} className="remove-btn">
            Remove
          </button>
        </div>
      ))}
      
      <div style={{ background: 'white', padding: '1.5rem', borderRadius: '15px', marginTop: '2rem', textAlign: 'center' }}>
        <h2>Total: ₹{total.toLocaleString()}</h2>
        <button className="add-to-cart-btn" style={{ marginTop: '1rem', width: 'auto', padding: '1rem 2rem' }}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
