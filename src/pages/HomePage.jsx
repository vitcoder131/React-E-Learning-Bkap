import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useScrollToTop } from "../hooks/useScrollToTop";
import axios from "axios";

import videoBackground from "../assets/videos/mixkit-sparkling-particles-on-blue-background-18154-hd-ready.mp4";

const HomePage = ({ setShowLogin, setShowRegister }) => {
  const navigate = useNavigate();
  useScrollToTop();

  // ===== CATEGORY FROM API =====
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/v1/category");
        setCategories(res.data.data); // lấy danh sách category thật
      } catch (error) {
        console.error("Lỗi tải danh mục:", error);
      }
    };

    fetchCategories();
  }, []);

  const slides = [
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
            boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            display: "grid",
            gridTemplateColumns: "1fr",
            alignItems: "center",
            minHeight: "480px",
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
              opacity: 0.6,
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
              background:
                "linear-gradient(135deg, rgba(102,126,234,0.15) 0%, rgba(118,75,162,0.15) 100%)",
              backdropFilter: "blur(0px)",
              zIndex: 1,
              opacity: 1,
            }}
          />

          {/* HERO CONTENT */}
          <div style={{ padding: "100px 80px", position: "relative", zIndex: 2 }}>
            <h1
              style={{
                fontSize: "56px",
                fontWeight: 900,
                marginBottom: "24px",
                color: "#fff",
                lineHeight: 1.15,
              }}
            >
              Tìm kiếm <br />
              <span style={{ color: "#4fc3f7" }}>Slide Đẹp</span> cho bạn
            </h1>

            <p
              style={{
                fontSize: "20px",
                color: "#fff",
                opacity: 0.95,
                marginBottom: "48px",
                maxWidth: "500px",
                lineHeight: 1.6,
              }}
            >
              Khám phá hàng trăm slide sáng tạo được chia sẻ bởi cộng đồng.
            </p>

            <div style={{ display: "flex", gap: "16px" }}>
              <button
                onClick={() => navigate("/instructor/courses")}
                style={{
                  background: "#ffd700",
                  color: "#333",
                  fontWeight: 800,
                  border: "none",
                  borderRadius: "12px",
                  padding: "16px 40px",
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                Khám Phá Ngay
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* ===== CÁC KHÓA HỌC NỔI BẬT (LẤY TỪ API) ===== */}
      <div style={{ maxWidth: "1400px", margin: "60px auto", padding: "0 50px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "40px",
          }}
        >
          <h2 style={{ fontSize: "36px", fontWeight: 700 }}>
            Các Khóa Học Nổi Bật
          </h2>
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
            API
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "30px",
          }}
        >
          {categories.map((cate) => (
            <div
              key={cate.id}
              onClick={() => {
                navigate(`/instructor/courses?categoryId=${cate.id}`);
                window.scrollTo(0, 0);
              }}
              style={{
                background: "white",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 2px 15px rgba(0,0,0,0.06)",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              {/* IMAGE */}
              <div style={{ height: "200px", overflow: "hidden" }}>
                <img
                  src={cate.imageUrl ?? "https://placehold.co/600x400"}
                  alt={cate.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* CONTENT */}
              <div style={{ padding: "30px" }}>
                <h3 style={{ fontSize: "22px", fontWeight: 600 }}>
                  {cate.name}
                </h3>
                <p style={{ color: "#666", marginTop: "10px", lineHeight: 1.6 }}>
                  {cate.description}
                </p>

                <div style={{ marginTop: "20px", fontWeight: 600 }}>
                  Xem chi tiết →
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

        <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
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
            <h4 style={{ fontSize: "18px", fontWeight: 600 }}>
              Andi Antonnae
            </h4>
            <p style={{ color: "#666", fontSize: "14px" }}>
              Transport at Suite Nectar
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
