import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Stack,
  Avatar,
  Divider,
  IconButton,
  Paper,
  Tabs,
  Tab,
  Rating,
  LinearProgress,
  Dialog,
  DialogContent,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Download,
  Favorite,
  FavoriteBorder,
  Share,
  Visibility,
  ArrowBack,
  PictureAsPdf,
  Slideshow,
  AccessTime,
  Person,
  CalendarToday,
  GetApp,
} from "@mui/icons-material";

// Mock data - thay bằng API của bạn
const mockSlideDetail = {
  id: 1,
  title: "Introduction to React Hooks",
  description: "Tài liệu slide giới thiệu về React Hooks và cách sử dụng trong dự án thực tế. Bao gồm useState, useEffect, useContext và các hooks tùy chỉnh.",
  fullDescription: `Slide bài giảng này cung cấp kiến thức toàn diện về React Hooks, từ cơ bản đến nâng cao. 
  
  📚 Nội dung bao gồm:
  • Giới thiệu về React Hooks
  • useState - Quản lý state
  • useEffect - Side effects
  • useContext - Context API
  • useReducer - Complex state logic
  • Custom Hooks
  • Best Practices và Performance Optimization
  
  🎯 Phù hợp cho: Developer mới học React và muốn nắm vững Hooks.`,
  category: "programming",
  author: {
    name: "Nguyễn Văn A",
    avatar: "https://i.pravatar.cc/150?img=1",
    role: "Senior Frontend Developer",
    courses: 15,
    rating: 4.8
  },
  thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
  fileType: "PDF",
  pages: 45,
  fileSize: "2.3 MB",
  downloads: 234,
  views: 1520,
  likes: 89,
  date: "2024-03-15",
  tags: ["React", "JavaScript", "Frontend", "Hooks", "Web Development"],
  rating: 4.7,
  ratingCount: 45,
  content: [
    { title: "Giới thiệu React Hooks", duration: "15 phút", pages: 8 },
    { title: "useState trong thực tế", duration: "25 phút", pages: 12 },
    { title: "useEffect và Lifecycle", duration: "30 phút", pages: 15 },
    { title: "Custom Hooks nâng cao", duration: "20 phút", pages: 10 },
  ],
  relatedSlides: [
    {
      id: 2,
      title: "React Performance Optimization",
      category: "programming",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300",
      author: "Trần Thị B",
      downloads: 187,
      rating: 4.6
    },
    {
      id: 3,
      title: "Advanced JavaScript Patterns",
      category: "programming", 
      thumbnail: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=300",
      author: "Lê Văn C",
      downloads: 156,
      rating: 4.8
    }
  ]
};

