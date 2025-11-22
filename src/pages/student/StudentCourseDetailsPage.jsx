import React, { useEffect, useState } from "react";
import { Typography, List, ListItem, ListItemText, Box, CircularProgress, Button, Card, CardContent, Divider } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { useScrollToTop } from "../../hooks/useScrollToTop";
import lessonApi from "../../api/lessonApi";
import activityApi from "../../api/activityApi";
import FileDownloadIcon from "@mui/icons-material/FileDownload";

export default function StudentCourseDetailsPage() {
  const { id } = useParams();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useScrollToTop();

  useEffect(() => {
    fetchLessons();
  }, [id]);

  const fetchLessons = async () => {
    try {
      const res = await lessonApi.getByCourse(id);
      setLessons(res.data || []);
    } catch (err) {
      console.error("Lỗi khi tải bài giảng:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewLesson = async (lessonId) => {
    // Ghi nhận lượt xem
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      if (user.id) {
        await activityApi.trackView({
          user_id: user.id,
          lesson_id: lessonId,
        });
      }
    } catch (err) {
      console.error("Lỗi khi ghi nhận lượt xem:", err);
    }
    navigate(`/student/lessons/${lessonId}`);
  };

  if (loading) return <CircularProgress />;

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">Nội Dung Khóa Học</Typography>
        <Button variant="contained" onClick={() => navigate("/student/courses")}>
          Quay Lại
        </Button>
      </Box>

      <Typography variant="body2" sx={{ mb: 3, color: "text.secondary" }}>
        Danh sách bài giảng trong khóa học
      </Typography>

      <Card>
        <CardContent>
          <List>
            {lessons.length === 0 ? (
              <ListItem>
                <ListItemText primary="Chưa có bài giảng nào" />
              </ListItem>
            ) : (
              lessons.map((lesson, index) => (
                <Box key={lesson.id}>
                  <ListItem
                    sx={{
                      py: 2,
                      "&:hover": { backgroundColor: "#f5f5f5" },
                      cursor: "pointer",
                    }}
                    onClick={() => handleViewLesson(lesson.id)}
                  >
                    <ListItemText
                      primary={`${index + 1}. ${lesson.title}`}
                      secondary={`File: ${lesson.file_url}`}
                    />
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<FileDownloadIcon />}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewLesson(lesson.id);
                      }}
                    >
                      Xem
                    </Button>
                  </ListItem>
                  {index < lessons.length - 1 && <Divider />}
                </Box>
              ))
            )}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
}