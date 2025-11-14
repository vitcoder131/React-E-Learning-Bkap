import React, { useEffect, useState } from "react";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Button,
  Chip,
  Container,
  Stack,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
  Tabs,
  Tab,
  Paper,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Download,
  Visibility,
  Favorite,
  FavoriteBorder,
  Article,
  PictureAsPdf,
  Slideshow,
  Code,
  DesignServices,
  School,
  Business,
  Science,
  TrendingUp,
} from "@mui/icons-material";

export default function LibraryPage() {
  const [slides, setSlides] = useState([]);
  const [filteredSlides, setFilteredSlides] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const navigate = useNavigate();

  // Mock data cho slides
  const mockSlides = [
    {
      id: 1,
      title: "Introduction to React Hooks",
      description: "Tài liệu slide giới thiệu về React Hooks và cách sử dụng trong dự án thực tế",
      category: "programming",
      author: "Nguyễn Văn A",
      authorAvatar: "https://i.pravatar.cc/150?img=1",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500",
      fileType: "PDF",
      pages: 45,
      fileSize: "2.3 MB",
      downloads: 234,
      views: 1520,
      likes: 89,
      date: "2024-03-15",
      tags: ["React", "JavaScript", "Frontend"],
    },
    {
      id: 2,
      title: "UI/UX Design Principles 2024",
      description: "Bài giảng về các nguyên tắc thiết kế UI/UX hiện đại và xu hướng 2024",
      category: "design",
      author: "Trần Thị B",
      authorAvatar: "https://i.pravatar.cc/150?img=2",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500",
      fileType: "PPTX",
      pages: 60,
      fileSize: "5.7 MB",
      downloads: 456,
      views: 2340,
      likes: 156,
      date: "2024-03-14",
      tags: ["Design", "UI/UX", "Figma"],
    },
    {
      id: 3,
      title: "Python for Data Science",
      description: "Slide bài giảng về Python và các thư viện phân tích dữ liệu phổ biến",
      category: "data",
      author: "Lê Văn C",
      authorAvatar: "https://i.pravatar.cc/150?img=3",
      thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500",
      fileType: "PDF",
      pages: 78,
      fileSize: "4.2 MB",
      downloads: 567,
      views: 3210,
      likes: 234,
      date: "2024-03-13",
      tags: ["Python", "Data Science", "Pandas"],
    },
  ];

  const categories = [
    { label: "Tất cả", value: "all", icon: <Article /> },
    { label: "Lập trình", value: "programming", icon: <Code /> },
    { label: "Thiết kế", value: "design", icon: <DesignServices /> },
    { label: "Dữ liệu & AI", value: "data", icon: <Science /> },
    { label: "Kinh doanh", value: "business", icon: <Business /> },
    { label: "Giáo dục", value: "education", icon: <School /> },
  ];

  useEffect(() => {
    setSlides(mockSlides);
    setFilteredSlides(mockSlides);
  }, []);

  useEffect(() => {
    let filtered = slides;

    if (selectedCategory !== "all") {
      filtered = filtered.filter((s) => s.category === selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (s) =>
          s.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.tags?.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    setFilteredSlides(filtered);
  }, [searchQuery, selectedCategory, slides]);

  const handleLike = (e, slideId) => {
    e.stopPropagation();
    console.log("Like slide:", slideId);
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
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Stack alignItems="center" textAlign="center" spacing={3}>
              <Chip
                icon={<Slideshow />}
                label="📊 Thư viện Slide & Bài giảng"
                sx={{
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "14px",
                  px: 2,
                  "& .MuiChip-icon": { color: "#fff" },
                }}
              />
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: "2rem", md: "3.5rem" },
                  textShadow: "0 4px 20px rgba(0,0,0,0.2)",
                }}
              >
                Tìm kiếm <span style={{ color: "#4fc3f7" }}>slide đẹp</span> cho bạn
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "1rem", md: "1.2rem" },
                  maxWidth: 700,
                  opacity: 0.95,
                  lineHeight: 1.8,
                }}
              >
                Khám phá hàng trăm slide sáng tạo được chia sẻ bởi cộng đồng Aptech. Tải xuống và sử dụng cho bài giảng của bạn.
              </Typography>

              {/* Search Bar */}
              <Paper
                sx={{
                  width: "100%",
                  maxWidth: 700,
                  borderRadius: 3,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                }}
              >
                <TextField
                  fullWidth
                  placeholder="Nhập từ khóa: React, AI, Design, Marketing..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: "primary.main", fontSize: 28 }} />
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
                      py: 0.5,
                      fontSize: "1.1rem",
                      "& fieldset": { border: "none" },
                    },
                  }}
                />
              </Paper>
            </Stack>
          </motion.div>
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
              label={`${filteredSlides.length} bài giảng`}
              color="primary"
              sx={{ fontWeight: 600, alignSelf: { xs: "flex-start", md: "center" } }}
            />
          </Stack>
        </Paper>
      </Container>

      {/* ========== SLIDES GRID ========== */}
      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {filteredSlides.map((slide, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={slide.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
              >
                <Card
                  onClick={() => navigate(`/library/${slide.id}`)}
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
                      "& .slide-thumbnail": {
                        transform: "scale(1.1)",
                      },
                    },
                  }}
                >
                  {/* Thumbnail */}
                  <Box sx={{ position: "relative", overflow: "hidden", height: 200, bgcolor: "#f5f5f5" }}>
                    <Box
                      component="img"
                      src={slide.thumbnail}
                      alt={slide.title}
                      className="slide-thumbnail"
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.5s ease",
                      }}
                    />
                    
                    {/* File Type Badge */}
                    <Chip
                      icon={slide.fileType === "PDF" ? <PictureAsPdf /> : <Slideshow />}
                      label={slide.fileType}
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 12,
                        left: 12,
                        bgcolor: slide.fileType === "PDF" ? "rgba(244,67,54,0.9)" : "rgba(255,152,0,0.9)",
                        color: "#fff",
                        fontWeight: 700,
                        "& .MuiChip-icon": { color: "#fff" },
                      }}
                    />
                    
                    {/* Pages Badge */}
                    <Chip
                      label={`${slide.pages} trang`}
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        bgcolor: "rgba(0,0,0,0.75)",
                        color: "#fff",
                        fontWeight: 600,
                        backdropFilter: "blur(10px)",
                      }}
                    />

                    {/* Trending Badge */}
                    {slide.views > 2000 && (
                      <Chip
                        icon={<TrendingUp sx={{ fontSize: 16 }} />}
                        label="Hot"
                        size="small"
                        sx={{
                          position: "absolute",
                          bottom: 12,
                          left: 12,
                          bgcolor: "#4caf50",
                          color: "#fff",
                          fontWeight: 700,
                          "& .MuiChip-icon": { color: "#fff" },
                        }}
                      />
                    )}
                  </Box>

                  <CardContent sx={{ p: 3 }}>
                    {/* Category */}
                    <Chip
                      label={categories.find((c) => c.value === slide.category)?.label || "Khác"}
                      size="small"
                      sx={{
                        bgcolor: "primary.light",
                        color: "primary.dark",
                        fontWeight: 600,
                        mb: 1.5,
                      }}
                    />

                    {/* Title */}
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        mb: 1,
                        lineHeight: 1.4,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        minHeight: 56,
                      }}
                    >
                      {slide.title}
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
                      {slide.description}
                    </Typography>

                    {/* Tags */}
                    <Stack direction="row" spacing={0.5} mb={2} flexWrap="wrap">
                      {slide.tags.slice(0, 3).map((tag, i) => (
                        <Chip
                          key={i}
                          label={tag}
                          size="small"
                          variant="outlined"
                          sx={{
                            fontSize: "11px",
                            height: 22,
                            mb: 0.5,
                            borderColor: "primary.light",
                            color: "primary.main",
                          }}
                        />
                      ))}
                    </Stack>

                    <Divider sx={{ mb: 2 }} />

                    {/* Author Info */}
                    <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                      <Avatar src={slide.authorAvatar} sx={{ width: 32, height: 32 }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" fontWeight={600} display="block">
                          {slide.author}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(slide.date).toLocaleDateString("vi-VN")}
                        </Typography>
                      </Box>
                    </Stack>

                    {/* Stats */}
                    <Stack direction="row" spacing={2} mb={2}>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Visibility sx={{ fontSize: 16, color: "text.secondary" }} />
                        <Typography variant="caption" color="text.secondary" fontWeight={600}>
                          {slide.views.toLocaleString()}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Download sx={{ fontSize: 16, color: "text.secondary" }} />
                        <Typography variant="caption" color="text.secondary" fontWeight={600}>
                          {slide.downloads}
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Favorite sx={{ fontSize: 16, color: "#f44336" }} />
                        <Typography variant="caption" color="text.secondary" fontWeight={600}>
                          {slide.likes}
                        </Typography>
                      </Stack>
                    </Stack>

                    {/* File Size */}
                    <Typography variant="caption" color="text.secondary" display="block" mb={2}>
                      📦 Kích thước: {slide.fileSize}
                    </Typography>

                    {/* Action Buttons */}
                    <Stack direction="row" spacing={1}>
                      <Button
                        variant="contained"
                        fullWidth
                        startIcon={<Download />}
                        onClick={(e) => {
                          e.stopPropagation();
                          console.log("Download:", slide.id);
                        }}
                        sx={{
                          textTransform: "none",
                          borderRadius: 2,
                          fontWeight: 600,
                          background: "linear-gradient(90deg, #1976d2, #42a5f5)",
                          "&:hover": {
                            background: "linear-gradient(90deg, #1565c0, #1976d2)",
                          },
                        }}
                      >
                        Tải xuống
                      </Button>
                      <IconButton
                        onClick={(e) => handleLike(e, slide.id)}
                        sx={{
                          border: "2px solid",
                          borderColor: "divider",
                          "&:hover": {
                            borderColor: "#f44336",
                            bgcolor: "rgba(244,67,54,0.05)",
                          },
                        }}
                      >
                        <FavoriteBorder />
                      </IconButton>
                    </Stack>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Empty State */}
        {filteredSlides.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Box sx={{ textAlign: "center", py: 12 }}>
              <Typography variant="h5" fontWeight={700} color="text.secondary" mb={2}>
                😔 Không tìm thấy slide nào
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
                Xem tất cả slide
              </Button>
            </Box>
          </motion.div>
        )}
      </Container>
    </Box>
  );
}