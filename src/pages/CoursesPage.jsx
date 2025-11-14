import React, { useEffect, useState } from "react";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Box,
  Button,
  Chip,
  Container,
  Stack,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
  AvatarGroup,
  LinearProgress,
  Tabs,
  Tab,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  PlayCircleOutline,
  Search,
  FilterList,
  Star,
  People,
  AccessTime,
  TrendingUp,
  MenuBook,
  Code,
  DesignServices,
  DataObject,
  Cloud,
  Security,
} from "@mui/icons-material";
import courseApi from "../api/courseApi";
import mockData from "../api/mockData";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const navigate = useNavigate();

  const categories = [
    { label: "Tất cả", value: "all", icon: <MenuBook /> },
    { label: "Lập trình", value: "programming", icon: <Code /> },
    { label: "Thiết kế", value: "design", icon: <DesignServices /> },
    { label: "Dữ liệu", value: "data", icon: <DataObject /> },
    { label: "Cloud", value: "cloud", icon: <Cloud /> },
    { label: "Bảo mật", value: "security", icon: <Security /> },
  ];

  const stats = [
    { label: "Khóa học", value: "50+", color: "#1976d2" },
    { label: "Học viên", value: "1,500+", color: "#ff9800" },
    { label: "Giảng viên", value: "120+", color: "#4caf50" },
    { label: "Đánh giá", value: "4.8/5", color: "#9c27b0" },
  ];

  useEffect(() => {
    courseApi
      .getAll()
      .then((res) => {
        setCourses(res.data);
        setFilteredCourses(res.data);
      })
      .catch(() => {
        setCourses(mockData);
        setFilteredCourses(mockData);
      });
  }, []);

  useEffect(() => {
    let filtered = courses;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((c) => 
        c.category?.toLowerCase() === selectedCategory
      );
    }

    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter((c) =>
        c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredCourses(filtered);
  }, [searchQuery, selectedCategory, courses]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      {/* ========== HERO SECTION ========== */}
      <Box
        sx={{
          position: "relative",
          py: { xs: 8, md: 12 },
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "#fff",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <Stack alignItems="center" textAlign="center" spacing={3}>
              <Chip
                label="🎓 Thư viện khóa học"
                sx={{
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "14px",
                  px: 2,
                }}
              />
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: "2.5rem", md: "3.5rem" },
                  textShadow: "0 4px 20px rgba(0,0,0,0.2)",
                }}
              >
                Khám phá tri thức
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "1.1rem", md: "1.2rem" },
                  maxWidth: 700,
                  opacity: 0.95,
                  lineHeight: 1.8,
                }}
              >
                Hơn 50+ khóa học chất lượng cao từ các chuyên gia hàng đầu. Học mọi lúc, mọi
                nơi với Aptech.
              </Typography>

              {/* Search Bar */}
              <Paper
                sx={{
                  width: "100%",
                  maxWidth: 600,
                  borderRadius: 3,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                  mt: 2,
                }}
              >
                <TextField
                  fullWidth
                  placeholder="Tìm kiếm khóa học..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: "primary.main" }} />
                      </InputAdornment>
                    ),
                    endAdornment: searchQuery && (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setSearchQuery("")} size="small">
                          ×
                        </IconButton>
                      </InputAdornment>
                    ),
                    sx: {
                      borderRadius: 3,
                      "& fieldset": { border: "none" },
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      py: 0.5,
                    },
                  }}
                />
              </Paper>
            </Stack>
          </motion.div>

          {/* Stats */}
          <Grid container spacing={3} sx={{ mt: 4 }}>
            {stats.map((s, i) => (
              <Grid key={i} item xs={6} sm={3}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Paper
                    sx={{
                      p: 2.5,
                      textAlign: "center",
                      borderRadius: 3,
                      bgcolor: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    <Typography
                      variant="h4"
                      fontWeight={900}
                      sx={{ color: "#fff", mb: 0.5 }}
                    >
                      {s.value}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.9)" }}>
                      {s.label}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ========== FILTERS ========== */}
      <Container sx={{ mt: -4, position: "relative", zIndex: 2 }}>
        <Paper
          sx={{
            borderRadius: 4,
            p: 2,
            boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", md: "center" }}
            spacing={2}
          >
            <Tabs
              value={selectedCategory}
              onChange={(e, v) => setSelectedCategory(v)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 600,
                  minHeight: 48,
                },
              }}
            >
              {categories.map((cat) => (
                <Tab
                  key={cat.value}
                  value={cat.value}
                  label={cat.label}
                  icon={cat.icon}
                  iconPosition="start"
                />
              ))}
            </Tabs>
            <Chip
              label={`${filteredCourses.length} khóa học`}
              color="primary"
              sx={{ fontWeight: 600 }}
            />
          </Stack>
        </Paper>
      </Container>

      {/* ========== COURSES GRID ========== */}
      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {filteredCourses.map((course, index) => (
            <Grid item xs={12} sm={6} md={4} key={course.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
              >
                <Card
                  onClick={() => navigate(`/courses/${course.id}`)}
                  sx={{
                    borderRadius: 4,
                    height: "100%",
                    cursor: "pointer",
                    border: "2px solid",
                    borderColor: "transparent",
                    transition: "all 0.3s ease",
                    overflow: "hidden",
                    "&:hover": {
                      borderColor: "primary.main",
                      boxShadow: "0 12px 40px rgba(25,118,210,0.2)",
                      "& .course-image": {
                        transform: "scale(1.1)",
                      },
                    },
                  }}
                >
                  {/* Image */}
                  <Box sx={{ position: "relative", overflow: "hidden", height: 200 }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={
                        course.image ||
                        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500"
                      }
                      alt={course.title}
                      className="course-image"
                      sx={{
                        transition: "transform 0.5s ease",
                      }}
                    />
                    {/* Overlay with trending badge */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                      }}
                    >
                      <Chip
                        icon={<TrendingUp sx={{ fontSize: 18 }} />}
                        label="Hot"
                        size="small"
                        sx={{
                          bgcolor: "#ff9800",
                          color: "#fff",
                          fontWeight: 700,
                          "& .MuiChip-icon": { color: "#fff" },
                        }}
                      />
                    </Box>
                    {/* Category badge */}
                    <Box
                      sx={{
                        position: "absolute",
                        top: 12,
                        left: 12,
                      }}
                    >
                      <Chip
                        label={course.category || "IT"}
                        size="small"
                        sx={{
                          bgcolor: "rgba(255,255,255,0.95)",
                          fontWeight: 600,
                          backdropFilter: "blur(10px)",
                        }}
                      />
                    </Box>
                  </Box>

                  <CardContent sx={{ p: 3 }}>
                    {/* Title */}
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        mb: 1.5,
                        lineHeight: 1.4,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {course.title}
                    </Typography>

                    {/* Description */}
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mb: 2,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        minHeight: 40,
                      }}
                    >
                      {course.description || "Khóa học giúp bạn nâng cao kỹ năng chuyên môn"}
                    </Typography>

                    {/* Progress bar */}
                    <Box sx={{ mb: 2 }}>
                      <Stack direction="row" justifyContent="space-between" mb={0.5}>
                        <Typography variant="caption" fontWeight={600}>
                          Tiến độ
                        </Typography>
                        <Typography variant="caption" color="primary" fontWeight={700}>
                          {course.progress || 0}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={course.progress || 0}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          bgcolor: "#f0f0f0",
                          "& .MuiLinearProgress-bar": {
                            borderRadius: 3,
                            background: "linear-gradient(90deg, #1976d2, #42a5f5)",
                          },
                        }}
                      />
                    </Box>

                    {/* Meta info */}
                    <Stack direction="row" spacing={2} mb={2}>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Star sx={{ fontSize: 18, color: "#ffc107" }} />
                        <Typography variant="body2" fontWeight={600}>
                          {course.rating || "4.8"}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <People sx={{ fontSize: 18, color: "text.secondary" }} />
                        <Typography variant="body2" color="text.secondary">
                          {course.students || "120"}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <AccessTime sx={{ fontSize: 18, color: "text.secondary" }} />
                        <Typography variant="body2" color="text.secondary">
                          {course.duration || "8h"}
                        </Typography>
                      </Stack>
                    </Stack>

                    {/* Instructors */}
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <AvatarGroup max={3} sx={{ "& .MuiAvatar-root": { width: 32, height: 32 } }}>
                        <Avatar src="https://i.pravatar.cc/150?img=1" />
                        <Avatar src="https://i.pravatar.cc/150?img=2" />
                        <Avatar src="https://i.pravatar.cc/150?img=3" />
                      </AvatarGroup>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<PlayCircleOutline />}
                        sx={{
                          textTransform: "none",
                          borderRadius: 2,
                          fontWeight: 600,
                          px: 2,
                          background: "linear-gradient(90deg, #1976d2, #42a5f5)",
                          "&:hover": {
                            background: "linear-gradient(90deg, #1565c0, #1976d2)",
                          },
                        }}
                      >
                        Học ngay
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Box
              sx={{
                textAlign: "center",
                py: 12,
              }}
            >
              <Typography variant="h5" fontWeight={700} color="text.secondary" mb={2}>
                Không tìm thấy khóa học nào
              </Typography>
              <Typography color="text.secondary" mb={4}>
                Thử tìm kiếm với từ khóa khác hoặc chọn danh mục khác
              </Typography>
              <Button
                variant="outlined"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                sx={{ borderRadius: 3, px: 4 }}
              >
                Xem tất cả khóa học
              </Button>
            </Box>
          </motion.div>
        )}
      </Container>

      {/* ========== CTA SECTION ========== */}
      <Box
        sx={{
          py: 8,
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        }}
      >
        <Container>
          <Stack alignItems="center" textAlign="center" spacing={3}>
            <Typography variant="h4" fontWeight={800}>
              Chưa tìm thấy khóa học phù hợp?
            </Typography>
            <Typography color="text.secondary" maxWidth={600}>
              Liên hệ với chúng tôi để được tư vấn và gợi ý các khóa học phù hợp nhất với nhu cầu
              của bạn
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate("/contact")}
              sx={{
                px: 5,
                py: 1.5,
                borderRadius: 3,
                fontWeight: 700,
                background: "linear-gradient(90deg, #1976d2, #42a5f5)",
                "&:hover": {
                  background: "linear-gradient(90deg, #1565c0, #1976d2)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              Liên hệ tư vấn
            </Button>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}