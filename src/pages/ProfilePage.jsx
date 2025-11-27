import React, { useState, useRef, useEffect } from "react";
import {
  Camera,
  Save,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Briefcase,
  Building,
  Link as LinkIcon,
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
  CheckCircle,
  Loader2,
  Globe,
  Github,
} from "lucide-react";

// --- Components con để tái sử dụng ---

// 1. Input Group Component
const InputGroup = ({ label, icon: Icon, type = "text", value, onChange, disabled, placeholder }) => (
  <div className="space-y-2">
    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
      {label}
    </label>
    <div className="relative group">
      {Icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors">
          <Icon size={18} />
        </div>
      )}
      <input
        type={type}
        value={value || ""}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        className={`w-full ${Icon ? "pl-10" : "pl-4"} pr-4 py-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed font-medium`}
      />
    </div>
  </div>
);

// 2. Tab Button Component
const TabButton = ({ active, onClick, icon: Icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
      active
        ? "bg-indigo-50 text-indigo-600 shadow-sm ring-1 ring-indigo-200"
        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
    }`}
  >
    <Icon size={18} />
    {label}
  </button>
);

// 3. Skeleton Loading Component (Hiệu ứng khi đang tải dữ liệu)
const ProfileSkeleton = () => (
  <div className="animate-pulse space-y-8">
    <div className="h-48 bg-gray-200 rounded-3xl w-full"></div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="h-96 bg-gray-200 rounded-3xl col-span-1"></div>
      <div className="h-96 bg-gray-200 rounded-3xl col-span-2"></div>
    </div>
  </div>
);

export default function ModernProfilePage() {
  // --- State Management ---
  const [isLoading, setIsLoading] = useState(true); // Giả lập trạng thái đang fetch API
  const [activeTab, setActiveTab] = useState("general"); // 'general' | 'work' | 'social'
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef(null);

  // State dữ liệu người dùng (Khởi tạo rỗng để chờ API)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    birthday: "",
    address: "",
    avatar: "",
    occupation: "",
    company: "",
    bio: "",
    website: "",
    facebook: "",
    linkedin: "",
    twitter: "",
    instagram: "",
    github: "",
  });

  // --- API Simulation ---
  useEffect(() => {
    // Đây là nơi bạn sẽ gọi API: axios.get('/api/me')...
    // Mô phỏng việc lấy dữ liệu mất 1.5 giây
    const fetchData = async () => {
      setTimeout(() => {
        setFormData({
            // Dữ liệu giả lập nhận từ API (Bỏ phần này đi khi bạn nối API thật)
            name: "Nguyễn Văn A",
            email: "nguyenvana@example.com",
            phone: "0912 345 678",
            birthday: "1995-08-15",
            address: "Hà Nội, Việt Nam",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            occupation: "Senior Frontend Developer",
            company: "Tech Solutions Inc.",
            bio: "Lập trình viên đam mê UI/UX với 5 năm kinh nghiệm ReactJS.",
            website: "https://nguyenvana.dev",
            facebook: "facebook.com",
            linkedin: "linkedin.com",
            twitter: "",
            instagram: "",
            github: "github.com",
        });
        setIsLoading(false);
      }, 1500);
    };

    fetchData();
  }, []);

  // --- Handlers ---
  const handleChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Xử lý upload ảnh ở đây (gửi lên server lấy URL về)
      const imageUrl = URL.createObjectURL(file);
      setFormData({ ...formData, avatar: imageUrl });
    }
  };

  const handleSubmit = async () => {
    setIsSaving(true);
    // Giả lập gọi API update
    setTimeout(() => {
      setIsSaving(false);
      alert("Cập nhật thông tin thành công!"); // Bạn có thể thay bằng Toast/Snackbar
    }, 1000);
  };

  // --- Render ---

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 md:p-12">
        <div className="max-w-7xl mx-auto">
          <ProfileSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* 1. Cover Image & Header Area */}
      <div className="relative h-64 bg-gradient-to-r from-slate-900 to-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            {/* Trang trí background */}
            <div className="w-96 h-96 bg-indigo-500 rounded-full blur-[100px] opacity-20 absolute -top-20 -left-20"></div>
            <div className="w-96 h-96 bg-purple-500 rounded-full blur-[100px] opacity-20 absolute -bottom-20 -right-20"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative pb-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* --- LEFT COLUMN: Profile Card (Sticky) --- */}
          <div className="w-full lg:w-1/3 xl:w-1/4 flex-shrink-0">
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-100/50 p-6 sticky top-8 border border-gray-100">
              {/* Avatar */}
              <div className="flex flex-col items-center">
                <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
                  <div className="w-32 h-32 rounded-full p-1 bg-white shadow-lg">
                    <img
                      src={formData.avatar || "https://via.placeholder.com/150"}
                      alt="Avatar"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-[2px] m-1">
                    <Camera className="text-white w-8 h-8" />
                  </div>
                  <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                </div>
                
                <h2 className="mt-4 text-xl font-bold text-gray-900">{formData.name}</h2>
                <p className="text-gray-500 font-medium text-sm">{formData.occupation}</p>
                
                <div className="flex items-center gap-2 mt-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Available for work
                </div>
              </div>

              {/* Stats / Quick Info */}
              <div className="mt-8 space-y-4 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-3 text-gray-600">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                    <Mail size={16} />
                  </div>
                  <span className="text-sm truncate font-medium">{formData.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                    <MapPin size={16} />
                  </div>
                  <span className="text-sm truncate font-medium">{formData.address}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                    <Building size={16} />
                  </div>
                  <span className="text-sm truncate font-medium">{formData.company}</span>
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: Editor Forms --- */}
          <div className="flex-1">
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-100/50 border border-gray-100 overflow-hidden">
              
              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-2 p-4 border-b border-gray-100 bg-white sticky top-0 z-10">
                <TabButton 
                  active={activeTab === 'general'} 
                  onClick={() => setActiveTab('general')} 
                  icon={User} 
                  label="Thông tin chung" 
                />
                <TabButton 
                  active={activeTab === 'work'} 
                  onClick={() => setActiveTab('work')} 
                  icon={Briefcase} 
                  label="Công việc" 
                />
                <TabButton 
                  active={activeTab === 'social'} 
                  onClick={() => setActiveTab('social')} 
                  icon={Globe} 
                  label="Mạng xã hội" 
                />
              </div>

              {/* Form Content */}
              <div className="p-6 lg:p-10 min-h-[500px]">
                
                {/* TAB: GENERAL */}
                {activeTab === 'general' && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <InputGroup label="Họ và tên" icon={User} value={formData.name} onChange={(e) => handleChange(e, 'name')} />
                      <InputGroup label="Email" icon={Mail} type="email" value={formData.email} onChange={(e) => handleChange(e, 'email')} disabled />
                      <InputGroup label="Số điện thoại" icon={Phone} type="tel" value={formData.phone} onChange={(e) => handleChange(e, 'phone')} />
                      <InputGroup label="Ngày sinh" icon={Calendar} type="date" value={formData.birthday} onChange={(e) => handleChange(e, 'birthday')} />
                      <div className="md:col-span-2">
                        <InputGroup label="Địa chỉ" icon={MapPin} value={formData.address} onChange={(e) => handleChange(e, 'address')} />
                      </div>
                      <div className="md:col-span-2">
                         <label className="text-sm font-semibold text-gray-700 mb-2 block">Giới thiệu bản thân</label>
                         <textarea
                            rows={4}
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none font-medium text-gray-900"
                            placeholder="Viết đôi dòng về bạn..."
                            value={formData.bio}
                            onChange={(e) => handleChange(e, 'bio')}
                         />
                         <p className="text-xs text-gray-400 mt-2 text-right">Tối đa 500 ký tự</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB: WORK */}
                {activeTab === 'work' && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputGroup label="Nghề nghiệp / Chức danh" icon={Briefcase} value={formData.occupation} onChange={(e) => handleChange(e, 'occupation')} />
                        <InputGroup label="Công ty" icon={Building} value={formData.company} onChange={(e) => handleChange(e, 'company')} />
                        <div className="md:col-span-2">
                          <InputGroup label="Website cá nhân / Portfolio" icon={Globe} value={formData.website} onChange={(e) => handleChange(e, 'website')} placeholder="https://..." />
                        </div>
                     </div>
                     
                     <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 mt-6">
                        <h4 className="text-blue-800 font-bold mb-2 flex items-center gap-2">
                            <CheckCircle size={18} />
                            Trạng thái công việc
                        </h4>
                        <p className="text-blue-600 text-sm mb-4">
                            Bật tùy chọn này để nhà tuyển dụng biết bạn đang sẵn sàng đón nhận cơ hội mới.
                        </p>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                            <span className="ml-3 text-sm font-medium text-gray-900">Đang tìm việc</span>
                        </label>
                     </div>
                  </div>
                )}

                {/* TAB: SOCIAL */}
                {activeTab === 'social' && (
                   <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <InputGroup label="Facebook" icon={Facebook} value={formData.facebook} onChange={(e) => handleChange(e, 'facebook')} placeholder="Username" />
                      <InputGroup label="LinkedIn" icon={Linkedin} value={formData.linkedin} onChange={(e) => handleChange(e, 'linkedin')} placeholder="Profile URL" />
                      <InputGroup label="Twitter / X" icon={Twitter} value={formData.twitter} onChange={(e) => handleChange(e, 'twitter')} placeholder="@username" />
                      <InputGroup label="Instagram" icon={Instagram} value={formData.instagram} onChange={(e) => handleChange(e, 'instagram')} placeholder="@username" />
                      <InputGroup label="GitHub" icon={Github} value={formData.github} onChange={(e) => handleChange(e, 'github')} placeholder="Username" />
                   </div>
                )}

              </div>

              {/* Action Footer */}
              <div className="p-6 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
                 <p className="text-sm text-gray-500 italic hidden sm:block">
                    Lần cập nhật cuối: Hôm qua
                 </p>
                 <div className="flex gap-4 w-full sm:w-auto">
                    <button 
                        className="flex-1 sm:flex-none px-6 py-3 rounded-xl font-bold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all"
                        onClick={() => alert("Đã hủy thay đổi")}
                    >
                        Hủy
                    </button>
                    <button 
                        onClick={handleSubmit}
                        disabled={isSaving}
                        className="flex-1 sm:flex-none px-8 py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {isSaving ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Đang lưu...
                            </>
                        ) : (
                            <>
                                <Save size={20} />
                                Lưu thay đổi
                            </>
                        )}
                    </button>
                 </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}