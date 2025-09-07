import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import API from "../api/axios";

export default function TaskForm() {
  const { id } = useParams(); // if id exists → edit mode
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", completed: false });

  useEffect(() => {
    if (id) {
      API.get(`/tasks/${id}`).then((res) => setForm(res.data));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      await API.put(`/tasks/${id}`, form);
    } else {
      await API.post("/tasks", form);
    }
    navigate("/");
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 px-4">

      {/* App Name */}
      <h1 className="text-4xl font-extrabold mb-6 text-center text-blue-600 drop-shadow-md">
        Task Manager
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md transition-all duration-300 hover:shadow-xl"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          {id ? "Edit Task" : "Create Task"}
        </h2>

        {/* Title */}
        <input
          type="text"
          placeholder="Title"
          className="border p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />

        {/* Description */}
        <textarea
          placeholder="Description"
          className="border p-3 w-full mb-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition resize-none h-24"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />

        {/* Completed Checkbox */}
        <label className="flex items-center space-x-2 mb-4 text-gray-700">
          <input
            type="checkbox"
            checked={form.completed}
            onChange={(e) => setForm({ ...form, completed: e.target.checked })}
            className="h-5 w-5 accent-blue-500"
          />
          <span>Completed</span>
        </label>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 w-full rounded-lg font-semibold transition transform hover:scale-105"
        >
          {id ? "Update" : "Create"}
        </button>

        {/* Cancel / Back Link */}
        <p className="text-sm text-center mt-4 text-gray-600">
          <Link to="/" className="text-blue-500 hover:underline font-medium">
            Cancel
          </Link>
        </p>
      </form>
    </div>
  );
}
