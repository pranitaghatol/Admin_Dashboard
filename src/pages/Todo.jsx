import React, { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  CheckCircle2,
  Clock,
  ListTodo,
  Package,
  ShoppingCart,
  Users,
  X,
  CalendarDays,
  CircleAlert,
} from "lucide-react";

const Todo = () => {
  // Initial task form
  const initialForm = {
    title: "",
    description: "",
    category: "Products",
    relatedId: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  };

  // Load tasks from LocalStorage
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("adminTasks")) || [];
    } catch {
      return [];
    }
  });

  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Save tasks in LocalStorage
  useEffect(() => {
    localStorage.setItem("adminTasks", JSON.stringify(tasks));
  }, [tasks]);

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Add or update task
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Please enter task title");
      return;
    }

    if (editingId) {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === editingId ? { ...task, ...formData } : task,
        ),
      );
    } else {
      const newTask = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toISOString(),
      };

      setTasks((prevTasks) => [newTask, ...prevTasks]);
    }

    resetForm();
  };

  // Reset form
  const resetForm = () => {
    setFormData(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  // Edit task
  const handleEdit = (task) => {
    setFormData({
      title: task.title,
      description: task.description,
      category: task.category,
      relatedId: task.relatedId,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate,
    });

    setEditingId(task.id);
    setShowForm(true);
  };

  // Delete task
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    }
  };

  // Change task status
  const handleStatusChange = (id, newStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    );
  };

  // Statistics
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter((task) => task.status === "Pending").length;

  const progressTasks = tasks.filter(
    (task) => task.status === "In Progress",
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const overdueTasks = tasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate < new Date().toLocaleDateString("en-CA") &&
      task.status !== "Completed",
  ).length;

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.relatedId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" || task.category === categoryFilter;

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Category icons
  const getCategoryIcon = (category) => {
    switch (category) {
      case "Products":
        return <Package size={15} />;
      case "Orders":
        return <ShoppingCart size={15} />;
      case "Users":
        return <Users size={15} />;
      default:
        return <ListTodo size={15} />;
    }
  };

  // Priority colors
  const priorityStyle = {
    High: "bg-red-50 text-red-600",
    Medium: "bg-yellow-50 text-yellow-700",
    Low: "bg-green-50 text-green-600",
  };

  // Status colors
  const statusStyle = {
    Pending: "bg-yellow-50 text-yellow-700",
    "In Progress": "bg-blue-50 text-blue-600",
    Completed: "bg-green-50 text-green-600",
  };

  const isOverdue = (task) =>
    task.dueDate &&
    task.dueDate < new Date().toLocaleDateString("en-CA") &&
    task.status !== "Completed";

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">To-Do List</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage and track your daily admin tasks
          </p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg transition"
        >
          <Plus size={18} />
          Add New Task
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Total Tasks</p>
              <h2 className="text-2xl font-bold text-gray-800 mt-2">
                {totalTasks}
              </h2>
            </div>
            <div className="bg-indigo-50 text-indigo-600 p-3 rounded-lg">
              <ListTodo size={23} />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Pending</p>
              <h2 className="text-2xl font-bold text-yellow-600 mt-2">
                {pendingTasks}
              </h2>
            </div>
            <div className="bg-yellow-50 text-yellow-600 p-3 rounded-lg">
              <Clock size={23} />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">In Progress</p>
              <h2 className="text-2xl font-bold text-blue-600 mt-2">
                {progressTasks}
              </h2>
            </div>
            <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
              <CircleAlert size={23} />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Completed</p>
              <h2 className="text-2xl font-bold text-green-600 mt-2">
                {completedTasks}
              </h2>
            </div>
            <div className="bg-green-50 text-green-600 p-3 rounded-lg">
              <CheckCircle2 size={23} />
            </div>
          </div>
        </div>
      </div>

      {/* Overdue Information */}
      {overdueTasks > 0 && (
        <div className="bg-red-50 border border-red-100 text-red-700 rounded-lg p-4 mb-6 flex items-center gap-3">
          <CircleAlert size={20} />
          <p className="text-sm font-medium">
            You have {overdueTasks} overdue task(s). Please review them.
          </p>
        </div>
      )}

      {/* Add / Edit Task Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold text-gray-800">
              {editingId ? "Edit Task" : "Create New Task"}
            </h2>

            <button
              onClick={resetForm}
              className="text-gray-500 hover:text-red-500"
            >
              <X size={22} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Task Title */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Task Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter task title"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter task description"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Products">Products</option>
                  <option value="Orders">Orders</option>
                  <option value="Users">Users</option>
                </select>
              </div>

              {/* Related ID */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Related ID
                </label>
                <input
                  type="text"
                  name="relatedId"
                  value={formData.relatedId}
                  onChange={handleChange}
                  placeholder="e.g. PRD-101"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Priority */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority *
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status *
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {/* Due Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Form Buttons */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                {editingId ? "Update Task" : "Save Task"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-3 outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Products">Products</option>
            <option value="Orders">Orders</option>
            <option value="Users">Users</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-3 outline-none"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Task Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">All Tasks</h2>
          <p className="text-sm text-gray-500 mt-1">
            View and manage your tasks
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-212.5">
            <thead className="bg-indigo-900 text-white">
              <tr>
                <th className="px-5 py-4 text-sm">Task</th>
                <th className="px-5 py-4 text-sm">Category</th>
                <th className="px-5 py-4 text-sm">Priority</th>
                <th className="px-5 py-4 text-sm">Due Date</th>
                <th className="px-5 py-4 text-sm">Status</th>
                <th className="px-5 py-4 text-sm">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
                  <tr
                    key={task.id}
                    className="border-b border-gray-100 hover:bg-indigo-50/40 transition"
                  >
                    {/* Task */}
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-2">
                        {task.status === "Completed" ? (
                          <CheckCircle2
                            size={19}
                            className="text-green-500 mt-0.5"
                          />
                        ) : (
                          <Clock size={19} className="text-gray-400 mt-0.5" />
                        )}

                        <div>
                          <p
                            className={`font-medium text-sm ${
                              task.status === "Completed"
                                ? "line-through text-gray-400"
                                : "text-gray-800"
                            }`}
                          >
                            {task.title}
                          </p>

                          {task.description && (
                            <p className="text-xs text-gray-500 mt-1 max-w-xs">
                              {task.description}
                            </p>
                          )}

                          {task.relatedId && (
                            <p className="text-xs text-indigo-600 mt-1">
                              ID: {task.relatedId}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-2 text-sm text-gray-600">
                        {getCategoryIcon(task.category)}
                        {task.category}
                      </span>
                    </td>

                    {/* Priority */}
                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${priorityStyle[task.priority]}`}
                      >
                        {task.priority}
                      </span>
                    </td>

                    {/* Due Date */}
                    <td className="px-5 py-4">
                      <span
                        className={`flex items-center gap-2 text-sm ${
                          isOverdue(task)
                            ? "text-red-600 font-medium"
                            : "text-gray-600"
                        }`}
                      >
                        <CalendarDays size={15} />
                        {task.dueDate || "No date"}
                      </span>

                      {isOverdue(task) && (
                        <p className="text-xs text-red-500 mt-1">Overdue</p>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <select
                        value={task.status}
                        onChange={(e) =>
                          handleStatusChange(task.id, e.target.value)
                        }
                        className={`px-3 py-2 rounded-full text-xs font-medium border-0 outline-none cursor-pointer ${statusStyle[task.status]}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit(task)}
                          title="Edit Task"
                          className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(task.id)}
                          title="Delete Task"
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-12">
                    <ListTodo
                      size={40}
                      className="mx-auto text-gray-300 mb-3"
                    />
                    <p className="text-gray-500 font-medium">No tasks found</p>
                    <p className="text-gray-400 text-sm mt-1">
                      Add a new task or change your filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="p-4 border-t border-gray-100 text-sm text-gray-500">
          Showing {filteredTasks.length} of {totalTasks} tasks
        </div>
      </div>
    </div>
  );
};

export default Todo;
// =======
// import React, { useEffect, useState } from "react";
// import {
//   Plus,
//   Search,
//   Pencil,
//   Trash2,
//   CheckCircle2,
//   Clock,
//   ListTodo,
//   Package,
//   ShoppingCart,
//   Users,
//   X,
//   CalendarDays,
//   CircleAlert,
// } from "lucide-react";

// const Todo = () => {
//   // Initial task form
//   const initialForm = {
//     title: "",
//     description: "",
//     category: "Products",
//     relatedId: "",
//     priority: "Medium",
//     status: "Pending",
//     dueDate: "",
//   };

//   // Load tasks from LocalStorage
//   const [tasks, setTasks] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("adminTasks")) || [];
//     } catch {
//       return [];
//     }
//   });

//   const [formData, setFormData] = useState(initialForm);
//   const [editingId, setEditingId] = useState(null);
//   const [showForm, setShowForm] = useState(false);

//   // Search and filter states
//   const [searchTerm, setSearchTerm] = useState("");
//   const [categoryFilter, setCategoryFilter] = useState("All");
//   const [statusFilter, setStatusFilter] = useState("All");

//   // Save tasks in LocalStorage
//   useEffect(() => {
//     localStorage.setItem("adminTasks", JSON.stringify(tasks));
//   }, [tasks]);

//   // Handle form inputs
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   // Add or update task
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!formData.title.trim()) {
//       alert("Please enter task title");
//       return;
//     }

//     if (editingId) {
//       setTasks((prevTasks) =>
//         prevTasks.map((task) =>
//           task.id === editingId ? { ...task, ...formData } : task,
//         ),
//       );
//     } else {
//       const newTask = {
//         id: Date.now(),
//         ...formData,
//         createdAt: new Date().toISOString(),
//       };

//       setTasks((prevTasks) => [newTask, ...prevTasks]);
//     }

//     resetForm();
//   };

//   // Reset form
//   const resetForm = () => {
//     setFormData(initialForm);
//     setEditingId(null);
//     setShowForm(false);
//   };

//   // Edit task
//   const handleEdit = (task) => {
//     setFormData({
//       title: task.title,
//       description: task.description,
//       category: task.category,
//       relatedId: task.relatedId,
//       priority: task.priority,
//       status: task.status,
//       dueDate: task.dueDate,
//     });

//     setEditingId(task.id);
//     setShowForm(true);
//   };

//   // Delete task
//   const handleDelete = (id) => {
//     if (window.confirm("Are you sure you want to delete this task?")) {
//       setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
//     }
//   };

//   // Change task status
//   const handleStatusChange = (id, newStatus) => {
//     setTasks((prevTasks) =>
//       prevTasks.map((task) =>
//         task.id === id ? { ...task, status: newStatus } : task,
//       ),
//     );
//   };

//   // Statistics
//   const totalTasks = tasks.length;

//   const pendingTasks = tasks.filter((task) => task.status === "Pending").length;

//   const progressTasks = tasks.filter(
//     (task) => task.status === "In Progress",
//   ).length;

//   const completedTasks = tasks.filter(
//     (task) => task.status === "Completed",
//   ).length;

//   const overdueTasks = tasks.filter(
//     (task) =>
//       task.dueDate &&
//       task.dueDate < new Date().toLocaleDateString("en-CA") &&
//       task.status !== "Completed",
//   ).length;

//   // Filter tasks
//   const filteredTasks = tasks.filter((task) => {
//     const matchesSearch =
//       task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       task.relatedId.toLowerCase().includes(searchTerm.toLowerCase());

//     const matchesCategory =
//       categoryFilter === "All" || task.category === categoryFilter;

//     const matchesStatus =
//       statusFilter === "All" || task.status === statusFilter;

//     return matchesSearch && matchesCategory && matchesStatus;
//   });

//   // Category icons
//   const getCategoryIcon = (category) => {
//     switch (category) {
//       case "Products":
//         return <Package size={15} />;
//       case "Orders":
//         return <ShoppingCart size={15} />;
//       case "Users":
//         return <Users size={15} />;
//       default:
//         return <ListTodo size={15} />;
//     }
//   };

//   // Priority colors
//   const priorityStyle = {
//     High: "bg-red-50 text-red-600",
//     Medium: "bg-yellow-50 text-yellow-700",
//     Low: "bg-green-50 text-green-600",
//   };

//   // Status colors
//   const statusStyle = {
//     Pending: "bg-yellow-50 text-yellow-700",
//     "In Progress": "bg-blue-50 text-blue-600",
//     Completed: "bg-green-50 text-green-600",
//   };

//   const isOverdue = (task) =>
//     task.dueDate &&
//     task.dueDate < new Date().toLocaleDateString("en-CA") &&
//     task.status !== "Completed";

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 md:p-6">
//       {/* Page Header */}
//       <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">To-Do List</h1>
//           <p className="text-sm text-gray-500 mt-1">
//             Manage and track your daily admin tasks
//           </p>
//         </div>

//         <button
//           onClick={() => {
//             resetForm();
//             setShowForm(true);
//           }}
//           className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg transition"
//         >
//           <Plus size={18} />
//           Add New Task
//         </button>
//       </div>

//       {/* Statistics Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
//         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-sm text-gray-500">Total Tasks</p>
//               <h2 className="text-2xl font-bold text-gray-800 mt-2">
//                 {totalTasks}
//               </h2>
//             </div>
//             <div className="bg-indigo-50 text-indigo-600 p-3 rounded-lg">
//               <ListTodo size={23} />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-sm text-gray-500">Pending</p>
//               <h2 className="text-2xl font-bold text-yellow-600 mt-2">
//                 {pendingTasks}
//               </h2>
//             </div>
//             <div className="bg-yellow-50 text-yellow-600 p-3 rounded-lg">
//               <Clock size={23} />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-sm text-gray-500">In Progress</p>
//               <h2 className="text-2xl font-bold text-blue-600 mt-2">
//                 {progressTasks}
//               </h2>
//             </div>
//             <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
//               <CircleAlert size={23} />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-sm text-gray-500">Completed</p>
//               <h2 className="text-2xl font-bold text-green-600 mt-2">
//                 {completedTasks}
//               </h2>
//             </div>
//             <div className="bg-green-50 text-green-600 p-3 rounded-lg">
//               <CheckCircle2 size={23} />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Overdue Information */}
//       {overdueTasks > 0 && (
//         <div className="bg-red-50 border border-red-100 text-red-700 rounded-lg p-4 mb-6 flex items-center gap-3">
//           <CircleAlert size={20} />
//           <p className="text-sm font-medium">
//             You have {overdueTasks} overdue task(s). Please review them.
//           </p>
//         </div>
//       )}

//       {/* Add / Edit Task Form */}
//       {showForm && (
//         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
//           <div className="flex justify-between items-center mb-5">
//             <h2 className="text-lg font-semibold text-gray-800">
//               {editingId ? "Edit Task" : "Create New Task"}
//             </h2>

//             <button
//               onClick={resetForm}
//               className="text-gray-500 hover:text-red-500"
//             >
//               <X size={22} />
//             </button>
//           </div>

//           <form onSubmit={handleSubmit}>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {/* Task Title */}
//               <div className="md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Task Title *
//                 </label>
//                 <input
//                   type="text"
//                   name="title"
//                   value={formData.title}
//                   onChange={handleChange}
//                   placeholder="Enter task title"
//                   required
//                   className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               {/* Description */}
//               <div className="md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Description
//                 </label>
//                 <textarea
//                   name="description"
//                   value={formData.description}
//                   onChange={handleChange}
//                   rows="3"
//                   placeholder="Enter task description"
//                   className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               {/* Category */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Category *
//                 </label>
//                 <select
//                   name="category"
//                   value={formData.category}
//                   onChange={handleChange}
//                   className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
//                 >
//                   <option value="Products">Products</option>
//                   <option value="Orders">Orders</option>
//                   <option value="Users">Users</option>
//                 </select>
//               </div>

//               {/* Related ID */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Related ID
//                 </label>
//                 <input
//                   type="text"
//                   name="relatedId"
//                   value={formData.relatedId}
//                   onChange={handleChange}
//                   placeholder="e.g. PRD-101"
//                   className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               {/* Priority */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Priority *
//                 </label>
//                 <select
//                   name="priority"
//                   value={formData.priority}
//                   onChange={handleChange}
//                   className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
//                 >
//                   <option value="High">High</option>
//                   <option value="Medium">Medium</option>
//                   <option value="Low">Low</option>
//                 </select>
//               </div>

//               {/* Status */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Status *
//                 </label>
//                 <select
//                   name="status"
//                   value={formData.status}
//                   onChange={handleChange}
//                   className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
//                 >
//                   <option value="Pending">Pending</option>
//                   <option value="In Progress">In Progress</option>
//                   <option value="Completed">Completed</option>
//                 </select>
//               </div>

//               {/* Due Date */}
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Due Date
//                 </label>
//                 <input
//                   type="date"
//                   name="dueDate"
//                   value={formData.dueDate}
//                   onChange={handleChange}
//                   className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>
//             </div>

//             {/* Form Buttons */}
//             <div className="flex justify-end gap-3 mt-6">
//               <button
//                 type="button"
//                 onClick={resetForm}
//                 className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white"
//               >
//                 {editingId ? "Update Task" : "Save Task"}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}

//       {/* Search and Filters */}
//       <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//           <div className="relative">
//             <Search
//               size={19}
//               className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//             />
//             <input
//               type="text"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               placeholder="Search tasks..."
//               className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
//             />
//           </div>

//           <select
//             value={categoryFilter}
//             onChange={(e) => setCategoryFilter(e.target.value)}
//             className="border border-gray-200 rounded-lg px-4 py-3 outline-none"
//           >
//             <option value="All">All Categories</option>
//             <option value="Products">Products</option>
//             <option value="Orders">Orders</option>
//             <option value="Users">Users</option>
//           </select>

//           <select
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="border border-gray-200 rounded-lg px-4 py-3 outline-none"
//           >
//             <option value="All">All Status</option>
//             <option value="Pending">Pending</option>
//             <option value="In Progress">In Progress</option>
//             <option value="Completed">Completed</option>
//           </select>
//         </div>
//       </div>

//       {/* Task Table */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
//         <div className="p-5 border-b border-gray-100">
//           <h2 className="text-lg font-semibold text-gray-800">All Tasks</h2>
//           <p className="text-sm text-gray-500 mt-1">
//             View and manage your tasks
//           </p>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full text-left min-w-212.5">
//             <thead className="bg-indigo-900 text-white">
//               <tr>
//                 <th className="px-5 py-4 text-sm">Task</th>
//                 <th className="px-5 py-4 text-sm">Category</th>
//                 <th className="px-5 py-4 text-sm">Priority</th>
//                 <th className="px-5 py-4 text-sm">Due Date</th>
//                 <th className="px-5 py-4 text-sm">Status</th>
//                 <th className="px-5 py-4 text-sm">Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredTasks.length > 0 ? (
//                 filteredTasks.map((task) => (
//                   <tr
//                     key={task.id}
//                     className="border-b border-gray-100 hover:bg-indigo-50/40 transition"
//                   >
//                     {/* Task */}
//                     <td className="px-5 py-4">
//                       <div className="flex items-start gap-2">
//                         {task.status === "Completed" ? (
//                           <CheckCircle2
//                             size={19}
//                             className="text-green-500 mt-0.5"
//                           />
//                         ) : (
//                           <Clock size={19} className="text-gray-400 mt-0.5" />
//                         )}

//                         <div>
//                           <p
//                             className={`font-medium text-sm ${
//                               task.status === "Completed"
//                                 ? "line-through text-gray-400"
//                                 : "text-gray-800"
//                             }`}
//                           >
//                             {task.title}
//                           </p>

//                           {task.description && (
//                             <p className="text-xs text-gray-500 mt-1 max-w-xs">
//                               {task.description}
//                             </p>
//                           )}

//                           {task.relatedId && (
//                             <p className="text-xs text-indigo-600 mt-1">
//                               ID: {task.relatedId}
//                             </p>
//                           )}
//                         </div>
//                       </div>
//                     </td>

//                     {/* Category */}
//                     <td className="px-5 py-4">
//                       <span className="flex items-center gap-2 text-sm text-gray-600">
//                         {getCategoryIcon(task.category)}
//                         {task.category}
//                       </span>
//                     </td>

//                     {/* Priority */}
//                     <td className="px-5 py-4">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-medium ${priorityStyle[task.priority]}`}
//                       >
//                         {task.priority}
//                       </span>
//                     </td>

//                     {/* Due Date */}
//                     <td className="px-5 py-4">
//                       <span
//                         className={`flex items-center gap-2 text-sm ${
//                           isOverdue(task)
//                             ? "text-red-600 font-medium"
//                             : "text-gray-600"
//                         }`}
//                       >
//                         <CalendarDays size={15} />
//                         {task.dueDate || "No date"}
//                       </span>

//                       {isOverdue(task) && (
//                         <p className="text-xs text-red-500 mt-1">Overdue</p>
//                       )}
//                     </td>

//                     {/* Status */}
//                     <td className="px-5 py-4">
//                       <select
//                         value={task.status}
//                         onChange={(e) =>
//                           handleStatusChange(task.id, e.target.value)
//                         }
//                         className={`px-3 py-2 rounded-full text-xs font-medium border-0 outline-none cursor-pointer ${statusStyle[task.status]}`}
//                       >
//                         <option value="Pending">Pending</option>
//                         <option value="In Progress">In Progress</option>
//                         <option value="Completed">Completed</option>
//                       </select>
//                     </td>

//                     {/* Actions */}
//                     <td className="px-5 py-4">
//                       <div className="flex items-center gap-2">
//                         <button
//                           onClick={() => handleEdit(task)}
//                           title="Edit Task"
//                           className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"
//                         >
//                           <Pencil size={17} />
//                         </button>

//                         <button
//                           onClick={() => handleDelete(task.id)}
//                           title="Delete Task"
//                           className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
//                         >
//                           <Trash2 size={17} />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="6" className="text-center py-12">
//                     <ListTodo
//                       size={40}
//                       className="mx-auto text-gray-300 mb-3"
//                     />
//                     <p className="text-gray-500 font-medium">No tasks found</p>
//                     <p className="text-gray-400 text-sm mt-1">
//                       Add a new task or change your filters.
//                     </p>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Table Footer */}
//         <div className="p-4 border-t border-gray-100 text-sm text-gray-500">
//           Showing {filteredTasks.length} of {totalTasks} tasks
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Todo;
