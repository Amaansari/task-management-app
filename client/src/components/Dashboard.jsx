import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce.js"; 
import { FaEdit, FaTrash, FaSearch, FaFilter } from "react-icons/fa"; 
import { ClipLoader } from "react-spinners"; 

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("all");
  const limit = 5;

  const debouncedSearch = useDebounce(search, 500);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // Fetch tasks
  const { data, isLoading } = useQuery({
    queryKey: ["tasks", debouncedSearch, page],
    queryFn: async () => {
      const res = await API.get("/tasks", { 
        params: { search: debouncedSearch, page, limit } 
      });
      return res.data;
    },
    keepPreviousData: true,
  });

  // Delete task mutation
  const deleteTaskMutation = useMutation({
    mutationFn: (id) => API.delete(`/tasks/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["tasks"]);
    },
  });

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Apply filter before rendering
  const filteredTasks = data?.tasks?.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  }) || [];

  // Handle delete with confirmation
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTaskMutation.mutate(id);
    }
  };

  return (
    <div className="flex flex-col min-h-screen p-6 bg-gray-50">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-extrabold text-blue-600 flex items-center gap-2">
          📋 Task Manager
        </h1>
        <button
          onClick={handleLogout}
          className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Logout
        </button>
      </div>

      {/* Top bar with search + filter + add */}
      <div className="flex md:flex-row flex-col justify-between md:items-center mb-6 gap-3">
        <div className="flex gap-3 flex-1">
          {/* Search */}
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              placeholder="Search tasks..."
              className="border rounded pl-10 p-2 w-full focus:ring-2 focus:ring-blue-400 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Filter */}
          <div className="relative">
            <FaFilter className="absolute left-3 top-3 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border p-2 rounded pl-10 focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <Link
          to="/task"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
        >
          + Add Task
        </Link>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-hidden">
        {isLoading && (
          <div className="flex flex-col justify-center items-center h-60 gap-2">
            <ClipLoader color="#2563eb" loading={true} size={40} />
            <p className="text-gray-500 text-sm">Loading tasks...</p>
          </div>
        )}
        
        {filteredTasks.length > 0 ? (
          <ul className="space-y-3">
            {filteredTasks.map((task) => (
              <li
                key={task._id}
                className="p-4 bg-white rounded shadow-sm flex justify-between items-start transition transform hover:scale-[1.01] hover:shadow-md"
              >
                <div>
                  <h3
                    className={`font-bold text-lg ${
                      task.completed ? "line-through text-gray-500" : ""
                    }`}
                  >
                    {task.title}
                  </h3>
                  <p className="text-gray-600">{task.description}</p>
                  <span
                    className={`inline-block mt-2 px-2 py-1 rounded-full text-xs font-semibold ${
                      task.completed
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {task.completed ? "Completed" : "Pending"}
                  </span>
                </div>
                <div className="space-x-2 flex items-center">
                  <Link
                    to={`/task/${task._id}`}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 flex items-center gap-1 transition"
                  >
                    <FaEdit /> Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(task._id)}
                    disabled={deleteTaskMutation.isLoading}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 disabled:opacity-50 flex items-center gap-1 transition"
                  >
                    <FaTrash />
                    {deleteTaskMutation.isLoading ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          !isLoading && (
            <div className="text-center p-6 bg-white border border-gray-200 rounded shadow-sm">
              <h3 className="text-lg font-semibold text-gray-700">No tasks found</h3>
              <p className="text-sm text-gray-500">Try adding a new task above.</p>
            </div>
          )
        )}
      </div>

      {/* Pagination */}
      {filteredTasks.length > 0 && (
        <div className="flex justify-center items-center mt-6 space-x-3">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100 transition"
          >
            Prev
          </button>
          <span className="font-medium text-gray-700">
            Page {data.page} of {data.totalPages}
          </span>
          <button
            disabled={page === data.totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
