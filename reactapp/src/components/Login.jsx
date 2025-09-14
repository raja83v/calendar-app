import React, { useState } from "react";
import { login } from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await login({ email, password });
      const user = response.data;
      
      // Call the onLogin callback to update parent state
      if (onLogin) {
        onLogin(user);
      }
      
      // Navigate to dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Login failed. Please check your credentials and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-card">
      <div className="text-center mb-4">
        <i className="fas fa-calendar-check fa-3x mb-3" style={{color: '#667eea'}}></i>
        <h2>Welcome Back</h2>
        <p className="text-muted">Sign in to your Calendar Pro account</p>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email Address</label>
          <input
            className="form-control"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>
        
        <div className="mb-4">
          <label className="form-label">Password</label>
          <input
            className="form-control"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />
        </div>
        
        <button 
          className="btn btn-primary w-100 mb-3" 
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
              Signing in...
            </>
          ) : (
            <>
              <i className="fas fa-sign-in-alt me-2"></i>
              Sign In
            </>
          )}
        </button>
      </form>
      
      <div className="text-center">
        <p className="mb-0">Don't have an account?</p>
        <Link to="/register" className="text-decoration-none">
          <strong>Create one here</strong>
        </Link>
      </div>
    </div>
  );
}
