import React, { useState } from "react";
import { register } from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function Register({ onRegister }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    
    if (password.length < 6) {
      alert("Password must be at least 6 characters long!");
      return;
    }
    
    setIsLoading(true);
    
    try {
      const response = await register({ name, email, password, role: 'USER' });
      const user = response.data;
      
      // Call the onRegister callback to update parent state
      if (onRegister) {
        onRegister(user);
      }
      
      // Navigate to dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-card">
      <div className="text-center mb-4">
        <i className="fas fa-user-plus fa-3x mb-3" style={{color: '#667eea'}}></i>
        <h2>Join Calendar Pro</h2>
        <p className="text-muted">Create your account and start organizing</p>
      </div>
      
      <form onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input 
            className="form-control" 
            placeholder="Enter your full name" 
            value={name} 
            onChange={e => setName(e.target.value)} 
            required 
            disabled={isLoading}
          />
        </div>
        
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
        
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input 
            className="form-control" 
            type="password" 
            placeholder="Enter your password" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required 
            minLength="6"
            disabled={isLoading}
          />
        </div>
        
        <div className="mb-4">
          <label className="form-label">Confirm Password</label>
          <input 
            className="form-control" 
            type="password" 
            placeholder="Confirm your password" 
            value={confirmPassword} 
            onChange={e => setConfirmPassword(e.target.value)} 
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
              Creating Account...
            </>
          ) : (
            <>
              <i className="fas fa-user-plus me-2"></i>
              Create Account
            </>
          )}
        </button>
      </form>
      
      <div className="text-center">
        <p className="mb-0">Already have an account?</p>
        <Link to="/login" className="text-decoration-none">
          <strong>Sign in here</strong>
        </Link>
      </div>
    </div>
  );
}
