import { useEffect, useState } from "react";
import api from "../services/api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  // Removed inline styles - using Bootstrap classes instead

  const fetchTasks = async () => {
    try {
      const response = await api.get(`/tasks?page=${page}`);
      setTasks(response.data.data);
      setLastPage(response.data.meta.last_page);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const changeStatus = async (task) => {
    const next =
      task.status === "pending"
        ? "in_progress"
        : task.status === "in_progress"
          ? "done"
          : "pending";

    try {
      await api.put(`/tasks/${task.id}`, { status: next });

      setTasks(
        tasks.map((t) =>
          t.id === task.id ? { ...t, status: next } : t
        )
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [page]); // ← الحل هنا

  if (loading) return <div className="container mt-4"><p className="text-center">Loading...</p></div>;

  const filteredTasks = tasks.filter((task) =>
    filter === "all" ? true : task.status === filter
  );

  // Helper function to get status badge color
  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-danger";
      case "in_progress":
        return "bg-primary";
      case "done":
        return "bg-success";
      default:
        return "bg-secondary";
    }
  };

  return (
    // Main container with Bootstrap spacing
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Your Tasks</h1>
        {/* Add Task button on the right */}
        <button
          className="btn btn-primary"
          onClick={() => (window.location.href = "/tasks/create")}
        >
          + Add Task
        </button>
      </div>

      {/* Filter buttons with spacing between them */}
      <div className="mb-4">
        <button
          type="button"
          className={`btn me-2 ${filter === "all" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          type="button"
          className={`btn me-2 ${filter === "pending" ? "btn-warning" : "btn-outline-warning"}`}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button
          type="button"
          className={`btn me-2 ${filter === "in_progress" ? "btn-info" : "btn-outline-info"}`}
          onClick={() => setFilter("in_progress")}
        >
          In Progress
        </button>
        <button
          type="button"
          className={`btn ${filter === "done" ? "btn-success" : "btn-outline-success"}`}
          onClick={() => setFilter("done")}
        >
          Done
        </button>
      </div>

      {/* Tasks list using Bootstrap list-group */}
      {filteredTasks.length === 0 && (
        <p className="text-muted mt-3">No tasks found.</p>
      )}

      <ul className="list-group mb-4">
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              <strong>{task.title}</strong>
              <span className={`badge ${getStatusBadgeColor(task.status)} ms-2`}>
                {task.status}
              </span>
            </div>

            {/* Action buttons with spacing between them */}
            <div>
              <button
                className="btn btn-primary btn-sm me-2"
                onClick={() => (window.location.href = `/tasks/edit/${task.id}`)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm me-2"
                onClick={() => handleDelete(task.id)}
              >
                Delete
              </button>
              <button
                className="btn btn-success btn-sm"
                onClick={() => changeStatus(task)}
              >
                Next Status
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Pagination using Bootstrap pagination component */}
      <nav aria-label="Page navigation">
        <ul className="pagination justify-content-center">
          <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>
          </li>
          <li className="page-item">
            <span className="page-link">
              Page {page} of {lastPage}
            </span>
          </li>
          <li className={`page-item ${page === lastPage ? "disabled" : ""}`}>
            <button
              className="page-link"
              disabled={page === lastPage}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Tasks;
