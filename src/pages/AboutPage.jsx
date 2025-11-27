import React from "react";
import { useNavigate } from "react-router-dom";
import { useScrollToTop } from "../hooks/useScrollToTop";
import {
  Users,
  GraduationCap,
  Presentation,
  TrendingUp,
  Lightbulb,
  Eye,
  Rocket,
  Star,
  Award,
  Mail,
  Linkedin,
  Github,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

// ========== DATA CONSTANTS ==========
// Giữ nguyên dữ liệu, nhưng tinh chỉnh màu sắc để đồng bộ với theme Blue/Indigo
const STATS_DATA = [
  {
    icon: Users,
    label: "Thành viên",
    value: "1,500+",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: GraduationCap,
    label: "Giảng viên",
    value: "120+",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    icon: Presentation,
    label: "Slide chia sẻ",
    value: "800+",
    color: "text-sky-600",
    bg: "bg-sky-50",
  },
  {
    icon: TrendingUp,
    label: "Chủ đề",
    value: "30+",
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
];

const FEATURES_DATA = [
  {
    icon: Lightbulb,
    title: "Sáng tạo không giới hạn",
    desc: "Không gian mở để chia sẻ ý tưởng và phát triển bài giảng độc đáo.",
    color: "bg-blue-500",
  },
  {
    icon: TrendingUp,
    title: "Cập nhật liên tục",
    desc: "Tiếp cận công nghệ và kiến thức mới nhất mỗi ngày từ cộng đồng.",
    color: "bg-indigo-500",
  },
  {
    icon: Eye,
    title: "Tầm nhìn bền vững",
    desc: "Xây dựng nền tảng tri thức vững chắc cho thế hệ lập trình viên tương lai.",
    color: "bg-sky-500",
  },
];

const TEAM_DATA = [
  {
    name: "Nguyễn Anh Lương",
    role: "Founder & Lead Developer",
    img: "", // Placeholder for image logic
    skills: ["React", "Node.js", "MongoDB"],
  },
  {
    name: "Trương Minh Quang",
    role: "UI/UX Designer",
    img: "",
    skills: ["Figma", "Design System"],
  },
  {
    name: "Đinh Quốc Bảo",
    role: "Backend Engineer",
    img: "",
    skills: ["Java", "Microservices"],
  },
];

const VALUES_DATA = [
  {
    icon: Star,
    title: "Chất lượng hàng đầu",
    desc: "Chúng tôi cam kết nội dung được kiểm duyệt kỹ lưỡng, đảm bảo giá trị học thuật cao nhất.",
  },
  {
    icon: Users,
    title: "Cộng đồng gắn kết",
    desc: "Xây dựng môi trường học tập tích cực, nơi mọi người hỗ trợ nhau cùng tiến bộ.",
  },
  {
    icon: Award,
    title: "Chuyên nghiệp",
    desc: "Quy trình làm việc và tiêu chuẩn giảng dạy tiệm cận với môi trường quốc tế.",
  },
];

// ========== MAIN COMPONENT ==========
export default function AboutPage() {
  const navigate = useNavigate();
  useScrollToTop();

  const handleNavigation = (path) => {
    window.scrollTo(0, 0);
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION - Modern Blue Gradient & Glassmorphism */}
      <div className="relative pt-32 pb-48 md:pt-40 md:pb-64 overflow-hidden bg-slate-900">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-700 to-violet-800 opacity-95"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light"></div>
        
        {/* Animated Orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-400/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-blue-50 text-sm font-semibold shadow-lg hover:bg-white/20 transition-all cursor-default">
              <Sparkles className="w-4 h-4 text-blue-200" />
              <span>Chào mừng đến với Aptech Slide Library</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-sm leading-tight">
              Nơi tri thức <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200">
                được chia sẻ & lan tỏa
              </span>
            </h1>

            <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-blue-100/90 font-medium">
              Nền tảng kết nối giảng viên và sinh viên Aptech Việt Nam. 
              Cùng nhau xây dựng kho tàng bài giảng chất lượng cao.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <button
                onClick={() => handleNavigation("/contact")}
                className="group px-8 py-4 bg-white text-indigo-700 font-bold rounded-full shadow-xl shadow-blue-900/20 hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Liên hệ ngay
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => handleNavigation("/")} // Giả sử về trang chủ hoặc explore
                className="px-8 py-4 bg-transparent border border-white/30 text-white font-bold rounded-full hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                Khám phá thư viện
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. STATS SECTION - Floating Cards */}
      <div className="relative -mt-24 md:-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 shadow-xl shadow-blue-900/5 hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-2 transition-all duration-300 border border-gray-100 flex flex-col items-center justify-center text-center"
              >
                <div className={`w-16 h-16 mb-4 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="w-8 h-8" />
                </div>
                <div className="text-4xl font-black text-slate-800 mb-1">
                  {stat.value}
                </div>
                <div className="text-slate-500 font-semibold text-sm uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. MISSION & VISION - Asymmetrical Layout */}
      <div className="py-24 md:py-32 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left Content */}
            <div className="lg:w-1/2 space-y-8">
              <div>
                <span className="text-indigo-600 font-bold tracking-wider text-sm uppercase mb-2 block">Về chúng tôi</span>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                  Kiến tạo tương lai <br />
                  <span className="text-blue-600">giáo dục công nghệ</span>
                </h2>
              </div>
              
              <p className="text-lg text-slate-600 leading-relaxed">
                Aptech Slide Library không chỉ là một kho lưu trữ. Đây là một hệ sinh thái sống động nơi tri thức được cập nhật từng giờ, giúp giảng viên tối ưu hóa bài giảng và sinh viên tiếp cận kiến thức chuẩn quốc tế.
              </p>

              <div className="space-y-4">
                {[
                  "Nền tảng chia sẻ slide học thuật hàng đầu.",
                  "Kết nối cộng đồng Aptech trên toàn quốc.",
                  "Hỗ trợ công cụ giảng dạy trực quan."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-blue-500 flex-shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
              </div>
            </div>

            {/* Right Image Composition */}
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-900/20 border-8 border-white">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Team working"
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-600 rounded-3xl -z-0 opacity-20 rotate-12"></div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-400 rounded-full -z-0 opacity-20 blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. VALUES - Grid Cards */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Giá trị cốt lõi</h2>
            <p className="text-slate-600 text-lg">
              Những nguyên tắc định hình văn hóa và cách chúng tôi phục vụ cộng đồng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES_DATA.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-blue-100 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 5. WHY CHOOSE US - Feature Highlights */}
      <div className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-16 md:text-center max-w-3xl mx-auto">
             <h2 className="text-3xl md:text-4xl font-bold mb-6">Tại sao chọn Aptech Slide Library?</h2>
             <p className="text-slate-300 text-lg">Nền tảng được tối ưu hóa cho trải nghiệm học tập và chia sẻ tốt nhất.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES_DATA.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700 hover:border-blue-500/50 transition-colors duration-300">
                  <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 6. TEAM SECTION - Clean Profile Cards */}
      <div className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Đội ngũ phát triển</h2>
            <p className="text-slate-600">Gặp gỡ những người đứng sau nền tảng</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_DATA.map((member, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center"
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 p-1 mb-4">
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                        {/* Placeholder Avatar */}
                        <span className="text-3xl font-bold text-blue-600">{member.name.charAt(0)}</span>
                    </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                <p className="text-blue-600 font-medium text-sm mb-4">{member.role}</p>
                
                <div className="flex gap-2 mb-6">
                    {member.skills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                            {skill}
                        </span>
                    ))}
                </div>

                <div className="flex gap-4 mt-auto">
                    <button className="p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                        <Github className="w-5 h-5" />
                    </button>
                    <button className="p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                        <Linkedin className="w-5 h-5" />
                    </button>
                    <button className="p-2 rounded-full bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                        <Mail className="w-5 h-5" />
                    </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7. CTA SECTION */}
      <div className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-800"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-8 z-10">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Sẵn sàng để chia sẻ & học hỏi?
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Tham gia cộng đồng Aptech Slide Library ngay hôm nay để không bỏ lỡ những bài giảng giá trị.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={() => handleNavigation("/contact")}
              className="px-10 py-4 bg-white text-blue-700 font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Liên hệ ngay
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}