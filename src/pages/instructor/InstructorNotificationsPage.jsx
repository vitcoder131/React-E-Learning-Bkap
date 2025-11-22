import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useScrollToTop } from "../../hooks/useScrollToTop";
import {
  Bell,
  CheckCircle,
  MessageSquare,
  Users,
  Star,
  DollarSign,
  Award,
  BookOpen,
  TrendingUp,
  AlertCircle,
  Gift,
  Video,
  Settings,
  Check,
  X,
  Clock,
  Filter,
  Trash2,
  MoreVertical,
  Eye,
  Archive
} from "lucide-react";
import colors from "../../config/colors";
import notificationApi from "../../api/notificationApi";

export default function InstructorNotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selectedNotif, setSelectedNotif] = useState(null);
  useScrollToTop();

  // ===== FETCH FROM BACKEND =====
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        
        // Fetch all notifications
        const response = await notificationApi.getAll();
        console.log('Notifications response:', response);
        
        let notificationData = [];
        if (Array.isArray(response.data)) {
          notificationData = response.data;
        } else if (response.data?.data && Array.isArray(response.data.data)) {
          notificationData = response.data.data;
        }
        
        // Map backend data to frontend format
        const mappedNotifications = notificationData.map(notif => ({
          id: notif.id,
          type: notif.type || 'system',
          title: notif.title || 'Thông báo',
          message: notif.message || '',
          course: notif.course_title,
          lesson: notif.lesson_title,
          time: notif.created_at || 'Vừa xong',
          read: notif.is_read || false,
          avatar: notif.user_avatar,
          color: getNotificationColor(notif.type),
          // Additional fields
          user_id: notif.user_id,
          related_id: notif.related_id,
          rating: notif.rating,
          count: notif.count,
          amount: notif.amount,
          milestone: notif.milestone,
        }));
        
        setNotifications(mappedNotifications);
        console.log('✅ Notifications loaded:', mappedNotifications.length);
        
      } catch (error) {
        console.error("❌ Lỗi tải thông báo:", error.message);
        setNotifications([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchNotifications();
  }, []);

  const getIcon = (type) => {
    const icons = {
      comment: MessageSquare,
      review: Star,
      enrollment: Users,
      revenue: DollarSign,
      milestone: Award,
      question: AlertCircle,
      completion: CheckCircle,
      system: Settings,
      promotion: Gift,
      warning: AlertCircle
    };
    return icons[type] || Bell;
  };

  const getNotificationColor = (type) => {
    const colorMap = {
      comment: "blue",
      review: "yellow",
      enrollment: "green",
      revenue: "emerald",
      milestone: "purple",
      question: "orange",
      completion: "green",
      system: "gray",
      promotion: "pink",
      warning: "red"
    };
    return colorMap[type] || "blue";
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: "from-blue-500 to-blue-600",
      yellow: "from-yellow-500 to-orange-500",
      green: "from-green-500 to-emerald-600",
      emerald: "from-emerald-500 to-teal-600",
      purple: "from-purple-500 to-pink-600",
      orange: "from-orange-500 to-red-500",
      gray: "from-gray-500 to-gray-600",
      pink: "from-pink-500 to-rose-600",
      red: "from-red-500 to-orange-600"
    };
    return colors[color] || colors.blue;
  };

  const filteredNotifications = notifications.filter(notif => {
    if (filter === "all") return true;
    if (filter === "unread") return !notif.read;
    if (filter === "read") return notif.read;
    return notif.type === filter;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = async (id) => {
    try {
      // Cập nhật trên backend
      await notificationApi.update(id, { is_read: true });
      
      // Cập nhật local state
      setNotifications(notifications.map(n => 
        n.id === id ? { ...n, read: true } : n
      ));
    } catch (error) {
      console.error('Lỗi cập nhật thông báo:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      // Cập nhật tất cả unread notifications
      const unreadNotifications = notifications.filter(n => !n.read);
      
      // Call API for each unread notification
      await Promise.all(
        unreadNotifications.map(n => notificationApi.update(n.id, { is_read: true }))
      );
      
      // Cập nhật local state
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error('Lỗi cập nhật thông báo:', error);
    }
  };

  const deleteNotification = async (id) => {
    try {
      // Xóa trên backend
      await notificationApi.delete(id);
      
      // Cập nhật local state
      setNotifications(notifications.filter(n => n.id !== id));
    } catch (error) {
      console.error('Lỗi xóa thông báo:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* ===== HEADER ===== */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-3">
                <Bell className="w-10 h-10 text-blue-600" />
                Thông báo
              </h1>
              <p className="text-gray-600 text-lg">
                Bạn có <span className="font-bold text-blue-600">{unreadCount}</span> thông báo chưa đọc
              </p>
            </div>
            
            <div className="flex gap-3">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Đánh dấu đã đọc tất cả
                </button>
              )}
              <button
                onClick={() => navigate('/instructor/courses')}
                className="px-6 py-3 bg-white text-gray-700 rounded-2xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2 border-2 border-gray-200"
              >
                <BookOpen className="w-5 h-5" />
                Khóa học của tôi
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-gray-800">{notifications.length}</div>
                  <div className="text-sm text-gray-600">Tổng thông báo</div>
                </div>
                <Bell className="w-10 h-10 text-blue-600 opacity-20" />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-blue-600">{unreadCount}</div>
                  <div className="text-sm text-gray-600">Chưa đọc</div>
                </div>
                <AlertCircle className="w-10 h-10 text-blue-600 opacity-20" />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-gray-800">
                    {notifications.filter(n => n.type === 'comment' || n.type === 'question').length}
                  </div>
                  <div className="text-sm text-gray-600">Tương tác</div>
                </div>
                <MessageSquare className="w-10 h-10 text-purple-600 opacity-20" />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-gray-800">
                    {notifications.filter(n => n.type === 'milestone' || n.type === 'revenue').length}
                  </div>
                  <div className="text-sm text-gray-600">Thành tích</div>
                </div>
                <Award className="w-10 h-10 text-yellow-600 opacity-20" />
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="bg-white rounded-2xl p-3 shadow-lg">
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'all', label: 'Tất cả', icon: Bell },
                { value: 'unread', label: 'Chưa đọc', icon: AlertCircle, badge: unreadCount },
                { value: 'comment', label: 'Bình luận', icon: MessageSquare },
                { value: 'review', label: 'Đánh giá', icon: Star },
                { value: 'enrollment', label: 'Đăng ký', icon: Users },
                { value: 'revenue', label: 'Doanh thu', icon: DollarSign },
                { value: 'milestone', label: 'Thành tích', icon: Award }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.value}
                    onClick={() => setFilter(tab.value)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
                      filter === tab.value
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                    {tab.badge > 0 && (
                      <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs font-bold">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ===== NOTIFICATIONS LIST ===== */}
        {filteredNotifications.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-xl">
            <Bell className="w-20 h-20 mx-auto mb-4 text-gray-300" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Không có thông báo nào</h3>
            <p className="text-gray-500">
              {filter === 'unread' 
                ? 'Bạn đã đọc hết tất cả thông báo!' 
                : 'Chưa có thông báo nào trong danh mục này'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotifications.map((notif) => {
              const Icon = getIcon(notif.type);
              const colorGradient = getColorClasses(notif.color);
              
              return (
                <div
                  key={notif.id}
                  className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group ${
                    !notif.read ? 'border-2 border-blue-200' : ''
                  }`}
                >
                  <div className="flex items-start gap-4 p-6">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${colorGradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-bold text-gray-800 text-lg">
                              {notif.title}
                            </h3>
                            {!notif.read && (
                              <span className="px-2 py-0.5 bg-blue-100 text-blue-600 rounded-full text-xs font-bold animate-pulse">
                                MỚI
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 mb-2 leading-relaxed">
                            {notif.message}
                          </p>

                          {/* Additional Info */}
                          <div className="flex flex-wrap items-center gap-3 text-sm">
                            {notif.course && (
                              <span className="flex items-center gap-1.5 text-purple-600 bg-purple-50 px-3 py-1 rounded-lg font-medium">
                                <BookOpen className="w-4 h-4" />
                                {notif.course}
                              </span>
                            )}
                            {notif.lesson && (
                              <span className="flex items-center gap-1.5 text-blue-600 bg-blue-50 px-3 py-1 rounded-lg font-medium">
                                <Video className="w-4 h-4" />
                                {notif.lesson}
                              </span>
                            )}
                            {notif.rating && (
                              <span className="flex items-center gap-1 text-yellow-600">
                                {[...Array(notif.rating)].map((_, i) => (
                                  <Star key={i} className="w-4 h-4 fill-yellow-500" />
                                ))}
                              </span>
                            )}
                            {notif.count && (
                              <span className="flex items-center gap-1.5 text-green-600 bg-green-50 px-3 py-1 rounded-lg font-medium">
                                <Users className="w-4 h-4" />
                                {notif.count} người
                              </span>
                            )}
                            {notif.amount && (
                              <span className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg font-bold">
                                <DollarSign className="w-4 h-4" />
                                {notif.amount}
                              </span>
                            )}
                            {notif.milestone && (
                              <span className="flex items-center gap-1.5 text-purple-600 bg-purple-50 px-3 py-1 rounded-lg font-medium">
                                <Award className="w-4 h-4" />
                                {notif.milestone}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Avatar if exists */}
                        {notif.avatar && (
                          <img
                            src={notif.avatar}
                            alt="User"
                            className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                          />
                        )}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span>{notif.time}</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2">
                          {!notif.read && (
                            <button
                              onClick={() => markAsRead(notif.id)}
                              className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg font-medium transition-colors flex items-center gap-1.5 text-sm"
                            >
                              <Check className="w-4 h-4" />
                              Đánh dấu đã đọc
                            </button>
                          )}
                          <button
                            onClick={() => setSelectedNotif(selectedNotif === notif.id ? null : notif.id)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <MoreVertical className="w-5 h-5 text-gray-600" />
                          </button>
                        </div>
                      </div>

                      {/* Dropdown Menu */}
                      {selectedNotif === notif.id && (
                        <div className="mt-3 flex gap-2 animate-fadeIn">
                          <button className="flex-1 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                            <Eye className="w-4 h-4" />
                            Xem chi tiết
                          </button>
                          <button className="flex-1 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                            <Archive className="w-4 h-4" />
                            Lưu trữ
                          </button>
                          <button
                            onClick={() => deleteNotification(notif.id)}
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
            })}
          </div>
        )}

        {/* Load More Button */}
        {filteredNotifications.length > 0 && (
          <div className="mt-8 text-center">
            <button className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-700 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gray-200">
              Xem thêm thông báo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}