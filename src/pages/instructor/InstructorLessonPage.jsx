import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Video,
  Clock,
  Eye,
  Users,
  TrendingUp,
  Edit,
  Trash2,
  FileText,
  Calendar,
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
  BookMarked,
  Target,
  Lightbulb,
  Zap,
  Upload,
  Loader
} from "lucide-react";
import lessonApi from "../../api/lessonApi";
import lessonFileApi from "../../api/lessonFileApi";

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

  // Hàm xử lý điều hướng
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

  // ===== FETCH FROM BACKEND (OPTIMIZED) =====
  useEffect(() => {
    const fetchLessonAndFiles = async () => {
      try {
        setLoading(true);
        
        // Fetch lesson details (FIRST)
        const lessonData = await lessonApi.getById(actualLessonId);
        console.log('📚 Lesson data full:', lessonData);
        console.log('📚 Lesson.course:', lessonData?.course);
        
        if (lessonData) {
          setLesson(lessonData);
          
          // SAVE COURSE ID từ lesson data (priority 1)
          if (lessonData.course?.id) {
            setCourseId(lessonData.course.id);
            localStorage.setItem('lastCourseId', String(lessonData.course.id));
            console.log('✅ Course ID saved from lesson.course:', lessonData.course.id);
          } else if (lessonData.courses?.id) {
            setCourseId(lessonData.courses.id);
            localStorage.setItem('lastCourseId', String(lessonData.courses.id));
            console.log('✅ Course ID saved from lesson.courses:', lessonData.courses.id);
          } else {
            console.warn('⚠️ No course ID found in lesson data, using localStorage');
          }
          
          // Parallel fetch: lessons và files cùng lúc
          let courseIdToUse = lessonData.course?.id || lessonData.courses?.id || courseId;
          const fetchPromises = [];
          
          // Fetch lessons cho course này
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
          
          // Fetch lesson files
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
                
                // 🔹 FIX: Sử dụng Number() để so sánh
                const lessonFilesData = allFiles.filter(
                  (f) => Number(f.lessons?.id) === Number(actualLessonId)
                );
                setLessonFiles(lessonFilesData);
                console.log('📁 Lesson files:', lessonFilesData);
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

  // Safe access functions (memoized)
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

  const getCourseTitle = useCallback(() => {
    return lesson?.course?.title || 'Không có khóa học';
  }, [lesson]);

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

  // Upload ZIP file with lesson content (optimized)
  const handleUploadZip = useCallback(async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    try {
      setUploading(true);
      const result = await lessonFileApi.uploadZip(file, actualLessonId);
      
      alert('Upload bài giảng thành công!');
      
      // Refresh lesson files
      const filesResponse = await lessonFileApi.getAll();
      let allFiles = [];
      if (Array.isArray(filesResponse)) {
        allFiles = filesResponse;
      } else if (filesResponse?.data && Array.isArray(filesResponse.data)) {
        allFiles = filesResponse.data;
      } else if (Array.isArray(filesResponse?.data?.data)) {
        allFiles = filesResponse.data.data;
      }
      
      // 🔹 FIX: Sử dụng Number() để so sánh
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (!lesson) {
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
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Bài giảng không tồn tại</h3>
            <p className="text-gray-600">Bài giảng có ID "{actualLessonId}" không tìm thấy trên hệ thống</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* ===== BACK BUTTON ===== */}
        <button 
          className="flex items-center gap-2 px-4 py-2 mb-6 text-blue-600 hover:text-blue-700 font-semibold transition-colors group bg-blue-50 hover:bg-blue-100 rounded-xl border border-blue-200"
          onClick={() => {
            const cid = getCourseId();
            console.log('🔙 Back button clicked. courseId:', cid, 'lesson:', lesson);
            if (cid) {
              console.log('✅ Navigating to course:', cid);
              handleNavigate('course', cid);
            } else {
              console.log('❌ No courseId, fallback to courses list');
              handleNavigate('courses');
            }
          }}
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Quay lại khóa học
        </button>

        {/* ===== HEADER CARD ===== */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl mb-8">
          {/* Header Content */}
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-8 text-white">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold">
                    Bài {getLessonOrder()}/{getCourseTotalLessons()}
                  </span>
                  <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                    lesson.status === 'published' 
                      ? 'bg-green-500' 
                      : 'bg-gray-600'
                  }`}>
                    {lesson.status === 'published' ? '✓ Đã xuất bản' : '📝 Bản nháp'}
                  </span>
                  {lesson.type === 'video' && (
                    <span className="px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold flex items-center gap-1">
                      <Video className="w-4 h-4" />
                      Video
                    </span>
                  )}
                </div>
                <h1 className="text-4xl font-bold mb-3">{lesson.title}</h1>
                <p className="text-white/90 text-lg max-w-3xl">{lesson.description}</p>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-3 ml-4">
                <button 
                  onClick={() => handleNavigate('edit-lesson', lesson.id)}
                  className="p-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-2xl transition-all hover:scale-110"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => alert('Chia sẻ bài giảng')}
                  className="p-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-2xl transition-all hover:scale-110"
                >
                  <Share2 className="w-5 h-5" />
                </button>
                <button 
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
                  className="p-3 bg-red-500/80 hover:bg-red-500 rounded-2xl transition-all hover:scale-110"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                <Eye className="w-6 h-6 mx-auto mb-2" />
                <div className="text-2xl font-bold">{(lesson.views || 0).toLocaleString()}</div>
                <div className="text-sm text-white/80">Lượt xem</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                <CheckCircle className="w-6 h-6 mx-auto mb-2" />
                <div className="text-2xl font-bold">{lesson.completed || 0}</div>
                <div className="text-sm text-white/80">Hoàn thành</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                <Clock className="w-6 h-6 mx-auto mb-2" />
                <div className="text-2xl font-bold">{lesson.avgWatchTime || "0h"}</div>
                <div className="text-sm text-white/80">TB xem</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                <ThumbsUp className="w-6 h-6 mx-auto mb-2" />
                <div className="text-2xl font-bold">{lesson.likes || 0}</div>
                <div className="text-sm text-white/80">Thích</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                <TrendingUp className="w-6 h-6 mx-auto mb-2" />
                <div className="text-2xl font-bold">{lesson.completionRate || 0}%</div>
                <div className="text-sm text-white/80">Tỷ lệ</div>
              </div>
            </div>
          </div>

          {/* Download Button */}
          <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-t border-white space-y-3">
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ===== MAIN CONTENT ===== */}
          <div className="lg:col-span-2 space-y-6">
            {/* AUTO DETECT VIEWER (VIDEO or HTML SLIDES) */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
              {(() => {
                const htmlFile = lessonFiles.find(f => f.file_type?.toLowerCase() === "html");
                if (htmlFile) {
                  return (
                    <iframe
                      src={`http://localhost:8080/uploads/${htmlFile.file_path}`}
                      className="w-full h-[600px] bg-white"
                      style={{ border: "none" }}
                      allowFullScreen
                    />
                  );
                }
                return (
                  <video
                    controls
                    poster={lesson.thumbnail}
                    className="w-full aspect-video bg-black"
                    preload="metadata"
                  >
                    <source src={lesson.file_url} type="video/mp4" />
                    Trình duyệt của bạn không hỗ trợ video.
                  </video>
                );
              })()}

              {/* Info bar */}
              <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      Đang phát: {lesson.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Thời lượng: {lesson.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <PlayCircle className="w-4 h-4" />
                        Bài {getLessonOrder()}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => alert('Đã đánh dấu bài giảng')}
                    className="p-3 bg-white hover:bg-gray-50 rounded-2xl shadow-md transition-all hover:scale-110"
                  >
                    <Bookmark className="w-6 h-6 text-blue-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl p-2 shadow-lg flex gap-2 overflow-x-auto">
              <button 
                onClick={() => setActiveTab('overview')}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'overview' 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <FileText className="w-5 h-5 inline mr-2" />
                Tổng quan
              </button>
              <button 
                onClick={() => setActiveTab('analytics')}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'analytics' 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <BarChart3 className="w-5 h-5 inline mr-2" />
                Phân tích
              </button>
              <button 
                onClick={() => setActiveTab('comments')}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'comments' 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <MessageSquare className="w-5 h-5 inline mr-2" />
                Bình luận ({lesson.comments || 0})
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-blue-600" />
                  Nội dung bài giảng
                </h3>
                <div 
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: lesson.content }}
                  style={{ 
                    lineHeight: 1.8,
                    color: '#374151'
                  }}
                />
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                {/* Performance Overview */}
                <div className="bg-white rounded-3xl p-8 shadow-xl">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                    Hiệu suất bài giảng
                  </h3>
                  
                  {/* Simple Chart */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-800 mb-4">Lượt xem 7 ngày qua</h4>
                    <div className="flex items-end justify-between gap-2 h-48">
                      {(lesson.analytics?.viewsByDay || [100, 120, 110, 130, 150, 140, 160]).map((views, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center gap-2">
                          <div 
                            className="w-full bg-gradient-to-t from-blue-600 to-blue-700 rounded-t-lg transition-all hover:opacity-80 cursor-pointer relative group"
                            style={{ height: `${(views / 200) * 100}%` }}
                          >
                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                              {views} views
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 font-medium">
                            T{index + 2}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'comments' && (
              <div className="bg-white rounded-3xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                  Bình luận từ học viên ({(lesson.comments_data?.length || 0)})
                </h3>
                
                <div className="space-y-6">
                  {(lesson.comments_data || []).map((comment) => (
                    <div key={comment.id} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                      <div className="flex gap-4">
                        <img 
                          src={comment.avatar || 'https://via.placeholder.com/48'} 
                          alt={comment.student}
                          className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-bold text-gray-800">{comment.student}</h4>
                              <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span>{comment.date}</span>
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
                          <p className="text-gray-700 leading-relaxed">{comment.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {(lesson.comments_data?.length || 0) === 0 && (
                  <div className="text-center py-12">
                    <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-gray-500">Chưa có bình luận nào</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ===== SIDEBAR ===== */}
          <div className="space-y-6">
            {/* Lesson Info */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Thông tin bài giảng
              </h3>
              <div className="space-y-3">
                <InfoRow label="Loại" value={lesson.type === 'video' ? 'Video' : 'Tài liệu'} />
                <InfoRow label="Thời lượng" value={lesson.duration || 'N/A'} />
                <InfoRow label="Bài số" value={getLessonOrder() ? `${getLessonOrder()}/${getCourseTotalLessons()}` : 'N/A'} />
                <InfoRow label="Trạng thái" value={lesson.status === 'published' ? 'Đã xuất bản' : 'Bản nháp'} />
                <InfoRow label="Tạo ngày" value={lesson.created_at || 'N/A'} />
                <InfoRow label="Cập nhật" value={lesson.updated_at || 'N/A'} />
              </div>
            </div>

            {/* Lessons List */}
            {allLessons && allLessons.length > 0 ? (
              <div className="bg-white rounded-2xl p-6 shadow-xl">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  Danh sách bài giảng ({allLessons.length})
                </h3>
                <div className="space-y-2 max-h-72 overflow-y-auto">
                  {allLessons.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => navigate(`/instructor/lesson/${l.id}`)}
                      className={`w-full p-3 rounded-xl transition-all text-left cursor-pointer ${
                        l.id === actualLessonId
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold truncate text-sm">{l.title}</div>
                          <div className={`text-xs flex items-center gap-1 mt-1 ${
                            l.id === actualLessonId ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            <Clock className="w-3 h-3" />
                            {l.duration || 'N/A'}
                          </div>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-semibold whitespace-nowrap ${
                          l.id === actualLessonId
                            ? 'bg-blue-700 text-white'
                            : l.status === true || l.status === 'published'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-200 text-gray-700'
                        }`}>
                          {l.status === true || l.status === 'published' ? '✓' : '📝'}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-6 shadow-xl text-center text-gray-500">
                <BookOpen className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">Chưa có bài giảng khác</p>
              </div>
            )}

            {/* Engagement Stats */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 shadow-lg text-white">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Mức độ tương tác
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ThumbsUp className="w-5 h-5" />
                    <span>Lượt thích</span>
                  </div>
                  <span className="text-2xl font-bold">{lesson.likes || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    <span>Bình luận</span>
                  </div>
                  <span className="text-2xl font-bold">{lesson.comments || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-white" />
                    <span>Đánh giá TB</span>
                  </div>
                  <span className="text-2xl font-bold">{lesson.analytics?.avgRating || '0.0'}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Thao tác nhanh</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => handleNavigate('edit-lesson', lesson.id)}
                  className="w-full py-3 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Chỉnh sửa bài giảng
                </button>
                <button 
                  onClick={handleDownload}
                  className="w-full py-3 bg-purple-50 hover:bg-purple-100 text-purple-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Tải xuống video
                </button>
                <button 
                  onClick={() => alert('Chia sẻ bài giảng')}
                  className="w-full py-3 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Chia sẻ bài giảng
                </button>
                <button 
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
                  className="w-full py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Xóa bài giảng
                </button>
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 shadow-xl border-2 border-amber-200">
              <div className="flex items-start gap-3 mb-3">
                <Lightbulb className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Mẹo tăng tương tác</h3>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Thêm quiz sau mỗi video</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Trả lời bình luận nhanh chóng</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Cập nhật nội dung thường xuyên</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Khuyến khích học viên đặt câu hỏi</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Course Link */}
            <div className="bg-white rounded-3xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-blue-600" />
                Khóa học
              </h3>
              <button
                onClick={() => {
                  const courseId = getCourseId();
                  if (courseId) {
                    handleNavigate('course', courseId);
                  }
                }}
                className="w-full p-4 bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 rounded-2xl transition-all text-left group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-600 mb-1">Thuộc khóa học</div>
                    <div className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                      {getCourseTitle()}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {getCourseTotalLessons()} bài giảng
                    </div>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transform rotate-180 group-hover:translate-x-1 transition-all" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== INFO ROW COMPONENT (Memoized) =====
const InfoRow = React.memo(({ label, value }) => {
  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
      <span className="text-gray-600 text-sm">{label}</span>
      <span className="font-semibold text-gray-800">{value}</span>
    </div>
  );
});