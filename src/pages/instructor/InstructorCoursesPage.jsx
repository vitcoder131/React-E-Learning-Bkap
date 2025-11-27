import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom"; // <-- THÊM useLocation
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Users,
  Star,
  Clock,
  DollarSign,
  BookOpen,
  TrendingUp,
  Grid3x3,
  List,
  Award,
  PlayCircle,
  FileText,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import courseApi from "../../api/courseApi";

export default function InstructorCoursesPage({ onNavigate }) {
  const navigate = useNavigate();

  // ===== GET categoryId FROM URL =====
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoryIdFromUrl = queryParams.get("categoryId");

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [menuOpen, setMenuOpen] = useState(null);

  const handleNavigate = (path, courseId = null) => {
    if (path === "detail" && courseId) {
      navigate(`/instructor/course/${courseId}`);
    } else if (path === "create") {
      navigate("/instructor/course/create");
    } else if (path === "edit" && courseId) {
      navigate(`/instructor/course/${courseId}/edit`);
    } else if (onNavigate) {
      onNavigate(path, courseId);
    }
  };

  // ===== FETCH COURSES =====
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);

        const response = await courseApi.getByInstructor();
        let courseData = [];

        if (Array.isArray(response)) {
          courseData = response;
        } else if (response?.data && Array.isArray(response.data)) {
          courseData = response.data;
        }

        setCourses(courseData);
      } catch (error) {
        console.error("❌ Lỗi tải khóa học:", error);
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // ===== FILTER & SEARCH (ĐÃ THÊM FILTER CATEGORY) =====
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "all" || course.status === filterStatus;

    const matchesCategory =
      !categoryIdFromUrl || course.category?.id == categoryIdFromUrl;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  // ===== STATS =====
  const totalStudents = courses.reduce((sum, c) => sum + (c.students || 0), 0);
  const totalRevenue = courses.reduce((sum, c) => sum + (c.revenue || 0), 0);
  const publishedCourses = courses.filter(
    (c) => c.status === "published"
  ).length;
  const avgRating =
    courses.length > 0
      ? (
          courses.reduce((sum, c) => sum + (c.rating || 0), 0) /
          courses.filter((c) => c.rating > 0).length
        ).toFixed(1)
      : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* ===== HEADER ===== */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Slide & Bài giảng của tôi
          </h1>

          {/* ⭐ Nếu có category filter thì hiển thị tên */}
          {categoryIdFromUrl && (
            <p className="text-blue-600 font-semibold text-lg">
              Đang lọc theo danh mục: #{categoryIdFromUrl}
            </p>
          )}
        </div>

        {/* ===== STATS ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            icon={<BookOpen className="w-6 h-6" />}
            label="Tổng Slide & Bài giảng"
            value={courses.length}
            subValue={`${publishedCourses} đã xuất bản`}
            color="blue"
          />
          <StatsCard
            icon={<Users className="w-6 h-6" />}
            label="Tổng học viên"
            value={totalStudents.toLocaleString()}
            subValue="Đang hoạt động"
            color="purple"
          />
          <StatsCard
            icon={<DollarSign className="w-6 h-6" />}
            label="Doanh thu"
            value={`${(totalRevenue / 1000000).toFixed(1)}M₫`}
            subValue="Tổng qua các khóa học"
            color="green"
          />
          <StatsCard
            icon={<Star className="w-6 h-6" />}
            label="Đánh giá TB"
            value={avgRating || "N/A"}
            subValue={`${courses.reduce(
              (sum, c) => sum + (c.reviews || 0),
              0
            )} đánh giá`}
            color="yellow"
          />
        </div>

        {/* ===== TOOLBAR ===== */}
        <div className="bg-white rounded-2xl p-4 shadow-lg mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm khóa học..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filter Status */}
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl bg-white cursor-pointer"
              >
                <option value="all">Tất cả ({courses.length})</option>
                <option value="published">
                  Đã xuất bản ({publishedCourses})
                </option>
                <option value="draft">
                  Bản nháp ({courses.length - publishedCourses})
                </option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex gap-1 p-1 bg-gray-100 rounded-xl">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg ${
                    viewMode === "grid"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600"
                  }`}
                >
                  <Grid3x3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg ${
                    viewMode === "list"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600"
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              {/* Add Course */}
              <button
                onClick={() => handleNavigate("create")}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:scale-105"
              >
                <Plus className="w-5 h-5" />
                Tạo khóa học
              </button>
            </div>
          </div>
        </div>

        {/* ===== COURSES LIST ===== */}
        {filteredCourses.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-xl">
            <BookOpen className="w-20 h-20 mx-auto mb-4 text-gray-300" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {searchTerm ? "Không tìm thấy khóa học" : "Chưa có khóa học nào"}
            </h3>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-4"
            }
          >
            {filteredCourses.map((course) =>
              viewMode === "grid" ? (
                <CourseCardGrid
                  key={course.id}
                  course={course}
                  menuOpen={menuOpen}
                  setMenuOpen={setMenuOpen}
                  onView={() => handleNavigate("detail", course.id)}
                  onEdit={() => handleNavigate("edit", course.id)}
                  onDelete={async (courseId) => {
                    if (window.confirm(`Xóa khóa học "${course.title}"?`)) {
                      try {
                        await courseApi.delete(courseId);
                        setCourses(courses.filter((c) => c.id !== courseId));
                      } catch (e) {
                        alert("Lỗi khi xóa");
                      }
                    }
                  }}
                />
              ) : (
                <CourseCardList
                  key={course.id}
                  course={course}
                  menuOpen={menuOpen}
                  setMenuOpen={setMenuOpen}
                  onView={() => handleNavigate("detail", course.id)}
                  onEdit={() => handleNavigate("edit", course.id)}
                  onDelete={async (courseId) => {
                    if (window.confirm(`Xóa khóa học "${course.title}"?`)) {
                      try {
                        await courseApi.delete(courseId);
                        setCourses(courses.filter((c) => c.id !== courseId));
                      } catch (e) {
                        alert("Lỗi khi xóa");
                      }
                    }
                  }}
                />
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ===== COMPONENTS (KHÔNG ĐỤNG VÀO UI CỦA BẠN) =====

function StatsCard({ icon, label, value, subValue, color }) {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    green: "from-green-500 to-green-600",
    yellow: "from-yellow-500 to-yellow-600",
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer">
      <div
        className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color]} rounded-xl flex items-center justify-center text-white mb-4`}
      >
        {icon}
      </div>
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
      <div className="text-xs text-gray-500">{subValue}</div>
    </div>
  );
}

function CourseCardGrid({
  course,
  menuOpen,
  setMenuOpen,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all">
      <div
        className="relative h-48 overflow-hidden cursor-pointer"
        onClick={onView}
      >
        <img
          src={
            course.image_url ||
            "https://via.placeholder.com/400x300?text=Course"
          }
          className="w-full h-full object-cover hover:scale-110 transition-transform"
        />
      </div>

      <div className="p-5">
        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
          {course.category?.name || "Chưa phân loại"}
        </span>
        <h3 className="font-bold text-gray-800 my-2 line-clamp-2">
          {course.title}
        </h3>
        <p className="text-gray-600 line-clamp-2">{course.description}</p>
      </div>
    </div>
  );
}

function CourseCardList({ course }) {
  return <div></div>;
}