export default function LibraryDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [slide, setSlide] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Thay bằng API call: courseApi.getSlideById(id)
    setSlide(mockSlideDetail);
    // Tăng view count
    console.log("View slide:", id);
  }, [id]);

  const handleDownload = () => {
    console.log("Download slide:", id);
    // Logic download file
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    console.log("Like slide:", id);
  };

  const handleShare = () => {
    console.log("Share slide:", id);
    // Logic share
  };

  if (!slide) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        {/* Header với Back button */}
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/library")}
          sx={{ mb: 3, textTransform: "none", fontWeight: 600 }}
        >
          Quay lại thư viện
        </Button>

        <Grid container spacing={4}>
          {/* LEFT COLUMN - Slide Content */}
          <Grid item xs={12} lg={8}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card sx={{ borderRadius: 4, overflow: "hidden", mb: 4 }}>
                {/* Thumbnail lớn */}
                <Box 
                  sx={{ 
                    position: "relative", 
                    height: 400, 
                    bgcolor: "#f5f5f5",
                    cursor: "pointer",
                    overflow: "hidden"
                  }}
                  onClick={() => setPreviewOpen(true)}
                >
                  <Box
                    component="img"
                    src={slide.thumbnail}
                    alt={slide.title}
                    onLoad={() => setImageLoaded(true)}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.3s ease",
                      "&:hover": {
                        transform: "scale(1.05)",
                      },
                    }}
                  />
                  
                  {/* Overlay badges */}
                  <Stack sx={{ position: "absolute", top: 16, left: 16, gap: 1 }}>
                    <Chip
                      icon={slide.fileType === "PDF" ? <PictureAsPdf /> : <Slideshow />}
                      label={slide.fileType}
                      sx={{
                        bgcolor: slide.fileType === "PDF" ? "#f44336" : "#ff9800",
                        color: "#fff",
                        fontWeight: 700,
                      }}
                    />
                    <Chip
                      label={`${slide.pages} trang`}
                      sx={{
                        bgcolor: "rgba(0,0,0,0.8)",
                        color: "#fff",
                        fontWeight: 600,
                      }}
                    />
                  </Stack>
                </Box>

                <CardContent sx={{ p: 4 }}>
                  {/* Category & Rating */}
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                    <Chip
                      label={slide.category}
                      color="primary"
                      sx={{ fontWeight: 600 }}
                    />
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Rating value={slide.rating} precision={0.1} readOnly />
                      <Typography variant="body2" color="text.secondary">
                        ({slide.ratingCount})
                      </Typography>
                    </Stack>
                  </Stack>

                  {/* Title */}
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      mb: 2,
                      lineHeight: 1.2,
                    }}
                  >
                    {slide.title}
                  </Typography>

                  {/* Description */}
                  <Typography
                    variant="h6"
                    color="text.secondary"
                    sx={{
                      mb: 3,
                      lineHeight: 1.6,
                    }}
                  >
                    {slide.description}
                  </Typography>

                  {/* Stats */}
                  <Stack direction="row" spacing={4} mb={3}>
                    <Stack alignItems="center">
                      <Typography variant="h5" fontWeight={800} color="primary.main">
                        {slide.downloads}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Lượt tải
                      </Typography>
                    </Stack>
                    <Stack alignItems="center">
                      <Typography variant="h5" fontWeight={800} color="primary.main">
                        {slide.views}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Lượt xem
                      </Typography>
                    </Stack>
                    <Stack alignItems="center">
                      <Typography variant="h5" fontWeight={800} color="primary.main">
                        {slide.likes}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Lượt thích
                      </Typography>
                    </Stack>
                  </Stack>

                  <Divider sx={{ my: 3 }} />

                  {/* Action Buttons */}
                  <Stack direction="row" spacing={2}>
                    <Button
                      variant="contained"
                      size="large"
                      startIcon={<GetApp />}
                      onClick={handleDownload}
                      sx={{
                        flex: 1,
                        py: 1.5,
                        borderRadius: 3,
                        fontWeight: 700,
                        background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
                        "&:hover": {
                          background: "linear-gradient(135deg, #1565c0 0%, #1976d2 100%)",
                        },
                      }}
                    >
                      Tải xuống ({slide.fileSize})
                    </Button>
                    <IconButton
                      onClick={handleLike}
                      sx={{
                        width: 56,
                        height: 56,
                        border: "2px solid",
                        borderColor: isLiked ? "#f44336" : "divider",
                        color: isLiked ? "#f44336" : "text.secondary",
                        "&:hover": {
                          borderColor: "#f44336",
                          bgcolor: "rgba(244,67,54,0.05)",
                        },
                      }}
                    >
                      {isLiked ? <Favorite /> : <FavoriteBorder />}
                    </IconButton>
                    <IconButton
                      onClick={handleShare}
                      sx={{
                        width: 56,
                        height: 56,
                        border: "2px solid",
                        borderColor: "divider",
                        "&:hover": {
                          borderColor: "primary.main",
                          bgcolor: "rgba(25,118,210,0.05)",
                        },
                      }}
                    >
                      <Share />
                    </IconButton>
                  </Stack>
                </CardContent>
              </Card>

              {/* Tabs Section */}
              <Card sx={{ borderRadius: 4 }}>
                <CardContent sx={{ p: 0 }}>
                  <Tabs
                    value={activeTab}
                    onChange={(e, newValue) => setActiveTab(newValue)}
                    sx={{
                      borderBottom: 1,
                      borderColor: "divider",
                      "& .MuiTab-root": {
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "1rem",
                      },
                    }}
                  >
                    <Tab label="Mô tả chi tiết" />
                    <Tab label="Nội dung bài giảng" />
                    <Tab label="Đánh giá & Nhận xét" />
                  </Tabs>

                  {/* Tab Content */}
                  <Box sx={{ p: 4 }}>
                    {activeTab === 0 && (
                      <Typography variant="body1" sx={{ lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                        {slide.fullDescription}
                      </Typography>
                    )}

                    {activeTab === 1 && (
                      <Stack spacing={2}>
                        {slide.content.map((item, index) => (
                          <Paper key={index} sx={{ p: 3, borderRadius: 3 }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Box>
                                <Typography variant="h6" fontWeight={600} mb={1}>
                                  {item.title}
                                </Typography>
                                <Stack direction="row" spacing={3}>
                                  <Chip
                                    icon={<AccessTime />}
                                    label={item.duration}
                                    size="small"
                                    variant="outlined"
                                  />
                                  <Chip
                                    label={`${item.pages} trang`}
                                    size="small"
                                    variant="outlined"
                                  />
                                </Stack>
                              </Box>
                              <Button variant="outlined" size="small">
                                Xem trước
                              </Button>
                            </Stack>
                          </Paper>
                        ))}
                      </Stack>
                    )}

                    {activeTab === 2 && (
                      <Box>
                        <Typography color="text.secondary">
                          Tính năng đánh giá đang được phát triển...
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* RIGHT COLUMN - Sidebar */}
          <Grid item xs={12} lg={4}>
            <Stack spacing={4}>
              {/* Author Info */}
              <Card sx={{ borderRadius: 4 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={700} mb={2}>
                    👨‍🏫 Tác giả
                  </Typography>
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar src={slide.author.avatar} sx={{ width: 60, height: 60 }} />
                      <Box>
                        <Typography variant="h6" fontWeight={700}>
                          {slide.author.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {slide.author.role}
                        </Typography>
                        <Stack direction="row" spacing={1} mt={0.5}>
                          <Chip
                            label={`${slide.author.courses} khóa học`}
                            size="small"
                            variant="outlined"
                          />
                          <Rating value={slide.author.rating} size="small" readOnly />
                        </Stack>
                      </Box>
                    </Stack>
                    <Button variant="outlined" fullWidth>
                      Xem profile
                    </Button>
                  </Stack>
                </CardContent>
              </Card>

              {/* Slide Info */}
              <Card sx={{ borderRadius: 4 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={700} mb={2}>
                    📋 Thông tin slide
                  </Typography>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography color="text.secondary">Định dạng:</Typography>
                      <Typography fontWeight={600}>{slide.fileType}</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography color="text.secondary">Số trang:</Typography>
                      <Typography fontWeight={600}>{slide.pages}</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography color="text.secondary">Kích thước:</Typography>
                      <Typography fontWeight={600}>{slide.fileSize}</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography color="text.secondary">Ngày đăng:</Typography>
                      <Typography fontWeight={600}>
                        {new Date(slide.date).toLocaleDateString("vi-VN")}
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>

              {/* Tags */}
              <Card sx={{ borderRadius: 4 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={700} mb={2}>
                    🏷️ Tags
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    {slide.tags.map((tag, index) => (
                      <Chip
                        key={index}
                        label={tag}
                        variant="outlined"
                        onClick={() => console.log("Search tag:", tag)}
                        sx={{ cursor: "pointer" }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>

              {/* Related Slides */}
              <Card sx={{ borderRadius: 4 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={700} mb={2}>
                    🔗 Slide liên quan
                  </Typography>
                  <Stack spacing={2}>
                    {slide.relatedSlides.map((relatedSlide) => (
                      <Paper
                        key={relatedSlide.id}
                        sx={{
                          p: 2,
                          borderRadius: 3,
                          cursor: "pointer",
                          transition: "all 0.3s ease",
                          "&:hover": {
                            bgcolor: "action.hover",
                            transform: "translateX(4px)",
                          },
                        }}
                        onClick={() => navigate(`/slides/${relatedSlide.id}`)}
                      >
                        <Stack spacing={1}>
                          <Typography variant="subtitle2" fontWeight={600} lineHeight={1.3}>
                            {relatedSlide.title}
                          </Typography>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="caption" color="text.secondary">
                              {relatedSlide.author}
                            </Typography>
                            <Chip
                              label={`${relatedSlide.downloads} lượt tải`}
                              size="small"
                            />
                          </Stack>
                        </Stack>
                      </Paper>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* Preview Dialog */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogContent sx={{ p: 0 }}>
          <Box
            component="img"
            src={slide.thumbnail}
            alt={slide.title}
            sx={{ width: "100%", height: "auto" }}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
}