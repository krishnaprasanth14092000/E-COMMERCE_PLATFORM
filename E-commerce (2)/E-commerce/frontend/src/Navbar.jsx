// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav>
//       <Link to="/">Home</Link>
//       <Link to="/products">Products</Link>
//       <Link to="/cart">Cart</Link>
//       <Link to="/contact">Contact Us</Link>
//     </nav>
//   );
// }

// export default Navbar;

// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav
//       style={{
//         padding: "15px",
//         background: "#222",
//         display: "flex",
//         gap: "20px"
//       }}
//     >
//       <Link to="/" style={{ color: "white" }}>Home</Link>
//       <Link to="/products" style={{ color: "white" }}>Products</Link>
//       <Link to="/cart" style={{ color: "white" }}>Cart</Link>
//       <Link to="/contact" style={{ color: "white" }}>Contact Us</Link>
//     </nav>
//   );
// }

// export default Navbar;



import { Link } from "react-router-dom";

function Navbar({ cartCount, user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">🛒 TechShop</Link>
      </div>
      
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        
        {user ? (
          <>
            <Link to="/cart">Cart ({cartCount})</Link>
            {user.isAdmin && <Link to="/add-product">Add Product</Link>}
            <div className="user-menu">
              <span>Hi, {user.name}</span>
              <button onClick={onLogout} className="logout-btn">Logout</button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
