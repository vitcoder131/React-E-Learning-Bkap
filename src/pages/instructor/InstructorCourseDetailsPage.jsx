import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  Star,
  PlayCircle,
  Clock,
  DollarSign,
  Edit,
  Trash2,
  Plus,
  MoreVertical,
  Eye,
  Download,
  TrendingUp,
  BookOpen,
  Award,
  MessageSquare,
  BarChart3,
  Calendar,
  CheckCircle,
  FileText,
  Video
} from "lucide-react";
import courseApi from "../../api/courseApi";
import lessonApi from "../../api/lessonApi";

// Props: courseId, onNavigate
export default function InstructorCourseDetailsPage({ courseId, onNavigate }) {
  const navigate = useNavigate();
  const { id } = useParams(); // Get course ID from URL params
  const actualCourseId = id || courseId;
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("lessons");
  const [menuOpen, setMenuOpen] = useState(null);

  // Hàm xử lý điều hướng
  const handleNavigate = (path, id = null) => {
    if (path === 'courses') {
      navigate('/instructor/courses');
    } else if (path === 'edit' && id) {
      navigate(`/instructor/course/${id}/edit`);
    } else if (path === 'create-lesson' && id) {
      navigate(`/instructor/course/${id}/lesson/create`);
    } else if (path === 'lesson' && id) {
      // LƯU COURSE ID VÀO LOCALSTORAGE trước khi navigate sang LessonPage
      localStorage.setItem('lastCourseId', String(actualCourseId));
      console.log('💾 Saved course ID to localStorage:', actualCourseId);
      navigate(`/instructor/lesson/${id}`);
    } else if (path === 'edit-lesson' && id) {
      navigate(`/instructor/lesson/${id}/edit`);
    } else if (onNavigate) {
      onNavigate(path, id);
    } else {
      console.log('Navigate to:', path, id ? `ID: ${id}` : '');
    }
  };

  // ===== FETCH FROM BACKEND =====
  useEffect(() => {
    const fetchCourseAndLessons = async () => {
      try {
        setLoading(true);
        
        // Gọi API lấy chi tiết khóa học
        const courseResponse = await courseApi.getById(actualCourseId);
        
        if (courseResponse.data) {
          setCourse(courseResponse.data);
          
          // Fetch lessons cho khóa học này
          try {
            // Lấy tất cả lessons từ backend
            const lessonsData = await lessonApi.getAll();
            console.log('📚 All lessons data:', lessonsData);
            console.log('📌 Actual course ID:', actualCourseId, typeof actualCourseId);
            
            // LOG chi tiết status của mỗi lesson
            console.log('🔍 DETAIL STATUS CHECK:');
            if (Array.isArray(lessonsData) && lessonsData.length > 0) {
              const firstLesson = lessonsData[0];
              console.log('📋 First lesson ALL FIELDS:');
              Object.entries(firstLesson).forEach(([key, value]) => {
                console.log(`  ${key}:`, value);
              });
            }
            (Array.isArray(lessonsData) ? lessonsData : []).forEach((lesson, idx) => {
              console.log(`  Lesson ${idx}: "${lesson.title}"`, {
                allKeys: Object.keys(lesson).join(', ')
              });
            });
            
            // Filter lessons theo course ID
            // Backend trả về lesson.courses là OBJECT (not array!)
            let filteredLessons = (Array.isArray(lessonsData) ? lessonsData : [])
              .filter(l => {
                // lesson.courses là object, không phải array
                if (!l.courses) return false;
                
                // Nếu là array, check .some()
                if (Array.isArray(l.courses)) {
                  return l.courses.some(c => String(c.id) === String(actualCourseId));
                }
                
                // Nếu là object, check trực tiếp
                return String(l.courses.id) === String(actualCourseId);
              });
            
            console.log('📊 FILTERED LESSONS STATUS:');
            console.log(`  Published (status === 'published'): ${filteredLessons.filter(l => l.status === 'published').length}`);
            console.log(`  Draft (status === 'draft'): ${filteredLessons.filter(l => l.status === 'draft').length}`);
            
            // Fallback: nếu filter không được, show tất cả lessons
            if (filteredLessons.length === 0) {
              console.warn('⚠️ No lessons found with filter, showing all lessons as fallback');
              filteredLessons = lessonsData;
            }
            
            setLessons(filteredLessons);
            console.log('✅ Lessons loaded for course:', filteredLessons?.length || 0, 'items');
          } catch (lessonError) {
            console.warn('⚠️ Lỗi tải bài giảng:', lessonError.message);
            console.warn('Error details:', lessonError);
            setLessons([]);
          }
        } else {
          setCourse(null);
          setLessons([]);
        }
        
      } catch (error) {
        console.error("❌ Lỗi tải khóa học:", error.message);
        setCourse(null);
        setLessons([]);
      } finally {
        setLoading(false);
      }
    };
    
    if (actualCourseId) {
      fetchCourseAndLessons();
    }
  }, [actualCourseId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          <button 
            className="flex items-center gap-2 px-4 py-2 mb-6 text-blue-600 hover:text-blue-700 font-semibold transition-colors group bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-200"
            onClick={() => handleNavigate('courses')}
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Quay lại danh sách khóa học
          </button>
          <div className="bg-white rounded-3xl p-12 text-center shadow-xl">
            <FileText className="w-20 h-20 mx-auto mb-4 text-gray-400" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Khóa học không tồn tại</h3>
            <p className="text-gray-600">Khóa học có ID "{courseId}" không tìm thấy trên hệ thống</p>
          </div>
        </div>
      </div>
    );
  }

  // ⚠️ API không trả về status field, nên hiển thị tất cả lessons như published
  const publishedLessons = lessons;
  const draftLessons = [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* ===== BACK BUTTON ===== */}
        <button 
          className="flex items-center gap-2 px-4 py-2 mb-6 text-blue-600 hover:text-blue-700 font-semibold transition-colors group bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-200"
          onClick={() => handleNavigate('courses')}
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Quay lại danh sách khóa học
        </button>

        {/* ===== COURSE HEADER ===== */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl mb-8">
          {/* Cover Image */}
          <div className="relative h-80 overflow-hidden">
            <img 
              src={course.image_url} 
              alt={course.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            
            {/* Course Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                  course.status === 'published' 
                    ? 'bg-green-500' 
                    : 'bg-gray-600'
                }`}>
                  {course.status === 'published' ? '✓ Đã xuất bản' : '📝 Bản nháp'}
                </span>
                <span className="px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold">
                  {course.category?.name || 'Chưa phân loại'}
                </span>
              </div>
              <h1 className="text-4xl font-bold mb-3">{course.title}</h1>
              <p className="text-white/90 text-lg max-w-3xl">{course.description}</p>
            </div>

            {/* Action Buttons */}
            <div className="absolute top-6 right-6 flex gap-3">
              <button 
                onClick={() => handleNavigate('edit', course.id)}
                className="p-3 bg-white/95 hover:bg-white rounded-2xl shadow-lg transition-all hover:scale-110"
              >
                <Edit className="w-5 h-5 text-gray-700" />
              </button>
              <button 
                onClick={() => {
                  if (window.confirm(`Bạn có chắc muốn xóa khóa học "${course.title}"?`)) {
                    (async () => {
                      try {
                        await courseApi.delete(course.id);
                        alert('Đã xóa khóa học thành công');
                        handleNavigate('courses');
                      } catch (error) {
                        alert('Lỗi khi xóa khóa học: ' + error.message);
                      }
                    })();
                  }
                }}
                className="p-3 bg-white/95 hover:bg-white rounded-2xl shadow-lg transition-all hover:scale-110"
              >
                <Trash2 className="w-5 h-5 text-red-600" />
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 p-6 bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="text-center">
              <Users className="w-6 h-6 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl font-bold text-gray-800">{(course.students || 0).toLocaleString()}</div>
              <div className="text-xs text-gray-600">Học viên</div>
            </div>
            <div className="text-center">
              <PlayCircle className="w-6 h-6 mx-auto mb-2 text-purple-600" />
              <div className="text-2xl font-bold text-gray-800">{lessons.length}</div>
              <div className="text-xs text-gray-600">Bài giảng</div>
            </div>
            <div className="text-center">
              <Star className="w-6 h-6 mx-auto mb-2 text-yellow-500 fill-yellow-500" />
              <div className="text-2xl font-bold text-gray-800">{course.rating || "0"}</div>
              <div className="text-xs text-gray-600">{course.reviews || 0} đánh giá</div>
            </div>
            <div className="text-center">
              <Clock className="w-6 h-6 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold text-gray-800">
                {course.duration ? course.duration.split(" ")[0] : "0"}
              </div>
              <div className="text-xs text-gray-600">Giờ học</div>
            </div>
            <div className="text-center">
              <TrendingUp className="w-6 h-6 mx-auto mb-2 text-orange-600" />
              <div className="text-2xl font-bold text-gray-800">{course.completionRate || 0}%</div>
              <div className="text-xs text-gray-600">Hoàn thành</div>
            </div>
            <div className="text-center">
              <Award className="w-6 h-6 mx-auto mb-2 text-pink-600" />
              <div className="text-2xl font-bold text-gray-800">{course.certificates || 0}</div>
              <div className="text-xs text-gray-600">Chứng chỉ</div>
            </div>
            <div className="text-center">
              <DollarSign className="w-6 h-6 mx-auto mb-2 text-emerald-600" />
              <div className="text-lg font-bold text-gray-800">{((course.revenue || 0) / 1000000).toFixed(1)}M</div>
              <div className="text-xs text-gray-600">Doanh thu (₫)</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ===== MAIN CONTENT ===== */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="bg-white rounded-2xl p-2 shadow-lg flex gap-2">
              <button 
                onClick={() => setActiveTab('lessons')}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                  activeTab === 'lessons' 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <PlayCircle className="w-5 h-5 inline mr-2" />
                Bài giảng ({lessons.length})
              </button>
              <button 
                onClick={() => setActiveTab('students')}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                  activeTab === 'students' 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Users className="w-5 h-5 inline mr-2" />
                Học viên
              </button>
              <button 
                onClick={() => setActiveTab('reviews')}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                  activeTab === 'reviews' 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <MessageSquare className="w-5 h-5 inline mr-2" />
                Đánh giá
              </button>
            </div>

            {/* Lessons Tab */}
            {activeTab === 'lessons' && (
              <div className="space-y-4">
                {/* Add Lesson Button */}
                <button 
                  onClick={() => handleNavigate('create-lesson', course.id)}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Thêm bài giảng mới
                </button>

                {/* Published Lessons */}
                {publishedLessons.length > 0 && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      Đã xuất bản ({publishedLessons.length})
                    </h3>
                    <div className="space-y-3">
                      {publishedLessons.map((lesson) => (
                        <LessonCard
                          key={lesson.id}
                          lesson={lesson}
                          menuOpen={menuOpen}
                          setMenuOpen={setMenuOpen}
                          onView={() => handleNavigate('lesson', lesson.id)}
                          onEdit={() => handleNavigate('edit-lesson', lesson.id)}
                          onDelete={async (lessonId) => {
                            if (window.confirm(`Bạn có chắc muốn xóa bài giảng "${lesson.title}"?`)) {
                              try {
                                await lessonApi.delete(lessonId);
                                setLessons(lessons.filter(l => l.id !== lessonId));
                                alert('Đã xóa bài giảng thành công');
                              } catch (error) {
                                alert('Lỗi khi xóa bài giảng: ' + error.message);
                              }
                            }
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Draft Lessons */}
                {draftLessons.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-orange-600" />
                      Bản nháp ({draftLessons.length})
                    </h3>
                    <div className="space-y-3">
                      {draftLessons.map((lesson) => (
                        <div 
                          key={lesson.id}
                          className="bg-gray-50 rounded-2xl p-5 border-2 border-dashed border-gray-300 hover:border-gray-400 transition-all cursor-pointer opacity-75 hover:opacity-100"
                          onClick={() => handleNavigate('lesson', lesson.id)}
                        >
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-gray-400 rounded-xl flex items-center justify-center text-white font-bold">
                              {lesson.order}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-bold text-gray-800 mb-1">{lesson.title}</h4>
                              <p className="text-sm text-gray-600 mb-2">{lesson.description}</p>
                              <div className="flex items-center gap-3 text-sm text-gray-500">
                                <Clock className="w-4 h-4 inline" />
                                {lesson.duration}
                                <span className="px-2 py-0.5 bg-orange-100 text-orange-600 rounded-full text-xs font-semibold">
                                  Chưa xuất bản
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* No Lessons */}
                {lessons.length === 0 && (
                  <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
                    <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Chưa có bài giảng nào</h3>
                    <p className="text-gray-600 mb-4">Hãy thêm bài giảng đầu tiên cho khóa học này</p>
                  </div>
                )}
              </div>
            )}

            {/* Students Tab */}
            {activeTab === 'students' && (
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <Users className="w-20 h-20 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">Danh sách học viên</h3>
                <p className="text-gray-600">Tính năng đang được phát triển...</p>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <MessageSquare className="w-20 h-20 mx-auto mb-4 text-gray-300" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">Đánh giá từ học viên</h3>
                <p className="text-gray-600">Tính năng đang được phát triển...</p>
              </div>
            )}
          </div>

          {/* ===== SIDEBAR ===== */}
          <div className="space-y-6">
            {/* Course Info */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Thông tin khóa học
              </h3>
              <div className="space-y-3">
                <InfoRow label="Giá" value={`${((course.price || 0) / 1000).toFixed(0)}K₫`} />
                <InfoRow label="Cấp độ" value={course.level || "N/A"} />
                <InfoRow label="Ngôn ngữ" value={course.language || "N/A"} />
                <InfoRow label="Thời lượng" value={course.duration || "N/A"} />
                <InfoRow label="Tạo ngày" value={course.createdAt || "N/A"} />
                <InfoRow label="Cập nhật" value={course.updatedAt || "N/A"} />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 shadow-lg text-white">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Thống kê nhanh
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>Tỷ lệ hoàn thành</span>
                    <span className="font-bold">{course.completionRate || 0}%</span>
                  </div>
                  <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white rounded-full transition-all duration-500"
                      style={{ width: `${course.completionRate || 0}%` }}
                    ></div>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/20">
                  <div className="text-3xl font-bold mb-1">
                    {(((course.revenue || 0) / 1000000).toFixed(1))}M₫
                  </div>
                  <div className="text-sm text-white/80">Tổng doanh thu</div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Thao tác nhanh</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => handleNavigate('edit', course.id)}
                  className="w-full py-3 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Chỉnh sửa khóa học
                </button>
                <button 
                  onClick={() => alert('Xuất báo cáo')}
                  className="w-full py-3 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Xuất báo cáo
                </button>
                <button 
                  onClick={() => alert('Xem phân tích')}
                  className="w-full py-3 bg-purple-50 hover:bg-purple-100 text-purple-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <BarChart3 className="w-4 h-4" />
                  Xem phân tích
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== LESSON CARD COMPONENT =====
function LessonCard({ lesson, menuOpen, setMenuOpen, onView, onEdit, onDelete }) {
  console.log('🎓 LessonCard rendering with:', lesson);
  
  return (
    <div 
      className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
      onClick={onView}
    >
      <div className="flex items-start gap-4">
        {/* Order Number */}
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
          {lesson.order || '?'}
        </div>

        {/* Lesson Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h4 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
              {lesson.title || 'Bài giảng không tên'}
            </h4>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen(menuOpen === lesson.id ? null : lesson.id);
              }}
              className="flex-shrink-0 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          
          <p className="text-sm text-gray-600 mb-3 line-clamp-1">
            {lesson.description}
          </p>

          {/* Lesson Stats */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5 text-gray-600">
              <Clock className="w-4 h-4" />
              <span className="font-medium">{lesson.duration || "N/A"}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-600">
              <Eye className="w-4 h-4" />
              <span className="font-medium">{lesson.views || 0} lượt xem</span>
            </div>
            <div className="flex items-center gap-1.5 text-green-600">
              <CheckCircle className="w-4 h-4" />
              <span className="font-medium">{lesson.completed || 0} hoàn thành</span>
            </div>
            <div className="flex items-center gap-1.5">
              {lesson.type === 'video' ? (
                <>
                  <Video className="w-4 h-4 text-purple-600" />
                  <span className="font-medium text-purple-600">Video</span>
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 text-orange-600" />
                  <span className="font-medium text-orange-600">Tài liệu</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Dropdown Menu */}
      {menuOpen === lesson.id && (
        <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onView();
            }}
            className="flex-1 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            Xem
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="flex-1 px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Sửa
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onDelete(lesson.id);
            }}
            className="flex-1 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Xóa
          </button>
        </div>
      )}
    </div>
  );
}

// ===== INFO ROW COMPONENT =====
function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
      <span className="text-gray-600 text-sm">{label}</span>
      <span className="font-semibold text-gray-800">{value}</span>
    </div>
  );
}