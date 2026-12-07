
import axios from "axios";
import Courses from "./Courses";
import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Bell,
  Search,
  Plus,
  Menu,
  X,
  Pencil,
  Trash2,
} from "lucide-react";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editStudent, setEditStudent] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    age: "",
  });

  // Fetch students
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:8080/api/students"
      );

      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
      setError("Unable to load students. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/students", {
        ...formData,
        age: Number(formData.age),
      });

      alert("Student added successfully!");

      setFormData({
        name: "",
        email: "",
        course: "",
        age: "",
      });

      setShowForm(false);
      fetchStudents();
    } catch (error) {
      console.error("Error adding student:", error);
      alert("Failed to add student.");
    }
  };

  // Update student
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:8080/api/students/${editStudent.id}`,
        {
          ...editStudent,
          age: Number(editStudent.age),
        }
      );

      alert("Student updated successfully!");

      setEditStudent(null);
      fetchStudents();
    } catch (error) {
      console.error("Error updating student:", error);
      alert("Failed to update student.");
    }
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:8080/api/students/${id}`
      );

      alert("Student deleted successfully!");
      fetchStudents();
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Failed to delete student!");
    }
  };

  // Search students
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // Count unique courses
  const activeCourses = new Set(
    students.map((student) => student.course).filter(Boolean)
  ).size;

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-slate-900 text-white flex-col p-6 shrink-0">

        <h1 className="text-2xl font-bold mb-10 flex items-center gap-2">
          <GraduationCap className="text-blue-400" />
          StudentHub
        </h1>

        <p className="text-slate-400 text-xs mb-4">
          MAIN MENU
        </p>

        <nav className="space-y-3">

          {/* Dashboard */}
          <div
            onClick={() => setActivePage("Dashboard")}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
              activePage === "Dashboard"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </div>

          {/* Students */}
          <div
            onClick={() => setActivePage("Dashboard")}
            className="flex items-center gap-3 p-3 text-slate-300 hover:bg-slate-800 rounded-lg cursor-pointer"
          >
            <Users size={20} />
            Students
          </div>

          {/* Courses */}
          <div
            onClick={() => setActivePage("Courses")}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
              activePage === "Courses"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <BookOpen size={20} />
            Courses
          </div>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        {activePage === "Courses" ? (

          <Courses />

        ) : (

          <>

            {/* Header */}
            <header className="flex justify-between items-center mb-8">

              <div>
                <div className="flex items-center gap-2">
                  <Menu className="md:hidden" />

                  <h2 className="text-2xl font-bold text-slate-800">
                    Dashboard
                  </h2>
                </div>

                <p className="text-slate-500 text-sm mt-1">
                  Welcome to Student Management System
                </p>
              </div>

              <div className="flex items-center gap-4">

                <Bell className="text-slate-600" />

                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  VS
                </div>

                <span className="hidden sm:block font-medium text-slate-700">
                  Varad Sutar
                </span>

              </div>
            </header>

            {/* Statistics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex justify-between">
                  <p className="text-slate-500">Total Students</p>
                  <Users className="text-blue-600" />
                </div>

                <h2 className="text-3xl font-bold mt-3">
                  {students.length}
                </h2>

                <p className="text-sm text-slate-400 mt-2">
                  Registered students
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex justify-between">
                  <p className="text-slate-500">Active Courses</p>
                  <GraduationCap className="text-purple-600" />
                </div>

                <h2 className="text-3xl font-bold mt-3">
                  {activeCourses}
                </h2>

                <p className="text-sm text-slate-400 mt-2">
                  Unique courses
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex justify-between">
                  <p className="text-slate-500">New Admissions</p>
                  <BookOpen className="text-green-600" />
                </div>

                <h2 className="text-3xl font-bold mt-3">
                  {students.length}
                </h2>

                <p className="text-sm text-slate-400 mt-2">
                  Total registered records
                </p>
              </div>

            </section>

            {/* Students Section */}
            <section className="bg-white rounded-xl shadow-sm p-6">

              <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">

                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    Students List
                  </h2>

                  <p className="text-slate-500 text-sm mt-1">
                    Manage your student records
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg transition"
                >
                  <Plus size={18} />
                  Add Student
                </button>

              </div>

              {/* Search */}
              <div className="relative mb-5">

                <Search
                  className="absolute left-3 top-3 text-slate-400"
                  size={18}
                />

                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full sm:w-80 border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                />

              </div>

              {/* Students Table */}
              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-sm">
                      <th className="p-4">ID</th>
                      <th className="p-4">Name</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Course</th>
                      <th className="p-4">Age</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody>

                    {loading ? (

                      <tr>
                        <td colSpan="6" className="text-center p-10 text-blue-600">
                          Loading students...
                        </td>
                      </tr>

                    ) : error ? (

                      <tr>
                        <td colSpan="6" className="text-center p-10 text-red-500">
                          {error}

                          <button
                            type="button"
                            onClick={fetchStudents}
                            className="block mx-auto mt-3 text-blue-600 underline"
                          >
                            Try again
                          </button>
                        </td>
                      </tr>

                    ) : filteredStudents.length > 0 ? (

                      filteredStudents.map((student) => (

                        <tr
                          key={student.id}
                          className="border-b border-slate-100 hover:bg-slate-50"
                        >

                          <td className="p-4">
                            #{student.id}
                          </td>

                          <td className="p-4 font-medium text-slate-800">
                            {student.name}
                          </td>

                          <td className="p-4 text-slate-600">
                            {student.email}
                          </td>

                          <td className="p-4 text-slate-600">
                            {student.course}
                          </td>

                          <td className="p-4 text-slate-600">
                            {student.age}
                          </td>

                          <td className="p-4">

                            <div className="flex items-center gap-4">

                              {/* Edit Button */}
                              <button
                                type="button"
                                onClick={() => setEditStudent({ ...student })}
                                className="text-blue-600 hover:text-blue-800 cursor-pointer"
                                title="Edit Student"
                              >
                                <Pencil size={18} />
                              </button>

                              {/* Delete Button */}
                              <button
                                type="button"
                                onClick={() => handleDelete(student.id)}
                                className="text-red-600 hover:text-red-800 cursor-pointer"
                                title="Delete Student"
                              >
                                <Trash2 size={18} />
                              </button>

                            </div>

                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>
                        <td colSpan="6" className="text-center p-10 text-slate-400">
                          {searchTerm
                            ? "No matching students found."
                            : "No students found. Add your first student!"}
                        </td>
                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            </section>

          </>

        )}

      </main>

      {/* ADD STUDENT MODAL */}
      {activePage === "Dashboard" && showForm && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-xl font-bold text-slate-800">
                Add New Student
              </h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-slate-500 hover:text-red-500"
              >
                <X size={22} />
              </button>

            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1">
                  Student Name
                </label>

                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter student name"
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Email
                </label>

                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Enter email address"
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Course
                </label>

                <input
                  type="text"
                  required
                  value={formData.course}
                  onChange={(e) =>
                    setFormData({ ...formData, course: e.target.value })
                  }
                  placeholder="Enter course name"
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Age
                </label>

                <input
                  type="number"
                  required
                  min="1"
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({ ...formData, age: e.target.value })
                  }
                  placeholder="Enter age"
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 border rounded-lg hover:bg-slate-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Save Student
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* EDIT STUDENT MODAL */}
      {activePage === "Dashboard" && editStudent && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-xl font-bold text-slate-800">
                Edit Student
              </h2>

              <button
                type="button"
                onClick={() => setEditStudent(null)}
                className="text-slate-500 hover:text-red-500"
              >
                <X size={22} />
              </button>

            </div>

            <form onSubmit={handleUpdate} className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1">
                  Student Name
                </label>

                <input
                  type="text"
                  required
                  value={editStudent.name}
                  onChange={(e) =>
                    setEditStudent({
                      ...editStudent,
                      name: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Email
                </label>

                <input
                  type="email"
                  required
                  value={editStudent.email}
                  onChange={(e) =>
                    setEditStudent({
                      ...editStudent,
                      email: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Course
                </label>

                <input
                  type="text"
                  required
                  value={editStudent.course}
                  onChange={(e) =>
                    setEditStudent({
                      ...editStudent,
                      course: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Age
                </label>

                <input
                  type="number"
                  required
                  min="1"
                  value={editStudent.age}
                  onChange={(e) =>
                    setEditStudent({
                      ...editStudent,
                      age: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => setEditStudent(null)}
                  className="px-5 py-2.5 border rounded-lg hover:bg-slate-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Update Student
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;
