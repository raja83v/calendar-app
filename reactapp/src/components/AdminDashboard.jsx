import React, { useEffect, useState } from "react";
import { getUsers, getTasks } from "../api";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const [uRes, tRes] = await Promise.all([getUsers(), getTasks()]);
        setUsers(uRes.data || []);
        setTasks(tRes.data || []);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch admin data");
      }
    })();
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <div className="mb-4">
        <h5>Users</h5>
        {users.length === 0 ? <div className="text-muted">No users found</div> :
          <table className="table table-sm">
            <thead><tr><th>ID</th><th>Name</th><th>Email</th></tr></thead>
            <tbody>
              {users.map(u => <tr key={u.id}><td>{u.id}</td><td>{u.name}</td><td>{u.email}</td></tr>)}
            </tbody>
          </table>
        }
      </div>

      <div>
        <h5>All Tasks</h5>
        {tasks.length === 0 ? <div className="text-muted">No tasks yet</div> :
          <div className="list-group">
            {tasks.map(t => (
              <div key={t.id} className="list-group-item">
                <div className="d-flex justify-content-between">
                  <div>
                    <strong>{t.task_title}</strong> <div className="small text-muted">Due: {t.deadline_date}</div>
                  </div>
                  <div className="small">{t.status || "Pending"}</div>
                </div>
              </div>
            ))}
          </div>
        }
      </div>
    </div>
  );
}
