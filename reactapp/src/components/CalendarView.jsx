// src/components/CalendarView.jsx
import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import { getTasks } from "../api";
import { Link } from "react-router-dom";

export default function CalendarView({ currentUser }) {
  const [date, setDate] = useState(new Date());
  const [tasks, setTasks] = useState([]);
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await getTasks();
        setTasks(res.data || []);
      } catch (err) {
        console.error(err);
        alert("Could not fetch tasks. Please try again later.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    const dayStr = date.toISOString().split('T')[0];
    const dayTasks = tasks.filter(t => {
      const taskDate = t.deadline_date || t.date;
      return taskDate === dayStr || (taskDate && taskDate.split('T')[0] === dayStr);
    });
    setSelectedTasks(dayTasks);
  }, [date, tasks]);

  const tileContent = ({ date: d }) => {
    const dayStr = d.toISOString().split('T')[0];
    const count = tasks.filter(t => {
      const taskDate = t.deadline_date || t.date;
      return taskDate === dayStr || (taskDate && taskDate.split('T')[0] === dayStr);
    }).length;
    
    if (count > 0) {
      return (
        <div className="calendar-tile-indicator">
          <span className="badge bg-primary">{count}</span>
        </div>
      );
    }
    return null;
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'secondary';
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading your calendar...</p>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="row mb-4">
        <div className="col">
          <h2 className="display-6 mb-1">
            <i className="fas fa-calendar-alt me-3" style={{color: '#667eea'}}></i>
            Calendar View
          </h2>
          <p className="text-muted">Click on any date to view your tasks</p>
        </div>
        <div className="col-auto">
          <Link to="/task/new" className="btn btn-primary">
            <i className="fas fa-plus me-2"></i>
            Add New Task
          </Link>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card h-100">
            <div className="card-header">
              <h5 className="mb-0">
                <i className="fas fa-calendar me-2"></i>
                Select a Date
              </h5>
            </div>
            <div className="card-body d-flex justify-content-center">
              <Calendar 
                onChange={setDate} 
                value={date} 
                tileContent={tileContent}
                className="modern-calendar"
              />
            </div>
          </div>
        </div>
        
        <div className="col-lg-5">
          <div className="card h-100">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                <i className="fas fa-tasks me-2"></i>
                Tasks for {formatDate(date)}
              </h5>
              <span className="badge bg-primary">{selectedTasks.length}</span>
            </div>
            <div className="card-body">
              {selectedTasks.length === 0 ? (
                <div className="text-center py-4">
                  <i className="fas fa-calendar-check fa-3x text-muted mb-3"></i>
                  <h6 className="text-muted">No tasks scheduled</h6>
                  <p className="text-muted mb-3">You're free on this date!</p>
                  <Link to="/task/new" className="btn btn-outline-primary btn-sm">
                    <i className="fas fa-plus me-1"></i>
                    Add Task
                  </Link>
                </div>
              ) : (
                <div className="task-list">
                  {selectedTasks.map(task => (
                    <div key={task.id} className="task-item mb-3 p-3 border rounded">
                      <div className="d-flex justify-content-between align-items-start">
                        <div className="flex-grow-1">
                          <h6 className="fw-bold mb-1">{task.task_title || task.title}</h6>
                          {task.description && (
                            <p className="text-muted small mb-2">{task.description}</p>
                          )}
                          <div className="d-flex gap-2 flex-wrap">
                            <span className={`badge bg-${getPriorityColor(task.priority)}`}>
                              {task.priority || 'Medium'} Priority
                            </span>
                            <span className="badge bg-light text-dark">
                              {task.status || 'Pending'}
                            </span>
                          </div>
                        </div>
                        <div className="ms-3">
                          <Link 
                            to={`/task/${task.id}`} 
                            className="btn btn-outline-primary btn-sm"
                            title="View Details"
                          >
                            <i className="fas fa-eye"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="row mt-4">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title">
                <i className="fas fa-chart-bar me-2"></i>
                Task Overview
              </h6>
              <div className="row text-center">
                <div className="col-3">
                  <div className="p-3">
                    <h4 className="text-primary">{tasks.length}</h4>
                    <small className="text-muted">Total Tasks</small>
                  </div>
                </div>
                <div className="col-3">
                  <div className="p-3">
                    <h4 className="text-success">
                      {tasks.filter(t => t.status === 'Complete').length}
                    </h4>
                    <small className="text-muted">Completed</small>
                  </div>
                </div>
                <div className="col-3">
                  <div className="p-3">
                    <h4 className="text-warning">
                      {tasks.filter(t => t.status !== 'Complete').length}
                    </h4>
                    <small className="text-muted">Pending</small>
                  </div>
                </div>
                <div className="col-3">
                  <div className="p-3">
                    <h4 className="text-danger">
                      {tasks.filter(t => t.priority === 'High').length}
                    </h4>
                    <small className="text-muted">High Priority</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
