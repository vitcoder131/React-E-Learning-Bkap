import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Video,
  Clock,
  Eye,
  TrendingUp,
  Edit,
  Trash2,
  FileText,
  BookOpen,
  PlayCircle,
  CheckCircle,
  MessageSquare,
  Star,
  BarChart3,
  Award,
  ThumbsUp,
  Share2,
  Bookmark,
  AlertCircle,
  Lightbulb,
  Upload,
  Loader,
  X, // Thêm icon X cho nút đóng/hủy
  Zap
} from "lucide-react";
import lessonApi from "../../api/lessonApi";
import lessonFileApi from "../../api/lessonFileApi";
// Giả định component InfoRow được định nghĩa ở đâu đó
const InfoRow = ({ label, value }) => (
  <div className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
    <span className="text-gray-500 font-medium">{label}</span>
    <span className="text-gray-800 font-semibold">{value}</span>
  </div>
);

// Props: lessonId, onNavigate
export default function InstructorLessonPage({ lessonId, onNavigate }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const actualLessonId = Number(id || lessonId);
  const [lesson, setLesson] = useState(null);
  const [lessonFiles, setLessonFiles] = useState([]);
  const [allLessons, setAllLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [courseId, setCourseId] = useState(() => {
    return localStorage.getItem('lastCourseId') || null;
  });

  // HÀM XỬ LÝ ĐIỀU HƯỚNG (GIỮ NGUYÊN LOGIC)
  const handleNavigate = useCallback((path, id = null) => {
    console.log('🔄 handleNavigate called:', { path, id });
    if (path === 'course' && id) {
      console.log('📍 Route to:/instructor/course/', id);
      navigate(`/instructor/course/${id}`);
    } else if (path === 'edit-lesson' && id) {
      navigate(`/instructor/lesson/${id}/edit`);
    } else if (path === 'courses') {
      console.log('📍 Route to:/instructor/courses');
      navigate('/instructor/courses');
    } else if (onNavigate) {
      onNavigate(path, id);
    }
  }, [navigate, onNavigate]);

  // FETCH DATA (GIỮ NGUYÊN LOGIC)
  useEffect(() => {
    const fetchLessonAndFiles = async () => {
      try {
        setLoading(true);

        const lessonData = await lessonApi.getById(actualLessonId);
        
        if (lessonData) {
          setLesson(lessonData);
          
          if (lessonData.course?.id) {
            setCourseId(lessonData.course.id);
            localStorage.setItem('lastCourseId', String(lessonData.course.id));
          } else if (lessonData.courses?.id) {
            setCourseId(lessonData.courses.id);
            localStorage.setItem('lastCourseId', String(lessonData.courses.id));
          }

          let courseIdToUse = lessonData.course?.id || lessonData.courses?.id || courseId;
          const fetchPromises = [];

          if (courseIdToUse) {
            fetchPromises.push(
              fetch(`http://192.168.242.1:8080/api/v1/lesson/course/${courseIdToUse}`)
                .then(r => r.json())
                .then(data => {
                  const lessonsForCourse = data.data || (Array.isArray(data) ? data : []);
                  setAllLessons(Array.isArray(lessonsForCourse) ? lessonsForCourse : []);
                })
                .catch(err => {
                  console.error('Error fetching lessons:', err);
                  setAllLessons([]);
                })
            );
          }

          fetchPromises.push(
            lessonFileApi.getAll()
              .then(filesResponse => {
                let allFiles = [];
                if (Array.isArray(filesResponse)) {
                  allFiles = filesResponse;
                } else if (filesResponse?.data && Array.isArray(filesResponse.data)) {
                  allFiles = filesResponse.data;
                } else if (Array.isArray(filesResponse?.data?.data)) {
                  allFiles = filesResponse.data.data;
                }

                const lessonFilesData = allFiles.filter(
                  (f) => Number(f.lessons?.id) === Number(actualLessonId)
                );
                setLessonFiles(lessonFilesData);
              })
              .catch(err => {
                console.error('Error fetching lesson files:', err);
                setLessonFiles([]);
              })
          );

          await Promise.all(fetchPromises);
        } else {
          setLesson(null);
          setLessonFiles([]);
          setAllLessons([]);
        }

      } catch (error) {
        console.error('Error fetching lesson data:', error);
        setLesson(null);
        setLessonFiles([]);
        setAllLessons([]);
      } finally {
        setLoading(false);
      }
    };

    if (actualLessonId) {
      fetchLessonAndFiles();
    }
  }, [actualLessonId]);

  // SAFE ACCESS & HANDLERS (GIỮ NGUYÊN LOGIC)
  const getCourseTotalLessons = useCallback(() => {
    return lesson?.course?.totalLessons || allLessons.length || '?';
  }, [lesson, allLessons]);

  const getCourseId = useCallback(() => {
    if (courseId) return courseId;
    if (lesson?.course?.id) return lesson.course.id;
    if (lesson?.courses?.id) return lesson.courses.id;
    if (lesson?.course_id) return lesson.course_id;
    if (lesson?.courseId) return lesson.courseId;
    return null;
  }, [lesson, courseId]);

  const getLessonOrder = useCallback(() => {
    return lesson?.order || 'N/A';
  }, [lesson]);

  const handleDownload = useCallback(() => {
    if (lesson?.file_url) {
      const link = document.createElement("a");
      link.href = lesson.file_url;
      link.download = lesson.title + ".mp4";
      link.click();
    }
  }, [lesson]);

  const handleUploadZip = useCallback(async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const result = await lessonFileApi.uploadZip(file, actualLessonId);
      
      alert('Upload bài giảng thành công!');

      const filesResponse = await lessonFileApi.getAll();
      let allFiles = [];
      if (Array.isArray(filesResponse)) {
        allFiles = filesResponse;
      } else if (filesResponse?.data && Array.isArray(filesResponse.data)) {
        allFiles = filesResponse.data;
      } else if (Array.isArray(filesResponse?.data?.data)) {
        allFiles = filesResponse.data.data;
      }

      const lessonFilesData = allFiles.filter(
        (f) => Number(f.lessons?.id) === Number(actualLessonId)
      );
      setLessonFiles(lessonFilesData);

      event.target.value = '';
    } catch (error) {
      alert('Lỗi upload: ' + error.message);
    } finally {
      setUploading(false);
    }
  }, [actualLessonId]);

  // HIỂN THỊ LOADING (ĐÃ TỐI ƯU HÓA)
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-xl">
          <Loader className="w-8 h-8 text-blue-600 animate-spin mb-3" />
          <p className="text-gray-600 font-medium">Đang tải dữ liệu bài giảng...</p>
        </div>
      </div>
    );
  }

  // HIỂN THỊ BÀI GIẢNG KHÔNG TỒN TẠI (ĐÃ TỐI ƯU HÓA)
  if (!lesson) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
        <button 
          className="flex items-center gap-2 px-4 py-2 mb-6 text-gray-600 hover:text-blue-600 font-semibold transition-colors group bg-white hover:bg-blue-50 rounded-xl border border-gray-200 shadow-sm"
          onClick={() => handleNavigate('courses')}
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Quay lại danh sách khóa học
        </button>
        <div className="bg-white rounded-3xl p-12 text-center shadow-xl border border-red-100">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-500" />
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Bài giảng không tồn tại</h3>
          <p className="text-gray-600">Bài giảng có ID **"{actualLessonId}"** không tìm thấy trên hệ thống.</p>
        </div>
      </div>
    );
  }

  // GIAO DIỆN CHÍNH (ĐÃ TỐI ƯU HÓA)
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* ===== BACK BUTTON (Cải thiện màu sắc/hover) ===== */}
        <button 
          className="flex items-center gap-2 px-4 py-2 mb-6 text-gray-600 hover:text-blue-600 font-semibold transition-colors group bg-white hover:bg-blue-50 rounded-xl border border-gray-200 shadow-sm"
          onClick={() => {
            const cid = getCourseId();
            if (cid) {
              handleNavigate('course', cid);
            } else {
              handleNavigate('courses');
            }
          }}
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Quay lại khóa học
        </button>

        {/* ===== HEADER CARD (Thiết kế lại theo hướng Material/Glassmorphism) ===== */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl mb-8">
          {/* Header Content */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white relative">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1 min-w-0 pr-4">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  {/* Badge 1: Order */}
                  <span className="px-3 py-1 bg-white/30 backdrop-blur-sm rounded-lg text-sm font-bold shadow-md">
                    Bài {getLessonOrder()}/{getCourseTotalLessons()}
                  </span>
                  {/* Badge 2: Status */}
                  <span className={`px-3 py-1 rounded-lg text-sm font-bold shadow-md ${
                    lesson.status === 'published' 
                      ? 'bg-green-500/80' 
                      : 'bg-yellow-500/80'
                  }`}>
                    {lesson.status === 'published' ? '✓ Đã xuất bản' : '📝 Bản nháp'}
                  </span>
                  {/* Badge 3: Type */}
                  {lesson.type === 'video' && (
                    <span className="px-3 py-1 bg-white/30 backdrop-blur-sm rounded-lg text-sm font-bold flex items-center gap-1 shadow-md">
                      <Video className="w-4 h-4" />
                      Video
                    </span>
                  )}
                </div>
                <h1 className="text-4xl lg:text-5xl font-extrabold mb-3 leading-tight">
                  {lesson.title}
                </h1>
                <p className="text-white/90 text-lg max-w-4xl font-light">
                  {lesson.description}
                </p>
              </div>

              {/* Action Buttons Group */}
              <div className="flex flex-col gap-3 ml-4">
                <ActionHeaderButton 
                  onClick={() => handleNavigate('edit-lesson', lesson.id)} 
                  Icon={Edit} 
                  label="Sửa"
                  color="bg-white/20 hover:bg-white/30"
                />
                <ActionHeaderButton 
                  onClick={() => alert('Chia sẻ bài giảng')} 
                  Icon={Share2} 
                  label="Chia sẻ"
                  color="bg-white/20 hover:bg-white/30"
                />
                <ActionHeaderButton 
                  onClick={() => {
                    if (window.confirm(`Bạn có chắc muốn xóa bài giảng "${lesson.title}"?`)) {
                      alert('Đã xóa bài giảng');
                      const courseId = getCourseId();
                      if (courseId) {
                        handleNavigate('course', courseId);
                      } else {
                        handleNavigate('courses');
                      }
                    }
                  }} 
                  Icon={Trash2} 
                  label="Xóa"
                  color="bg-red-500/90 hover:bg-red-600"
                />
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-4 border-t border-white/30">
              <StatCard Icon={Eye} value={(lesson.views || 0).toLocaleString()} label="Lượt xem" />
              <StatCard Icon={CheckCircle} value={lesson.completed || 0} label="Hoàn thành" />
              <StatCard Icon={Clock} value={lesson.avgWatchTime || "0h"} label="TB xem" />
              <StatCard Icon={ThumbsUp} value={lesson.likes || 0} label="Thích" />
              <StatCard Icon={TrendingUp} value={`${lesson.completionRate || 0}%`} label="Tỷ lệ" />
            </div>
          </div>
        </div>

        {/* Cấu trúc Grid 2 cột */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ===== MAIN CONTENT (Cải thiện shadow, radius) ===== */}
          <div className="lg:col-span-2 space-y-8">
            {/* AUTO DETECT VIEWER */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
              {(() => {
                const htmlFile = lessonFiles.find(f => f.file_type?.toLowerCase() === "html");
                if (htmlFile) {
                  return (
                    <>
                      <iframe
                        src={`http://localhost:8080/uploads/lessons/${actualLessonId}/index.html`}
                        className="w-full h-[550px] bg-gray-100" // Tăng chiều cao lên 550px
                        style={{ border: "none" }}
                        allowFullScreen
                        title="Lesson Content"
                      />
                      <LessonActionBar 
                        lesson={lesson} 
                        getLessonOrder={getLessonOrder} 
                        onBookmark={() => alert('Đã đánh dấu bài giảng')}
                        showUpload={true}
                        uploading={uploading}
                        handleUploadZip={handleUploadZip}
                        actualLessonId={actualLessonId}
                      />
                    </>
                  );
                }
                return (
                  <>
                    <div className="relative aspect-video">
                      <video
                        controls
                        poster={lesson.thumbnail}
                        className="w-full aspect-video bg-black"
                        preload="metadata"
                      >
                        <source src={lesson.file_url} type="video/mp4" />
                        Trình duyệt của bạn không hỗ trợ video.
                      </video>
                    </div>
                    <LessonActionBar 
                        lesson={lesson} 
                        getLessonOrder={getLessonOrder} 
                        onBookmark={() => alert('Đã đánh dấu bài giảng')}
                        showDownload={true}
                        handleDownload={handleDownload}
                    />
                  </>
                );
              })()}
            </div>

            {/* Tabs (MUI style tabs using Tailwind) */}
            <div className="bg-white rounded-xl p-2 shadow-lg flex gap-2 border border-gray-200">
              <TabButton 
                label="Tổng quan" 
                Icon={FileText} 
                isActive={activeTab === 'overview'} 
                onClick={() => setActiveTab('overview')} 
              />
              <TabButton 
                label="Phân tích" 
                Icon={BarChart3} 
                isActive={activeTab === 'analytics'} 
                onClick={() => setActiveTab('analytics')} 
              />
              <TabButton 
                label={`Bình luận (${lesson.comments || 0})`} 
                Icon={MessageSquare} 
                isActive={activeTab === 'comments'} 
                onClick={() => setActiveTab('comments')} 
              />
            </div>

            {/* Tab Content Area */}
            {activeTab === 'overview' && (
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3 flex items-center gap-3">
                  <FileText className="w-6 h-6 text-blue-600" />
                  Nội dung bài giảng
                </h3>
                <div 
                  className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: lesson.content }}
                />
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-800 mb-8 border-b pb-3 flex items-center gap-3">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                    Hiệu suất bài giảng
                  </h3>
                  
                  {/* Simple Bar Chart - Visual Polish */}
                  <div className="mb-6">
                    <h4 className="font-bold text-lg text-gray-700 mb-4">Lượt xem 7 ngày qua</h4>
                    <div className="flex items-end justify-between gap-3 h-48 border-l border-b border-gray-200 pl-1 pb-1">
                      {(lesson.analytics?.viewsByDay || [100, 120, 110, 130, 150, 140, 160]).map((views, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center gap-2">
                          <div 
                            className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-md transition-all hover:opacity-90 cursor-pointer relative group shadow-md"
                            style={{ height: `${(views / 200) * 100}%` }}
                          >
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-0.5 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                              {views}
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 font-medium">
                            T{index + 2}
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-center text-sm text-gray-500 mt-2">Dữ liệu xem theo ngày</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'comments' && (
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-8 border-b pb-3 flex items-center gap-3">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                  Bình luận từ học viên ({(lesson.comments_data?.length || 0)})
                </h3>
                
                <div className="space-y-8">
                  {(lesson.comments_data || []).map((comment, index) => (
                    <CommentCard key={index} comment={comment} />
                  ))}
                </div>

                {(lesson.comments_data?.length || 0) === 0 && (
                  <div className="text-center py-12 bg-gray-50 rounded-xl">
                    <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-gray-500">Chưa có bình luận nào</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ===== SIDEBAR (Cải thiện bố cục, màu sắc và độ bóng) ===== */}
          <div className="space-y-8">
            {/* Lessons List (Navigation) */}
            {allLessons && allLessons.length > 0 && (
              <div className="bg-white rounded-3xl p-6 shadow-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2 border-b pb-3">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  Danh sách bài giảng ({allLessons.length})
                </h3>
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                  {allLessons.map((l) => (
                    <LessonListItem
                      key={l.id}
                      lesson={l}
                      isActive={l.id === actualLessonId}
                      onClick={() => navigate(`/instructor/lesson/${l.id}`)}
                    />
                  ))}
                </div>
              </div>
            )}
            
            {/* Quick Actions Card */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-3">Thao tác nhanh</h3>
              <div className="space-y-3">
                <QuickActionButton 
                  Icon={Edit} 
                  label="Chỉnh sửa bài giảng" 
                  onClick={() => handleNavigate('edit-lesson', lesson.id)}
                  color="bg-blue-50 hover:bg-blue-100 text-blue-600"
                />
                <QuickActionButton 
                  Icon={Trash2} 
                  label="Xóa bài giảng" 
                  onClick={() => {
                    if (window.confirm(`Bạn có chắc muốn xóa bài giảng "${lesson.title}"?`)) {
                      alert('Đã xóa bài giảng');
                      const courseId = getCourseId();
                      if (courseId) {
                        handleNavigate('course', courseId);
                      } else {
                        handleNavigate('courses');
                      }
                    }
                  }}
                  color="bg-red-50 hover:bg-red-100 text-red-600"
                />
                <QuickActionButton 
                  Icon={Share2} 
                  label="Chia sẻ bài giảng" 
                  onClick={() => alert('Chia sẻ bài giảng')}
                  color="bg-green-50 hover:bg-green-100 text-green-600"
                />
              </div>
            </div>

            {/* Engagement Stats (Tạo một card nổi bật) */}
            <div className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-3xl p-6 shadow-2xl text-white">
              <h3 className="text-xl font-bold mb-5 flex items-center gap-2">
                <Award className="w-6 h-6 text-yellow-300" />
                Mức độ tương tác
              </h3>
              <div className="space-y-4">
                <StatRow Icon={ThumbsUp} label="Lượt thích" value={lesson.likes || 0} />
                <StatRow Icon={MessageSquare} label="Bình luận" value={lesson.comments || 0} />
                <StatRow Icon={Star} label="Đánh giá TB" value={lesson.analytics?.avgRating || '0.0'} isStar={true} />
              </div>
            </div>

            {/* Lesson Info (Dùng lại InfoRow) */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2 border-b pb-3">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Chi tiết bài giảng
              </h3>
              <div className="space-y-1">
                <InfoRow label="Loại" value={lesson.type === 'video' ? 'Video' : 'Tài liệu'} />
                <InfoRow label="Thời lượng" value={lesson.duration || 'N/A'} />
                <InfoRow label="Bài số" value={getLessonOrder() ? `${getLessonOrder()}/${getCourseTotalLessons()}` : 'N/A'} />
                <InfoRow label="Trạng thái" value={lesson.status === 'published' ? 'Đã xuất bản' : 'Bản nháp'} />
                <InfoRow label="Tạo ngày" value={lesson.created_at || 'N/A'} />
                <InfoRow label="Cập nhật" value={lesson.updated_at || 'N/A'} />
              </div>
            </div>

            {/* Tips Card (Cải thiện màu sắc/icon) */}
            <div className="bg-gradient-to-br from-yellow-50 to-amber-100 rounded-3xl p-6 shadow-inner border border-amber-300">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">Mẹo dành cho Giảng viên</h3>
                  <p className="text-sm text-gray-700">Hãy cập nhật nội dung thường xuyên và trả lời bình luận của học viên để tăng tương tác và chất lượng khóa học!</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}


// --- Helper Components (New/Optimized) ---

// Component cho các nút hành động ở Header
const ActionHeaderButton = ({ Icon, onClick, label, color = "bg-white/20 hover:bg-white/30" }) => (
  <button 
    onClick={onClick}
    title={label}
    className={`p-3 ${color} backdrop-blur-sm rounded-2xl transition-all hover:scale-105 shadow-md flex items-center justify-center text-white`}
  >
    <Icon className="w-5 h-5" />
  </button>
);

// Component cho các thẻ thống kê nhanh ở Header
const StatCard = ({ Icon, value, label }) => (
  <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 text-center transition-all hover:bg-white/25">
    <Icon className="w-6 h-6 mx-auto mb-1 text-white" />
    <div className="text-xl font-bold">{value}</div>
    <div className="text-xs text-white/80">{label}</div>
  </div>
);

// Component cho thanh hành động dưới Video/HTML viewer
const LessonActionBar = ({ 
  lesson, 
  getLessonOrder, 
  onBookmark, 
  showDownload = false, 
  handleDownload,
  showUpload = false,
  uploading = false,
  handleUploadZip,
  actualLessonId
}) => (
  <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200">
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-bold text-gray-800 truncate mb-1">
          {lesson.title}
        </h3>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-blue-500" />
            Thời lượng: **{lesson.duration}**
          </span>
          <span className="flex items-center gap-1">
            <PlayCircle className="w-4 h-4 text-blue-500" />
            Bài **{getLessonOrder()}**
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        {/* Bookmark */}
        <button
          onClick={onBookmark}
          className="p-3 bg-white hover:bg-blue-50 rounded-xl shadow-md transition-all hover:scale-105 border border-gray-200"
          title="Đánh dấu"
        >
          <Bookmark className="w-6 h-6 text-blue-600" />
        </button>

        {/* Download Button */}
        {showDownload && (
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold shadow-lg transition-all hover:scale-105"
          >
            <Download className="w-5 h-5" />
            Tải video
          </button>
        )}

        {/* Upload ZIP Button (for HTML slides) */}
        {showUpload && (
          <label htmlFor={`zip-upload-${actualLessonId}`} className="relative">
            <input
              type="file"
              id={`zip-upload-${actualLessonId}`}
              accept=".zip"
              onChange={handleUploadZip}
              disabled={uploading}
              className="hidden"
            />
            <div className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold shadow-lg transition-all cursor-pointer ${
              uploading 
                ? 'bg-gray-400 text-white' 
                : 'bg-green-600 hover:bg-green-700 text-white hover:scale-105'
            }`}>
              {uploading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Đang tải...
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5" />
                  Tải lên bài giảng
                </>
              )}
            </div>
          </label>
        )}
      </div>
    </div>
  </div>
);


// Component cho các tab
const TabButton = ({ label, Icon, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all whitespace-nowrap text-sm flex items-center justify-center gap-2 ${
      isActive 
        ? 'bg-blue-600 text-white shadow-md' 
        : 'text-gray-700 hover:bg-gray-100'
    }`}
  >
    <Icon className="w-5 h-5" />
    {label}
  </button>
);

// Component cho mỗi bài giảng trong Sidebar
const LessonListItem = ({ lesson, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full p-3 rounded-xl transition-all text-left cursor-pointer border ${
      isActive
        ? 'bg-blue-600 text-white shadow-lg border-blue-700'
        : 'bg-white hover:bg-gray-50 text-gray-800 border-gray-200'
    } group`}
  >
    <div className="flex items-start justify-between gap-2">
      <div className="flex-1 min-w-0">
        <div className="font-semibold truncate text-base">{lesson.title}</div>
        <div className={`text-xs flex items-center gap-1 mt-1 ${
          isActive ? 'text-blue-200' : 'text-gray-500'
        }`}>
          <Clock className="w-3 h-3" />
          {lesson.duration || 'N/A'}
        </div>
      </div>
      <span className={`px-2 py-0.5 rounded-full text-xs font-bold whitespace-nowrap self-start ${
        isActive
          ? 'bg-blue-700 text-white'
          : lesson.status === true || lesson.status === 'published'
          ? 'bg-green-100 text-green-700'
          : 'bg-yellow-100 text-yellow-700'
      }`}>
        {lesson.order}
      </span>
    </div>
  </button>
);

// Component cho nút thao tác nhanh
const QuickActionButton = ({ Icon, label, onClick, color }) => (
  <button 
    onClick={onClick}
    className={`w-full py-3 ${color} rounded-xl font-medium transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 shadow-sm`}
  >
    <Icon className="w-4 h-4" />
    {label}
  </button>
);

// Component cho thống kê tương tác trong Sidebar
const StatRow = ({ Icon, label, value, isStar = false }) => (
  <div className="flex items-center justify-between border-b border-white/20 pb-2 last:border-b-0 last:pb-0">
    <div className="flex items-center gap-3">
      <Icon className={`w-5 h-5 ${isStar ? 'fill-yellow-300 text-yellow-300' : 'text-white'}`} />
      <span className="font-light text-white/90">{label}</span>
    </div>
    <span className="text-2xl font-extrabold">{value}</span>
  </div>
);

// Component cho mỗi bình luận
const CommentCard = ({ comment }) => (
  <div className="border-b border-gray-100 pb-6 last:border-b-0 last:pb-0">
    <div className="flex gap-4">
      <img 
        src={comment.avatar || 'https://via.placeholder.com/48'} 
        alt={comment.student}
        className="w-12 h-12 rounded-full object-cover flex-shrink-0 border-2 border-blue-500 shadow-md"
      />
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h4 className="font-bold text-gray-800">{comment.student}</h4>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>{comment.date || 'Vừa xong'}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${
                      i < (comment.rating || 0) 
                        ? 'text-yellow-500 fill-yellow-500' 
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="text-gray-700 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-100">{comment.comment}</p>
      </div>
    </div>
  </div>
);