import React, { useState, useRef } from "react";
import {
  Camera,
  Save,
  User,
  Mail,
  Phone,
  Calendar,
  Edit3,
  CheckCircle,
  MapPin,
  Briefcase,
  GraduationCap,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Award,
  TrendingUp,
  Target,
  X,
  Link2,
} from "lucide-react";
import { useScrollToTop } from "../hooks/useScrollToTop";

export default function ProfilePage() {
  useScrollToTop();
  const [form, setForm] = useState({
    name: "Nguyễn Văn A",
    email: "a@example.com",
    phone: "0912345678",
    birthday: "1990-01-01",
    avatarUrl: "https://i.pravatar.cc/150?img=3",
    location: "Hà Nội, Việt Nam",
    occupation: "Full Stack Developer",
    company: "Aptech Vietnam",
    bio: "Passionate developer with 5+ years of experience in web development. Love creating beautiful and functional applications.",
    facebook: "facebook.com/user",
    linkedin: "linkedin.com/in/user",
    twitter: "twitter.com/user",
    instagram: "instagram.com/user",
  });

  const [snack, setSnack] = useState({ open: false, message: "", type: "success" });
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef();

  const onChange = (key) => (e) => setForm((s) => ({ ...s, [key]: e.target.value }));

  const handleAvatarClick = () => fileInputRef.current.click();

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setForm((s) => ({ ...s, avatarUrl: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setSnack({ open: true, message: "Đã lưu thông tin cá nhân thành công!", type: "success" });
    setIsEditing(false);
    setTimeout(() => setSnack({ ...snack, open: false }), 3000);
  };

  const profileCompleteness = 85;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-white opacity-5 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300 opacity-10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-300 opacity-5 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* LEFT COLUMN - Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden sticky top-8">
              {/* Header Background */}
              <div className="h-32 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative">
                <div className="absolute inset-0 bg-black/10"></div>
              </div>

              {/* Avatar Section */}
              <div className="relative px-6 pb-6">
                <div className="flex flex-col items-center -mt-20">
                  <div
                    className="relative cursor-pointer group"
                    onClick={handleAvatarClick}
                  >
                    <div className="w-36 h-36 rounded-full border-6 border-white shadow-2xl overflow-hidden">
                      <img
                        src={form.avatarUrl}
                        alt={form.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <Camera className="w-8 h-8 text-white" />
                    </div>

                    {/* Verified Badge */}
                    <div className="absolute bottom-2 right-2 w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>

                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleAvatarChange}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>

                  {/* Name & Title */}
                  <h2 className="text-2xl font-black text-gray-900 mt-4 text-center">
                    {form.name}
                  </h2>
                  <p className="text-gray-600 font-medium text-center mt-1">
                    {form.occupation}
                  </p>

                  {/* Badges */}
                  <div className="flex gap-2 mt-4">
                    <span className="px-4 py-1.5 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" />
                      Pro Member
                    </span>
                    <span className="px-4 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-6"></div>

                  {/* Profile Completeness */}
                  <div className="w-full mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-gray-900">Hoàn thiện hồ sơ</span>
                      <span className="text-sm font-black text-purple-600">{profileCompleteness}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full transition-all duration-500 relative overflow-hidden"
                        style={{ width: `${profileCompleteness}%` }}
                      >
                        <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-6"></div>

                  {/* Contact Info */}
                  <div className="w-full space-y-4">
                    <div className="flex items-center gap-3 text-gray-700 hover:text-purple-600 transition-colors group">
                      <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                        <Mail className="w-5 h-5 text-purple-600" />
                      </div>
                      <span className="text-sm font-medium truncate">{form.email}</span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-700 hover:text-purple-600 transition-colors group">
                      <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center group-hover:bg-indigo-200 transition-colors">
                        <Phone className="w-5 h-5 text-indigo-600" />
                      </div>
                      <span className="text-sm font-medium">{form.phone}</span>
                    </div>

                    <div className="flex items-center gap-3 text-gray-700 hover:text-purple-600 transition-colors group">
                      <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center group-hover:bg-pink-200 transition-colors">
                        <MapPin className="w-5 h-5 text-pink-600" />
                      </div>
                      <span className="text-sm font-medium">{form.location}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="w-full grid grid-cols-3 gap-3 mt-6">
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 p-3 rounded-2xl text-center hover:shadow-lg transition-all">
                      <Target className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
                      <div className="text-xl font-black text-indigo-600">12</div>
                      <div className="text-xs text-gray-600 font-semibold">Khóa học</div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 p-3 rounded-2xl text-center hover:shadow-lg transition-all">
                      <TrendingUp className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                      <div className="text-xl font-black text-purple-600">45</div>
                      <div className="text-xs text-gray-600 font-semibold">Bài học</div>
                    </div>
                    <div className="bg-gradient-to-br from-pink-50 to-orange-50 border-2 border-pink-200 p-3 rounded-2xl text-center hover:shadow-lg transition-all">
                      <Award className="w-5 h-5 text-pink-600 mx-auto mb-1" />
                      <div className="text-xl font-black text-pink-600">8</div>
                      <div className="text-xs text-gray-600 font-semibold">Chứng chỉ</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Forms */}
          <div className="lg:col-span-3 space-y-6">
            {/* Header Card */}
            <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl border border-white/50">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Thông tin cá nhân
                  </h1>
                  <p className="text-gray-600 font-medium mt-1">Quản lý hồ sơ của bạn</p>
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all duration-300 ${
                    isEditing
                      ? "bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-400"
                      : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-xl hover:shadow-purple-500/50 hover:-translate-y-0.5"
                  }`}
                >
                  {isEditing ? (
                    <>
                      <X className="w-5 h-5" />
                      <span>Hủy</span>
                    </>
                  ) : (
                    <>
                      <Edit3 className="w-5 h-5" />
                      <span>Chỉnh sửa</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Basic Info Card */}
            <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <User className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-black text-gray-900">Thông tin cơ bản</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Họ và tên</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={form.name}
                      onChange={onChange("name")}
                      className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl font-medium transition-all ${
                        isEditing
                          ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      disabled
                      value={form.email}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl font-medium bg-gray-50 text-gray-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Số điện thoại</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      disabled={!isEditing}
                      value={form.phone}
                      onChange={onChange("phone")}
                      className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl font-medium transition-all ${
                        isEditing
                          ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Ngày sinh</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      disabled={!isEditing}
                      value={form.birthday}
                      onChange={onChange("birthday")}
                      className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl font-medium transition-all ${
                        isEditing
                          ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Địa chỉ</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={form.location}
                      onChange={onChange("location")}
                      className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl font-medium transition-all ${
                        isEditing
                          ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Job Info Card */}
            <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-black text-gray-900">Thông tin nghề nghiệp</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Nghề nghiệp</label>
                  <div className="relative">
                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={form.occupation}
                      onChange={onChange("occupation")}
                      className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl font-medium transition-all ${
                        isEditing
                          ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Công ty</label>
                  <div className="relative">
                    <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={form.company}
                      onChange={onChange("company")}
                      className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl font-medium transition-all ${
                        isEditing
                          ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Giới thiệu bản thân</label>
                  <textarea
                    disabled={!isEditing}
                    value={form.bio}
                    onChange={onChange("bio")}
                    rows={4}
                    className={`w-full px-4 py-3 border-2 rounded-xl font-medium transition-all resize-none ${
                      isEditing
                        ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                        : "border-gray-200 bg-gray-50 text-gray-600"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Social Links Card */}
            <div className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-600 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Link2 className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-black text-gray-900">Liên kết mạng xã hội</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Facebook</label>
                  <div className="relative">
                    <Facebook className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={form.facebook}
                      onChange={onChange("facebook")}
                      className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl font-medium transition-all ${
                        isEditing
                          ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">LinkedIn</label>
                  <div className="relative">
                    <Linkedin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-700" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={form.linkedin}
                      onChange={onChange("linkedin")}
                      className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl font-medium transition-all ${
                        isEditing
                          ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Twitter</label>
                  <div className="relative">
                    <Twitter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-sky-500" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={form.twitter}
                      onChange={onChange("twitter")}
                      className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl font-medium transition-all ${
                        isEditing
                          ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Instagram</label>
                  <div className="relative">
                    <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-600" />
                    <input
                      type="text"
                      disabled={!isEditing}
                      value={form.instagram}
                      onChange={onChange("instagram")}
                      className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl font-medium transition-all ${
                        isEditing
                          ? "border-purple-300 focus:border-purple-600 focus:ring-4 focus:ring-purple-100 bg-white"
                          : "border-gray-200 bg-gray-50 text-gray-600"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Save Buttons */}
            {isEditing && (
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-2xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-300"
                >
                  Hủy bỏ
                </button>
                <button
                  onClick={handleSave}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-purple-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center gap-3"
                >
                  <Save className="w-5 h-5" />
                  <span>Lưu thay đổi</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {snack.open && (
        <div className="fixed bottom-8 right-8 z-50 animate-slideIn">
          <div className={`px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-xl flex items-center gap-3 ${
            snack.type === "success"
              ? "bg-green-500 text-white"
              : "bg-red-500 text-white"
          }`}>
            <CheckCircle className="w-6 h-6" />
            <span className="font-bold">{snack.message}</span>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}