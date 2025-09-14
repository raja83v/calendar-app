import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

// Import components
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import CalendarView from './components/CalendarView';
import TaskForm from './components/TaskForm';
import TaskDetails from './components/TaskDetails';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Navigation Component
  const Navigation = () => {
    if (!isAuthenticated) return null;
    
    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-gradient shadow-sm">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/dashboard">
            <i className="fas fa-calendar-alt me-2"></i>
            <span className="fw-bold">Calendar Pro</span>
          </Link>
          
          <div className="navbar-nav ms-auto d-flex flex-row gap-3">
            <Link className="nav-link btn btn-outline-light btn-sm me-2" to="/dashboard">
              <i className="fas fa-tachometer-alt me-1"></i>Dashboard
            </Link>
            <Link className="nav-link btn btn-outline-light btn-sm me-2" to="/calendar">
              <i className="fas fa-calendar me-1"></i>Calendar
            </Link>
            <Link className="nav-link btn btn-outline-light btn-sm me-2" to="/task/new">
              <i className="fas fa-plus me-1"></i>New Task
            </Link>
            <button 
              className="btn btn-outline-danger btn-sm"
              onClick={() => {
                setIsAuthenticated(false);
                setCurrentUser(null);
              }}
            >
              <i className="fas fa-sign-out-alt me-1"></i>Logout
            </button>
          </div>
        </div>
      </nav>
    );
  };

  // Welcome Page Component
  const WelcomePage = () => (
    <div className="welcome-container">
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-lg-8 col-md-10">
            <div className="welcome-card text-center">
              <div className="welcome-icon mb-4">
                <i className="fas fa-calendar-check"></i>
              </div>
              <h1 className="welcome-title mb-4">Welcome to Calendar Pro</h1>
              <p className="welcome-subtitle mb-5">
                Your ultimate task and calendar management solution. 
                Stay organized, meet deadlines, and boost your productivity.
              </p>
              
              <div className="feature-grid mb-5">
                <div className="feature-item">
                  <i className="fas fa-tasks feature-icon"></i>
                  <h5>Task Management</h5>
                  <p>Create, edit, and track your tasks with ease</p>
                </div>
                <div className="feature-item">
                  <i className="fas fa-calendar-alt feature-icon"></i>
                  <h5>Calendar View</h5>
                  <p>Visualize your schedule in a beautiful calendar</p>
                </div>
                <div className="feature-item">
                  <i className="fas fa-bell feature-icon"></i>
                  <h5>Smart Reminders</h5>
                  <p>Never miss important deadlines again</p>
                </div>
              </div>
              
              <div className="welcome-actions">
                <Link to="/login" className="btn btn-primary btn-lg me-3">
                  <i className="fas fa-sign-in-alt me-2"></i>Login
                </Link>
                <Link to="/register" className="btn btn-outline-primary btn-lg">
                  <i className="fas fa-user-plus me-2"></i>Register
                </Link>
              </div>
              
              <div className="mt-4 text-muted">
                <small>
                  <i className="fas fa-server me-1"></i>Backend: http://localhost:8080 | 
                  <i className="fas fa-desktop ms-2 me-1"></i>Frontend: http://localhost:3000
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Router>
      <div className="App">
        <Navigation />
        
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/" 
            element={!isAuthenticated ? <WelcomePage /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/login" 
            element={
              !isAuthenticated ? 
                <div className="auth-container">
                  <div className="container">
                    <div className="row justify-content-center align-items-center min-vh-100">
                      <div className="col-md-6 col-lg-4">
                        <Login onLogin={(user) => {
                          setIsAuthenticated(true);
                          setCurrentUser(user);
                        }} />
                      </div>
                    </div>
                  </div>
                </div> : 
                <Navigate to="/dashboard" />
            } 
          />
          <Route 
            path="/register" 
            element={
              !isAuthenticated ? 
                <div className="auth-container">
                  <div className="container">
                    <div className="row justify-content-center align-items-center min-vh-100">
                      <div className="col-md-6 col-lg-4">
                        <Register onRegister={(user) => {
                          setIsAuthenticated(true);
                          setCurrentUser(user);
                        }} />
                      </div>
                    </div>
                  </div>
                </div> : 
                <Navigate to="/dashboard" />
            } 
          />

          {/* Protected Routes */}
          <Route 
            path="/dashboard" 
            element={
              isAuthenticated ? 
                <div className="main-content">
                  <div className="container mt-4">
                    <Dashboard currentUser={currentUser} />
                  </div>
                </div> : 
                <Navigate to="/login" />
            } 
          />
          <Route 
            path="/calendar" 
            element={
              isAuthenticated ? 
                <div className="main-content">
                  <div className="container mt-4">
                    <CalendarView currentUser={currentUser} />
                  </div>
                </div> : 
                <Navigate to="/login" />
            } 
          />
          <Route 
            path="/task/new" 
            element={
              isAuthenticated ? 
                <div className="main-content">
                  <div className="container mt-4">
                    <div className="row justify-content-center">
                      <TaskForm currentUser={currentUser} />
                    </div>
                  </div>
                </div> : 
                <Navigate to="/login" />
            } 
          />
          <Route 
            path="/task/edit/:id" 
            element={
              isAuthenticated ? 
                <div className="main-content">
                  <div className="container mt-4">
                    <div className="row justify-content-center">
                      <TaskForm currentUser={currentUser} />
                    </div>
                  </div>
                </div> : 
                <Navigate to="/login" />
            } 
          />
          <Route 
            path="/task/:id" 
            element={
              isAuthenticated ? 
                <div className="main-content">
                  <div className="container mt-4">
                    <TaskDetails currentUser={currentUser} />
                  </div>
                </div> : 
                <Navigate to="/login" />
            } 
          />
          <Route 
            path="/admin" 
            element={
              isAuthenticated && currentUser?.role === 'ADMIN' ? 
                <div className="main-content">
                  <div className="container mt-4">
                    <AdminDashboard currentUser={currentUser} />
                  </div>
                </div> : 
                <Navigate to="/dashboard" />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
