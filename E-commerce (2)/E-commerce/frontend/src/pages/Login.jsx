import { useState } from "react";
import { Link } from "react-router-dom";

function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple mock authentication
    if (formData.email && formData.password) {
      const user = {
        email: formData.email,
        name: formData.email.split('@')[0],
        isAdmin: formData.email === 'admin@shop.com'
      };
      localStorage.setItem('user', JSON.stringify(user));
      onLogin(user);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
          <button type="submit">Login</button>
        </form>
        <p>Don't have an account? <Link to="/register">Register</Link></p>
        <p className="demo-info">Demo: admin@shop.com (Admin) | user@shop.com (User)</p>
      </div>
    </div>
  );
}

export default Login;