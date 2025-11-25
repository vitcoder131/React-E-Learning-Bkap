import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
  AlertCircle
} from "lucide-react";
import courseApi from "../../api/courseApi";

// Props: onNavigate - function để điều hướng, format: onNavigate(path, courseId)
export default function InstructorCoursesPage({ onNavigate }) {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [menuOpen, setMenuOpen] = useState(null);

  // Hàm xử lý điều hướng
  const handleNavigate = (path, courseId = null) => {
    if (path === 'detail' && courseId) {
      navigate(`/instructor/course/${courseId}`);
    } else if (path === 'create') {
      navigate('/instructor/course/create');
    } else if (path === 'edit' && courseId) {
      navigate(`/instructor/course/${courseId}/edit`);
    } else if (onNavigate) {
      onNavigate(path, courseId);
    } else {
      // Fallback nếu không có onNavigate prop
      console.log('Navigate to:', path, courseId ? `Course ID: ${courseId}` : '');
      if (courseId) {
        alert(`Điều hướng đến chi tiết khóa học ID: ${courseId}`);
      }
    }
  };

  // ===== FETCH COURSES FROM BACKEND =====
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        // Gọi API lấy khóa học của giảng viên hiện tại
        const response = await courseApi.getByInstructor();
        
        console.log('InstructorCoursesPage - Full API Response:', response);
        
        // Xử lý response - có thể là array trực tiếp hoặc object có chứa data
        let courseData = [];
        if (Array.isArray(response)) {
          // Trường hợp response trả về array trực tiếp
          courseData = response;
        } else if (response && response.data && Array.isArray(response.data)) {
          // Trường hợp response là object có chứa data array
          courseData = response.data;
        } else {
          console.warn('⚠️ Định dạng response không mong đợi:', response);
          courseData = [];
        }
        
        setCourses(courseData);
        console.log('✅ Courses loaded:', courseData.length, 'items');
        
      } catch (error) {
        console.error("❌ Lỗi tải khóa học:", error.message);
        console.error("❌ Full error:", error);
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchCourses();
  }, []);

  // ===== FILTER & SEARCH =====
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || course.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // ===== STATS =====
  const totalStudents = courses.reduce((sum, c) => sum + (c.students || 0), 0);
  const totalRevenue = courses.reduce((sum, c) => sum + (c.revenue || 0), 0);
  const publishedCourses = courses.filter(c => c.status === 'published').length;
  const avgRating = courses.length > 0 
    ? (courses.reduce((sum, c) => sum + (c.rating || 0), 0) / courses.filter(c => c.rating > 0).length).toFixed(1)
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
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Slide & Bài giảng của tôi</h1>
         
        </div>

        {/* ===== STATS CARDS ===== */}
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
            subValue={`${courses.reduce((sum, c) => sum + (c.reviews || 0), 0)} đánh giá`}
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
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <div className="flex gap-2">
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white cursor-pointer"
              >
                <option value="all">Tất cả ({courses.length})</option>
                <option value="published">Đã xuất bản ({publishedCourses})</option>
                <option value="draft">Bản nháp ({courses.length - publishedCourses})</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex gap-1 p-1 bg-gray-100 rounded-xl">
                <button 
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "grid" 
                      ? "bg-white text-blue-600 shadow-sm" 
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                  title="Hiển thị dạng lưới"
                >
                  <Grid3x3 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "list" 
                      ? "bg-white text-blue-600 shadow-sm" 
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                  title="Hiển thị dạng danh sách"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              {/* Add Course Button */}
              <button 
                onClick={() => handleNavigate('create')}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 whitespace-nowrap"
              >
                <Plus className="w-5 h-5" />
                Tạo khóa học
              </button>
            </div>
          </div>
        </div>

        {/* ===== COURSES GRID/LIST ===== */}
        {filteredCourses.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-xl">
            <BookOpen className="w-20 h-20 mx-auto mb-4 text-gray-300" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {searchTerm ? "Không tìm thấy khóa học" : "Chưa có khóa học nào"}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm 
                ? "Thử tìm kiếm với từ khóa khác" 
                : "Hãy tạo khóa học đầu tiên của bạn"}
            </p>
            {!searchTerm && (
              <button 
                onClick={() => handleNavigate('create')}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:shadow-xl transition-all inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Tạo khóa học mới
              </button>
            )}
          </div>
        ) : (
          <div className={
            viewMode === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }>
            {filteredCourses.map((course) => (
              viewMode === "grid" ? (
                <CourseCardGrid 
                  key={course.id} 
                  course={course} 
                  menuOpen={menuOpen}
                  setMenuOpen={setMenuOpen}
                  onView={() => handleNavigate('detail', course.id)}
                  onEdit={() => handleNavigate('edit', course.id)}
                  onDelete={async (courseId) => {
                    if (window.confirm(`Bạn có chắc muốn xóa khóa học "${course.title}"?`)) {
                      try {
                        await courseApi.delete(courseId);
                        setCourses(courses.filter(c => c.id !== courseId));
                        alert('Đã xóa khóa học thành công');
                      } catch (error) {
                        alert('Lỗi khi xóa khóa học: ' + error.message);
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
                  onView={() => handleNavigate('detail', course.id)}
                  onEdit={() => handleNavigate('edit', course.id)}
                  onDelete={async (courseId) => {
                    if (window.confirm(`Bạn có chắc muốn xóa khóa học "${course.title}"?`)) {
                      try {
                        await courseApi.delete(courseId);
                        setCourses(courses.filter(c => c.id !== courseId));
                        alert('Đã xóa khóa học thành công');
                      } catch (error) {
                        alert('Lỗi khi xóa khóa học: ' + error.message);
                      }
                    }
                  }}
                />
              )
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ===== STATS CARD COMPONENT =====
function StatsCard({ icon, label, value, subValue, color }) {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    green: "from-green-500 to-green-600",
    yellow: "from-yellow-500 to-yellow-600"
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
      <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color]} rounded-xl flex items-center justify-center text-white mb-4 shadow-lg`}>
        {icon}
      </div>
      <div className="text-3xl font-bold text-gray-800 mb-1">{value}</div>
      <div className="text-sm text-gray-600 font-medium">{label}</div>
      <div className="text-xs text-gray-500 mt-1">{subValue}</div>
    </div>
  );
}

// ===== COURSE CARD GRID VIEW =====
function CourseCardGrid({ course, menuOpen, setMenuOpen, onView, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
      {/* Image */}
      <div 
        className="relative h-48 overflow-hidden cursor-pointer"
        onClick={onView}
      >
        <img 
          src={course.image_url || 'https://via.placeholder.com/400x300?text=Course'} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Course'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${
            course.status === 'published' 
              ? 'bg-green-500 text-white' 
              : 'bg-gray-600 text-white'
          }`}>
            {course.status === 'published' ? '✓ Đã xuất bản' : '📝 Bản nháp'}
          </span>
        </div>

        {/* Menu Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen(menuOpen === course.id ? null : course.id);
          }}
          className="absolute top-3 right-3 p-2 bg-white/95 hover:bg-white rounded-lg shadow-lg transition-all hover:scale-110"
        >
          <MoreVertical className="w-4 h-4 text-gray-700" />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-3">
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
            {course.category?.name || 'Chưa phân loại'}
          </span>
        </div>

        <h3 
          className="font-bold text-gray-800 mb-2 line-clamp-2 cursor-pointer hover:text-blue-600 transition-colors min-h-[3.5rem]"
          onClick={onView}
        >
          {course.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 min-h-[2.5rem]">
          {course.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="w-4 h-4 flex-shrink-0" />
            <span className="font-medium">{(course.students || 0).toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <PlayCircle className="w-4 h-4 flex-shrink-0" />
            <span className="font-medium">{course.lessons || 0} bài</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 flex-shrink-0" />
            <span className="font-medium">{course.rating || "N/A"}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span className="font-medium">{course.duration || "N/A"}</span>
          </div>
        </div>
      </div>

      {/* Dropdown Menu */}
      {menuOpen === course.id && (
        <div className="px-5 pb-5">
          <div className="flex gap-2 pt-3 border-t border-gray-100">
            <button 
              onClick={onView}
              className="flex-1 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 text-sm"
            >
              <Eye className="w-4 h-4" />
              Xem
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="flex-1 px-3 py-2 bg-purple-50 hover:bg-purple-100 text-purple-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 text-sm"
            >
              <Edit className="w-4 h-4" />
              Sửa
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onDelete(course.id);
              }}
              className="flex-1 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 text-sm"
            >
              <Trash2 className="w-4 h-4" />
              Xóa
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ===== COURSE CARD LIST VIEW =====
function CourseCardList({ course, menuOpen, setMenuOpen, onView, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
      <div className="flex flex-col sm:flex-row">
        {/* Image */}
        <div 
          className="relative w-full sm:w-64 h-48 flex-shrink-0 overflow-hidden cursor-pointer"
          onClick={onView}
        >
          <img 
            src={course.image_url || 'https://via.placeholder.com/400x300?text=Course'} 
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Course'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
          
          {/* Status Badge */}
          <div className="absolute top-3 left-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-lg ${
              course.status === 'published' 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-600 text-white'
            }`}>
              {course.status === 'published' ? '✓ Đã xuất bản' : '📝 Bản nháp'}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                {course.category?.name || 'Chưa phân loại'}
              </span>
              <h3 
                className="font-bold text-xl text-gray-800 mt-2 mb-2 cursor-pointer hover:text-blue-600 transition-colors"
                onClick={onView}
              >
                {course.title}
              </h3>
              <p className="text-gray-600 line-clamp-2">
                {course.description}
              </p>
            </div>

            {/* Menu Button */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen(menuOpen === course.id ? null : course.id);
              }}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors ml-4 flex-shrink-0"
            >
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
            <StatItem icon={<Users className="w-4 h-4" />} label="Học viên" value={(course.students || 0).toLocaleString()} />
            <StatItem icon={<PlayCircle className="w-4 h-4" />} label="Bài giảng" value={course.lessons || 0} />
            <StatItem icon={<Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />} label="Đánh giá" value={course.rating || "N/A"} />
            <StatItem icon={<Clock className="w-4 h-4" />} label="Thời lượng" value={course.duration || "N/A"} />
          </div>

          {/* Dropdown Menu */}
          {menuOpen === course.id && (
            <div className="flex gap-2 pt-4 border-t border-gray-100">
              <button 
                onClick={onView}
                className="flex-1 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" />
                Xem chi tiết
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit();
                }}
                className="flex-1 px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Edit className="w-4 h-4" />
                Chỉnh sửa
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(course.id);
                }}
                className="flex-1 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Xóa
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ===== STAT ITEM COMPONENT =====
function StatItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-2">
      <div className="text-gray-600 flex-shrink-0">{icon}</div>
      <div>
        <div className="text-xs text-gray-500">{label}</div>
        <div className="font-semibold text-gray-800">{value}</div>
      </div>
    </div>
  );
}