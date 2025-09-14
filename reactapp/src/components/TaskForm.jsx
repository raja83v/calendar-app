import React, { useEffect, useState } from "react";
import { createTask, getTaskById, updateTask } from "../api";
import { useNavigate, useParams } from "react-router-dom";

export default function TaskForm() {
  const params = useParams();
  const isEdit = !!params.id;
  const navigate = useNavigate();

  const [task, setTask] = useState({
    task_title: "",
    description: "",
    deadline_date: "",
    priority: "Medium",
    reminder: "" // e.g., "2025-09-12T09:00"
  });

  useEffect(() => {
    if (isEdit) {
      (async () => {
        try {
          const res = await getTaskById(params.id);
          // adapt property names if backend differs
          setTask(res.data);
        } catch (err) {
          console.error(err);
          alert("Could not load task");
        }
      })();
    }
  }, [isEdit, params.id]);

  const handle = (e) => {
    const { name, value } = e.target;
    setTask(prev => ({ ...prev, [name]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await updateTask(params.id, task);
        alert("Updated");
      } else {
        await createTask(task);
        alert("Created");
      }
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Save failed");
    }
  };

  return (
    <div className="col-md-8">
      <h3>{isEdit ? "Edit Task" : "Create Task"}</h3>
      <form onSubmit={submit}>
        <label className="form-label">Title</label>
        <input name="task_title" className="form-control mb-2" value={task.task_title || ""} onChange={handle} required />

        <label className="form-label">Description</label>
        <textarea name="description" className="form-control mb-2" value={task.description || ""} onChange={handle} />

        <label className="form-label">Deadline Date</label>
        <input name="deadline_date" type="date" className="form-control mb-2" value={task.deadline_date || ""} onChange={handle} required />

        <label className="form-label">Priority</label>
        <select name="priority" className="form-select mb-2" value={task.priority || "Medium"} onChange={handle}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <label className="form-label">Reminder (optional)</label>
        <input name="reminder" type="datetime-local" className="form-control mb-3" value={task.reminder || ""} onChange={handle} />

        <button className="btn btn-primary" type="submit">{isEdit ? "Update" : "Create"}</button>
      </form>
    </div>
  );
}
