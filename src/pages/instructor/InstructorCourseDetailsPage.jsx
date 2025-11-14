import React, { useEffect, useState } from "react";
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  Box,
  CircularProgress,
  Button,
  Card,
  CardContent,
  Chip,
  Alert,
  Divider,
  IconButton
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowBack,
  Description,
  VideoLibrary,
  Download,
  PlayCircleFilled
} from "@mui/icons-material";

export default function InstructorCourseDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  // ===== FETCH MOCK DATA =====
  useEffect(() => {
    setTimeout(() => {
      setCourse({
        id,
        title: "Lập trình ReactJS cơ bản",
        description: "Khóa học lập trình ReactJS từ cơ bản đến nâng cao",
        category: "Frontend",
        level: "Cơ bản"
      });

      setLessons([
        {
          id: 1,
          title: "Giới thiệu về ReactJS",
          type: "video",
          duration: "15:30",
          file_url: "/videos/react-intro.mp4",
          order: 1
        },
        {
          id: 2,
          title: "Cài đặt môi trường",
          type: "document",
          duration: "PDF - 25 trang",
          file_url: "/docs/react-setup.pdf",
          order: 2
        },
        {
          id: 3,
          title: "JSX và Components",
          type: "video",
          duration: "22:15",
          file_url: "/videos/react-jsx.mp4",
          order: 3
        }
      ]);

      setLoading(false);
    }, 700);
  }, [id]);

  // ===== Điều hướng xem bài giảng =====
  const handleViewLesson = (lessonId) => {
    navigate(`/instructor/lessons/${lessonId}`);
  };

  const handleDownload = (e, fileUrl, fileName) => {
    e.stopPropagation();
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName;
    link.click();
  };

  const getIcon = (type) =>
    type === "video" ? (
      <VideoLibrary sx={{ fontSize: 28, color: "#1976d2" }} />
    ) : (
      <Description sx={{ fontSize: 28, color: "#6d4c41" }} />
    );

  if (loading)
    return (
      <Box sx={{ p: 5, textAlign: "center" }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box sx={{ p: 4, maxWidth: 1250, mx: "auto" }}>
      {/* ===== BACK BUTTON ===== */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate("/instructor/courses")}
        sx={{ mb: 3, textTransform: "none", borderRadius: 3 }}
      >
        Quay lại danh sách khóa học
      </Button>

      {/* ===== COURSE HEADER ===== */}
      <Card
        elevation={0}
        sx={{
          mb: 4,
          p: 3.5,
          borderRadius: 4,
          background: "white",
          boxShadow:
            "0 18px 40px rgba(0,0,0,0.04), 0 8px 20px rgba(0,0,0,0.03)"
        }}
      >
        <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
          {course.title}
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 2 }}>
          {course.description}
        </Typography>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Chip label={course.category} variant="outlined" sx={{ borderRadius: 2 }} />
          <Chip label={course.level} sx={{ borderRadius: 2 }} />
          <Chip label={`${lessons.length} bài giảng`} color="primary" sx={{ borderRadius: 2 }} />
        </Box>
      </Card>

      {/* ===== LESSONS LIST ===== */}
      <Card
        elevation={0}
        sx={{
          borderRadius: 4,
          background: "white",
          boxShadow:
            "0 14px 34px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.03)"
        }}
      >
        <CardContent sx={{ p: 0 }}>
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{
              p: 2.5,
              borderBottom: "1px solid #ececec"
            }}
          >
            Danh sách bài giảng
          </Typography>

          <List disablePadding>
            {lessons.map((lesson) => (
              <ListItem
                key={lesson.id}
                onClick={() => handleViewLesson(lesson.id)}
                sx={{
                  px: 3,
                  py: 2.3,
                  display: "flex",
                  alignItems: "center",
                  gap: 2.5,
                  borderBottom: "1px solid #f2f2f2",
                  transition: "0.22s",
                  "&:hover": {
                    background: "#f9fafb",
                    cursor: "pointer"
                  }
                }}
              >
                {getIcon(lesson.type)}

                <ListItemText
                  primary={
                    <Typography variant="subtitle1" fontWeight={600}>
                      {lesson.order}. {lesson.title}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="body2" color="text.secondary">
                      {lesson.duration}
                    </Typography>
                  }
                />

                <Box sx={{ display: "flex", gap: 1.2 }}>
                  <IconButton
                    onClick={(e) =>
                      handleDownload(e, lesson.file_url, lesson.title)
                    }
                    size="small"
                  >
                    <Download />
                  </IconButton>

                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      textTransform: "none",
                      borderRadius: 2,
                      fontWeight: 600
                    }}
                    startIcon={<PlayCircleFilled />}
                  >
                    Xem
                  </Button>
                </Box>
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
}
