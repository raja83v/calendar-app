import React, { useEffect, useState } from "react";
import { getTaskById } from "../api";
import { useParams, Link } from "react-router-dom";

export default function TaskDetails() {
  const { id } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await getTaskById(id);
        setTask(res.data);
      } catch (err) {
        console.error(err);
        alert("Could not load task");
      }
    })();
  }, [id]);

  if (!task) return <div>Loading...</div>;

  return (
    <div>
      <h3>{task.task_title}</h3>
      <p><strong>Description:</strong> {task.description}</p>
      <p><strong>Deadline:</strong> {task.deadline_date}</p>
      <p><strong>Priority:</strong> {task.priority}</p>
      <p><strong>Reminder:</strong> {task.reminder || "No reminder set"}</p>
      <p><strong>Status:</strong> {task.status || "Pending"}</p>
      <Link to="/dashboard" className="btn btn-secondary">Back</Link>
    </div>
  );
}
