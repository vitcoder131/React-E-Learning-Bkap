import React, { useEffect, useState } from "react";
import {
  Typography,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  TextField,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { useScrollToTop } from "../../hooks/useScrollToTop";
import courseApi from "../../api/courseApi";
import lessonApi from "../../api/lessonApi";

export default function LessonManagementPage() {
  useScrollToTop();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    course_id: "",
    title: "",
    file_url: "",
  });

  useEffect(() => {
    fetchLessons();
  }, []);

  const fetchLessons = async () => {
    try {
      const res = await lessonApi.getAll();
      setLessons(res.data || []);
    } catch (err) {
      console.error("Lỗi khi tải bài giảng:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (lesson = null) => {
    if (lesson) {
      setEditingId(lesson.id);
      setFormData(lesson);
    } else {
      setEditingId(null);
      setFormData({
        course_id: "",
        title: "",
        file_url: "",
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingId(null);
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        await lessonApi.updateLesson(editingId, formData);
      } else {
        await lessonApi.createLesson(formData);
      }
      fetchLessons();
      handleCloseDialog();
    } catch (err) {
      console.error("Lỗi khi lưu bài giảng:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bài giảng này?")) {
      try {
        await lessonApi.deleteLesson(id);
        fetchLessons();
      } catch (err) {
        console.error("Lỗi khi xóa bài giảng:", err);
      }
    }
  };

  if (loading) return <CircularProgress />;

  return (
    <Box>
      <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h6">Quản Lý Bài Giảng (Slide, PDF)</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Thêm Bài Giảng
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Khóa Học</TableCell>
              <TableCell>Tiêu Đề</TableCell>
              <TableCell>File</TableCell>
              <TableCell align="center">Hành Động</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {lessons.map((lesson) => (
              <TableRow key={lesson.id}>
                <TableCell>{lesson.id}</TableCell>
                <TableCell>{lesson.course_id}</TableCell>
                <TableCell>{lesson.title}</TableCell>
                <TableCell>{lesson.file_url}</TableCell>
                <TableCell align="center">
                  <Button
                    size="small"
                    startIcon={<EditIcon />}
                    onClick={() => handleOpenDialog(lesson)}
                  >
                    Sửa
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => handleDelete(lesson.id)}
                  >
                    Xóa
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingId ? "Sửa Bài Giảng" : "Thêm Bài Giảng"}
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField
            fullWidth
            label="Khóa Học ID"
            type="number"
            value={formData.course_id}
            onChange={(e) =>
              setFormData({ ...formData, course_id: e.target.value })
            }
            margin="normal"
          />
          <TextField
            fullWidth
            label="Tiêu Đề"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            margin="normal"
          />
          <TextField
            fullWidth
            label="File URL"
            value={formData.file_url}
            onChange={(e) =>
              setFormData({ ...formData, file_url: e.target.value })
            }
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Hủy</Button>
          <Button onClick={handleSave} variant="contained">
            Lưu
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}