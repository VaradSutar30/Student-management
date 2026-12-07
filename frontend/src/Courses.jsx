
import axios from "axios";
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editCourse, setEditCourse] = useState(null);

  const [formData, setFormData] = useState({
    courseName: "",
    description: "",
    duration: "",
  });

  // Fetch courses
  const fetchCourses = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/courses"
      );
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Add course
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/courses", {
        ...formData,
        duration: Number(formData.duration),
      });

      alert("Course added successfully!");

      setFormData({
        courseName: "",
        description: "",
        duration: "",
      });

      setShowForm(false);
      fetchCourses();
    } catch (error) {
      console.error("Error adding course:", error);
      alert("Failed to add course!");
    }
  };

  // Delete course
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:8080/api/courses/${id}`
      );

      alert("Course deleted successfully!");
      fetchCourses();
    } catch (error) {
      console.error("Error deleting course:", error);
      alert("Failed to delete course!");
    }
  };

  return (
    <div className="p-6 bg-slate-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Course Management
        </h1>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Course
        </button>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm">
              <th className="p-4">ID</th>
              <th className="p-4">Course Name</th>
              <th className="p-4">Description</th>
              <th className="p-4">Duration</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {courses.length > 0 ? (
              courses.map((course) => (
                <tr key={course.id} className="border-b border-slate-100">
                  <td className="p-4">#{course.id}</td>
                  <td className="p-4 font-medium">{course.courseName}</td>
                  <td className="p-4">{course.description}</td>
                  <td className="p-4">{course.duration} Months</td>
                  <td className="p-4">
                    <button
                      onClick={() => setEditCourse({ ...course })}
                      className="text-blue-600 mr-3"
                      title="Edit Course"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(course.id)}
                      className="text-red-600"
                      title="Delete Course"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-10 text-slate-400">
                  No courses found. Add your first course!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Course Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSubmit}
            className="bg-white w-full max-w-lg rounded-xl p-6 space-y-4"
          >
            <h2 className="text-xl font-bold">Add New Course</h2>

            <input
              type="text"
              required
              placeholder="Course Name"
              value={formData.courseName}
              onChange={(e) =>
                setFormData({ ...formData, courseName: e.target.value })
              }
              className="w-full border rounded-lg p-3"
            />

            <textarea
              required
              placeholder="Course Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full border rounded-lg p-3"
            />

            <input
              type="number"
              required
              min="1"
              placeholder="Duration in months"
              value={formData.duration}
              onChange={(e) =>
                setFormData({ ...formData, duration: e.target.value })
              }
              className="w-full border rounded-lg p-3"
            />

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="border px-4 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Save Course
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Courses;
