import React, { useState, useEffect } from "react";
import {
  Typography,
  Box,
  CircularProgress,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Paper,
  Grid
} from "@mui/material";
import { ArrowBack, Download, VideoLibrary } from "@mui/icons-material";
import { useParams, useNavigate } from "react-router-dom";

export default function InstructorLessonPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  // ===== MOCK API =====
  useEffect(() => {
    setTimeout(() => {
      setLesson({
        id,
        title: "Giới thiệu về ReactJS",
        description:
          "Bài giảng cung cấp tổng quan về ReactJS, lịch sử phát triển và các khái niệm cơ bản.",
        duration: "15:30",
        type: "video",
        file_url:
          "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        course: { id: 1, title: "Lập trình ReactJS cơ bản" },
        content: `
          <b>Giới thiệu nội dung:</b>
          <ul>
            <li>Lịch sử React</li>
            <li>Virtual DOM</li>
            <li>Components</li>
            <li>Props - State - Lifecycle</li>
          </ul>

          <b>Tài liệu tham khảo:</b><br/>
          https://reactjs.org/docs
        `,
        updated_at: "2025-01-11"
      });
      setLoading(false);
    }, 600);
  }, [id]);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = lesson.file_url;
    link.download = lesson.title + ".mp4";
    link.click();
  };

  if (loading)
    return (
      <Box sx={{ textAlign: "center", p: 5 }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box sx={{ p: 4, maxWidth: 1300, mx: "auto" }}>
      {/* ===== BACK BUTTON ===== */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate(`/instructor/courses/${lesson.course.id}`)}
        sx={{
          mb: 3,
          textTransform: "none",
          borderRadius: 3,
          px: 2,
          py: 0.8,
          fontWeight: 600
        }}
      >
        Quay lại khóa học
      </Button>

      {/* ===== HEADER CARD ===== */}
      <Card
        elevation={0}
        sx={{
          mb: 4,
          p: 4,
          borderRadius: 4,
          background: "white",
          boxShadow:
            "0 24px 48px rgba(0,0,0,0.05), 0 10px 20px rgba(0,0,0,0.04)",
        }}
      >
        <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
          {lesson.title}
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 3, maxWidth: "85%" }}>
          {lesson.description}
        </Typography>

        <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 2 }}>
          <Chip
            icon={<VideoLibrary />}
            label="Video bài giảng"
            color="primary"
            sx={{ borderRadius: 2 }}
          />
          <Chip
            label={`Thời lượng: ${lesson.duration}`}
            sx={{ borderRadius: 2 }}
          />
          <Chip
            label={lesson.course.title}
            variant="outlined"
            sx={{ borderRadius: 2 }}
          />
        </Box>

        <Button
          variant="contained"
          startIcon={<Download />}
          sx={{
            borderRadius: 3,
            textTransform: "none",
            px: 3,
            py: 1.3,
            fontWeight: 600,
            fontSize: 15
          }}
          onClick={handleDownload}
        >
          Tải xuống bài giảng
        </Button>
      </Card>

      {/* ===== CONTENT AREA ===== */}
      <Grid container spacing={4}>
        {/* LEFT - VIDEO PLAYER */}
        <Grid item xs={12} md={8}>
          <Card
            elevation={0}
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              boxShadow:
                "0 18px 38px rgba(0,0,0,0.06), 0 8px 18px rgba(0,0,0,0.04)"
            }}
          >
            <video
              controls
              style={{
                width: "100%",
                borderRadius: "32px 32px 0 0",
                background: "#000",
                maxHeight: "460px",
                objectFit: "cover",
              }}
            >
              <source src={lesson.file_url} type="video/mp4" />
            </video>

            <Box sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={700}>
                Đang phát: {lesson.title}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                Thời lượng: {lesson.duration}
              </Typography>
            </Box>
          </Card>
        </Grid>

        {/* RIGHT SIDEBAR */}
        <Grid item xs={12} md={4}>
          {/* Nội dung bài giảng */}
          <Card
            elevation={0}
            sx={{
              mb: 3,
              p: 3,
              borderRadius: 4,
              background: "white",
              boxShadow:
                "0 14px 32px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.04)"
            }}
          >
            <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
              📝 Nội dung bài giảng
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Paper
              variant="outlined"
              sx={{
                p: 2.2,
                borderRadius: 3,
                background: "#fafafa",
                maxHeight: 320,
                overflowY: "auto"
              }}
            >
              <div
                dangerouslySetInnerHTML={{ __html: lesson.content }}
                style={{ lineHeight: 1.7, fontSize: 15 }}
              />
            </Paper>
          </Card>

          {/* Thông tin bài giảng */}
          <Card
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 4,
              background: "white",
              boxShadow:
                "0 14px 32px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.04)"
            }}
          >
            <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
              ℹ️ Thông tin bài giảng
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Info label="Loại" value="Video" />
            <Info label="Thời lượng" value={lesson.duration} />
            <Info label="Khóa học" value={lesson.course.title} />
            <Info label="Cập nhật" value={lesson.updated_at} />
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

function Info({ label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        mb: 1.4,
      }}
    >
      <Typography color="text.secondary">{label}</Typography>
      <Typography fontWeight={600}>{value}</Typography>
    </Box>
  );
}
