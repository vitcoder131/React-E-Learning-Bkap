import React from "react";
import { useNavigate } from "react-router-dom";
import videoBackground from "../assets/videos/mixkit-sparkling-particles-on-blue-background-18154-hd-ready.mp4";

const HomePage = ({ setShowLogin, setShowRegister }) => {
  const navigate = useNavigate();

  const slides = [
    {
      title: "Thư viện Bài giảng",
      description:
        "Go ahead and say just a little more about what you do. Khám phá các khóa học lập trình từ cơ bản đến nâng cao.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop",
      gradient:
        "linear-gradient(135deg, #ffd4e5 0%, #e1bee7 30%, #c5cae9 60%, #b3e5fc 100%)",
    },
    {
      title: "Học lập trình miễn phí",
      description:
        "Nơi chia sẻ kiến thức và kinh nghiệm lập trình cho mọi người. Tham gia cộng đồng học tập năng động.",
      image: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png",
      gradient:
        "linear-gradient(135deg, #fff9c4 0%, #f0f4c3 50%, #dcedc8 100%)",
    },
    {
      title: "Cộng đồng Developer",
      description:
        "Kết nối với hàng nghìn lập trình viên, chia sẻ kinh nghiệm và cùng nhau phát triển.",
      image: "https://cdn-icons-png.flaticon.com/512/747/747376.png",
      gradient:
        "linear-gradient(135deg, #b2dfdb 0%, #b2ebf2 50%, #e0f2f1 100%)",
    },
  ];

  const courses = [
    {
      title: "Toán học",
      description:
        "Call out a feature, benefit, or value of your site or product that can stand on its own.",
      icon: "✨",
      gradient: "linear-gradient(135deg, #d4f4dd 0%, #e8f5e9 100%)",
      id: "math",
    },
    {
      title: "Công nghệ thông tin",
      description:
        "Cards are a great way to organize content in a collection—products, case studies, services, and more.",
      icon: "💡",
      gradient:
        "linear-gradient(135deg, #f5d5c0 30%, #e8cfc4 50%, #d5b8ad 70%)",
      id: "it",
    },
    {
      title: "Văn học",
      description:
        "Add more cards to this little stack to build out a grid of whatever size and shape you need.",
      icon: "📚",
      gradient: "linear-gradient(135deg, #80deea 0%, #ffccbc 100%)",
      id: "literature",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "#fafafa",
        minHeight: "100vh",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* HERO SECTION */}
      <div style={{ maxWidth: "1400px", margin: "60px auto", padding: "0 50px" }}>
        <section
          style={{
            borderRadius: "28px",
            overflow: "hidden",
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            background: "linear-gradient(135deg, #ffd4e5 0%, #e1bee7 30%, #c5cae9 60%, #b3e5fc 100%)",
            display: "grid",
            gridTemplateColumns: "1fr",
            alignItems: "center",
            minHeight: "420px",
            position: "relative",
          }}
        >
          {/* VIDEO BACKGROUND */}
          <video
            autoPlay
            muted
            loop
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
              opacity: 0.4,
            }}
          >
            <source src={videoBackground} type="video/mp4" />
          </video>

          {/* OVERLAY */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg, #ffd4e5 0%, #e1bee7 30%, #c5cae9 60%, #b3e5fc 100%)",
              zIndex: 1,
              opacity: 0.7,
            }}
          />

          {/* LEFT CONTENT */}
          <div style={{ padding: "80px 60px", position: "relative", zIndex: 2 }}>
            <h1
              style={{
                fontSize: "48px",
                fontWeight: 800,
                marginBottom: "20px",
                color: "#111",
                lineHeight: 1.2,
              }}
            >
              Tìm kiếm <br />
              <span style={{ color: "#007bff" }}>slide đẹp</span> cho bạn
            </h1>

            <p
              style={{
                fontSize: "18px",
                color: "#333",
                opacity: 0.8,
                marginBottom: "40px",
              }}
            >
              Khám phá hàng trăm slide sáng tạo được chia sẻ bởi cộng đồng.
            </p>

            {/* BUTTON GROUPS */}
            <div
              style={{
                display: "flex",
                gap: "16px",
                maxWidth: "450px",
              }}
            >
              <button
                onClick={() => {
                  navigate("/library");
                  window.scrollTo(0, 0);
                }}
                style={{
                  background: "#000",
                  color: "#fff",
                  fontWeight: 700,
                  border: "none",
                  borderRadius: "10px",
                  padding: "12px 32px",
                  cursor: "pointer",
                  fontSize: "16px",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#222")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#000")}
              >
                Go
              </button>
              <button
                onClick={() => {
                  navigate("/library");
                  window.scrollTo(0, 0);
                }}
                style={{
                  background: "transparent",
                  color: "#000",
                  fontWeight: 700,
                  border: "2px solid #000",
                  borderRadius: "10px",
                  padding: "10px 32px",
                  cursor: "pointer",
                  fontSize: "16px",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#000";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#000";
                }}
              >
                More
              </button>
            </div>
          </div>


        </section>
      </div>

      {/* COURSES SECTION */}
      <div style={{ maxWidth: "1400px", margin: "60px auto", padding: "0 50px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "40px",
          }}
        >
          <h2 style={{ fontSize: "36px", fontWeight: 700 }}>Thư viện Bài giảng</h2>
          <span
            style={{
              background: "#007bff",
              color: "white",
              padding: "4px 12px",
              borderRadius: "20px",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            MỚI
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "30px",
          }}
        >
          {courses.map((course, index) => (
            <div
              key={index}
              onClick={() => {
                navigate(`/library`);
                window.scrollTo(0, 0);
              }}
              style={{
                background: "white",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 2px 15px rgba(0,0,0,0.06)",
                transition: "all 0.3s",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 6px 25px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 2px 15px rgba(0,0,0,0.06)";
              }}
            >
              <div
                style={{
                  height: "200px",
                  background: course.gradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "60px",
                  flexShrink: 0,
                }}
              >
                {course.icon}
              </div>

              <div style={{ padding: "30px", display: "flex", flexDirection: "column", flex: 1 }}>
                <h3 style={{ fontSize: "22px", fontWeight: 600, marginBottom: "12px" }}>
                  {course.title}
                </h3>

                <p
                  style={{
                    color: "#666",
                    lineHeight: 1.6,
                    marginBottom: "20px",
                    flex: 1,
                  }}
                >
                  {course.description}
                </p>

                <div
                  style={{
                    color: "#333",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "auto",
                    pointerEvents: "none",
                  }}
                >
                  Call to action →
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QUOTE SECTION */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "100px auto",
          padding: "0 50px",
          textAlign: "center",
        }}
      >
        <blockquote
          style={{
            fontSize: "42px",
            fontWeight: 900,
            lineHeight: 1.3,
            marginBottom: "40px",
          }}
        >
          "A large, heavily bolded quote for emphasis and breaking up content."
        </blockquote>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "15px",
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #ffeaa7, #fdcb6e)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
            }}
          >
            👤
          </div>

          <div style={{ textAlign: "left" }}>
            <h4 style={{ fontSize: "18px", marginBottom: "4px", fontWeight: 600 }}>
              Andi Antonnae
            </h4>
            <p style={{ color: "#666", fontSize: "14px", margin: "0" }}>
              Transport at Suite Nectar
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
