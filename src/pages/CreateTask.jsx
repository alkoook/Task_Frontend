import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function CreateTask() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/tasks", {
        title,
        description,
        status: "pending",
      });

      navigate("/tasks");
    } catch (error) {
      console.error("Error creating task:", error);
    }
  };

  return (
    // Centered container with Bootstrap spacing
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          {/* Card wrapper with Bootstrap shadow and padding */}
          <div className="card p-4 shadow-sm">
            <h2 className="mb-4">Create Task</h2>

            <form onSubmit={handleSubmit}>
              {/* Title input with Bootstrap form control */}
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              {/* Description textarea with Bootstrap form control */}
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* Full-width primary submit button */}
              <button type="submit" className="btn btn-primary w-100 mt-3">
                Save
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTask;
