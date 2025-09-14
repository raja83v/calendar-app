import React, { useEffect, useState } from "react";
import { getTasks, deleteTask, updateTask } from "../api";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard({ currentUser }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      const res = await getTasks();
      setTasks(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Could not fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const markComplete = async (task) => {
    try {
      await updateTask(task.id, { ...task, status: "Complete" });
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: "Complete" } : t));
    } catch (err) {
      console.error(err);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete': return 'success';
      case 'in progress': return 'info';
      case 'pending': return 'warning';
      default: return 'secondary';
    }
  };

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'completed': return task.status === 'Complete';
      case 'pending': return task.status !== 'Complete';
      case 'high': return task.priority === 'High';
      default: return true;
    }
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const upcomingTasks = tasks
    .filter(task => task.status !== 'Complete')
    .slice(0, 3);

  const todayTasks = tasks.filter(task => {
    const today = new Date().toISOString().split('T')[0];
    const taskDate = task.deadline_date || task.date;
    return taskDate === today || (taskDate && taskDate.split('T')[0] === today);
  });

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {/* Welcome Header */}
      <div className="row mb-4">
        <div className="col">
          <h1 className="display-6 mb-1">
            {getGreeting()}, {currentUser?.name || 'User'}! 👋
          </h1>
          <p className="text-muted">Here's what you have planned for today</p>
        </div>
        <div className="col-auto d-flex gap-2">
          <Link to="/task/new" className="btn btn-primary">
            <i className="fas fa-plus me-2"></i>New Task
          </Link>
          <button 
            className="btn btn-outline-secondary" 
            onClick={() => navigate('/calendar')}
          >
            <i className="fas fa-calendar me-2"></i>Calendar View
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h4 className="fw-bold">{tasks.length}</h4>
                  <p className="mb-0">Total Tasks</p>
                </div>
                <i className="fas fa-tasks fa-2x opacity-75"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h4 className="fw-bold">
                    {tasks.filter(t => t.status === 'Complete').length}
                  </h4>
                  <p className="mb-0">Completed</p>
                </div>
                <i className="fas fa-check-circle fa-2x opacity-75"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h4 className="fw-bold">
                    {tasks.filter(t => t.status !== 'Complete').length}
                  </h4>
                  <p className="mb-0">Pending</p>
                </div>
                <i className="fas fa-clock fa-2x opacity-75"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h4 className="fw-bold">{todayTasks.length}</h4>
                  <p className="mb-0">Due Today</p>
                </div>
                <i className="fas fa-calendar-day fa-2x opacity-75"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="row mb-3">
        <div className="col">
          <ul className="nav nav-pills">
            <li className="nav-item">
              <button 
                className={`nav-link ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All Tasks ({tasks.length})
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${filter === 'pending' ? 'active' : ''}`}
                onClick={() => setFilter('pending')}
              >
                Pending ({tasks.filter(t => t.status !== 'Complete').length})
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
              >
                Completed ({tasks.filter(t => t.status === 'Complete').length})
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${filter === 'high' ? 'active' : ''}`}
                onClick={() => setFilter('high')}
              >
                High Priority ({tasks.filter(t => t.priority === 'High').length})
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Tasks List */}
      <div className="row">
        <div className="col">
          {filteredTasks.length === 0 ? (
            <div className="card">
              <div className="card-body text-center py-5">
                <i className="fas fa-tasks fa-3x text-muted mb-3"></i>
                <h5 className="text-muted">No tasks found</h5>
                <p className="text-muted">
                  {filter === 'all' 
                    ? "You haven't created any tasks yet." 
                    : `No tasks match the current filter.`
                  }
                </p>
                <Link to="/task/new" className="btn btn-primary">
                  <i className="fas fa-plus me-2"></i>Create Your First Task
                </Link>
              </div>
            </div>
          ) : (
            <div className="row g-3">
              {filteredTasks.map(task => (
                <div className="col-lg-6 col-xl-4" key={task.id}>
                  <div className="card h-100 task-card">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h6 
                          className={`card-title fw-bold ${task.status === 'Complete' ? 'text-decoration-line-through text-muted' : ''}`}
                        >
                          {task.task_title || task.title}
                        </h6>
                        <div className="dropdown">
                          <button 
                            className="btn btn-sm btn-outline-secondary" 
                            type="button" 
                            data-bs-toggle="dropdown"
                          >
                            <i className="fas fa-ellipsis-v"></i>
                          </button>
                          <ul className="dropdown-menu">
                            <li>
                              <Link 
                                className="dropdown-item" 
                                to={`/task/${task.id}`}
                              >
                                <i className="fas fa-eye me-2"></i>View Details
                              </Link>
                            </li>
                            <li>
                              <Link 
                                className="dropdown-item" 
                                to={`/task/edit/${task.id}`}
                              >
                                <i className="fas fa-edit me-2"></i>Edit
                              </Link>
                            </li>
                            <li><hr className="dropdown-divider" /></li>
                            <li>
                              <button 
                                className="dropdown-item text-danger" 
                                onClick={() => remove(task.id)}
                              >
                                <i className="fas fa-trash me-2"></i>Delete
                              </button>
                            </li>
                          </ul>
                        </div>
                      </div>
                      
                      {task.description && (
                        <p className="card-text text-muted small mb-3">
                          {task.description.length > 100 
                            ? task.description.substring(0, 100) + '...' 
                            : task.description
                          }
                        </p>
                      )}
                      
                      <div className="d-flex gap-2 flex-wrap mb-3">
                        <span className={`badge bg-${getPriorityColor(task.priority)}`}>
                          {task.priority || 'Medium'} Priority
                        </span>
                        <span className={`badge bg-${getStatusColor(task.status)}`}>
                          {task.status || 'Pending'}
                        </span>
                      </div>
                      
                      {(task.deadline_date || task.date) && (
                        <p className="card-text">
                          <small className="text-muted">
                            <i className="fas fa-calendar me-1"></i>
                            Due: {new Date(task.deadline_date || task.date).toLocaleDateString()}
                          </small>
                        </p>
                      )}
                    </div>
                    
                    <div className="card-footer bg-transparent">
                      <div className="d-flex gap-2">
                        {task.status !== 'Complete' && (
                          <button 
                            className="btn btn-sm btn-success flex-fill"
                            onClick={() => markComplete(task)}
                          >
                            <i className="fas fa-check me-1"></i>Complete
                          </button>
                        )}
                        <Link 
                          to={`/task/${task.id}`} 
                          className="btn btn-sm btn-outline-primary flex-fill"
                        >
                          <i className="fas fa-eye me-1"></i>View
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
