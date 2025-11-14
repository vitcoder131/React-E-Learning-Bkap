import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Avatar,
  Button,
  Stack,
  Chip,
  Paper,
  IconButton,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  Groups,
  School,
  Slideshow,
  Insights,
  EmojiObjects,
  Visibility,
  TrendingUp,
  Rocket,
  Star,
  WorkspacePremium,
  Email,
  LinkedIn,
  GitHub,
} from "@mui/icons-material";

// ========== CONSTANTS & DATA ==========
const STATS_DATA = [
  {
    icon: <Groups sx={{ fontSize: 48 }} />,
    label: "Thành viên",
    value: "1,500+",
    color: "#1976d2",
    bgColor: "rgba(25, 118, 210, 0.1)",
  },
  {
    icon: <School sx={{ fontSize: 48 }} />,
    label: "Giảng viên",
    value: "120+",
    color: "#ff9800",
    bgColor: "rgba(255, 152, 0, 0.1)",
  },
  {
    icon: <Slideshow sx={{ fontSize: 48 }} />,
    label: "Slide chia sẻ",
    value: "800+",
    color: "#4caf50",
    bgColor: "rgba(76, 175, 80, 0.1)",
  },
  {
    icon: <Insights sx={{ fontSize: 48 }} />,
    label: "Chủ đề",
    value: "30+",
    color: "#9c27b0",
    bgColor: "rgba(156, 39, 176, 0.1)",
  },
];

const FEATURES_DATA = [
  {
    icon: <EmojiObjects sx={{ fontSize: 40, color: "#ff9800" }} />,
    title: "Sáng tạo không giới hạn",
    desc: "Chia sẻ và phát triển ý tưởng bài giảng độc đáo với cộng đồng",
  },
  {
    icon: <TrendingUp sx={{ fontSize: 40, color: "#4caf50" }} />,
    title: "Phát triển liên tục",
    desc: "Cập nhật kiến thức mới, công nghệ mới mỗi ngày",
  },
  {
    icon: <Visibility sx={{ fontSize: 40, color: "#1976d2" }} />,
    title: "Tầm nhìn xa",
    desc: "Xây dựng nền tảng tri thức bền vững cho thế hệ tương lai",
  },
];

const TEAM_DATA = [
  {
    name: "Nguyễn An Lương",
    role: "Founder & Lead Developer",
    img: "",
    skills: ["React", "Node.js", "MongoDB"],
    color: "#1976d2",
  },
  {
    name: "Minh Anh",
    role: "UI/UX Designer",
    img: "",
    skills: ["Figma", "Adobe XD", "Design System"],
    color: "#ff9800",
  },
  {
    name: "Hà Quang",
    role: "Backend Engineer",
    img: "",
    skills: ["Java", "Spring Boot", "MySQL"],
    color: "#4caf50",
  },
];

const VALUES_DATA = [
  { 
    icon: <Star />, 
    title: "Chất lượng", 
    desc: "Cam kết nội dung chất lượng cao" 
  },
  { 
    icon: <Groups />, 
    title: "Cộng đồng", 
    desc: "Xây dựng môi trường học tập tích cực" 
  },
  { 
    icon: <WorkspacePremium />, 
    title: "Chuyên nghiệp", 
    desc: "Tiêu chuẩn giảng dạy quốc tế" 
  },
];

// ========== ANIMATION VARIANTS ==========
const FADE_IN_UP = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

// ========== REUSABLE COMPONENTS ==========
const SectionHeader = ({ chipLabel, title, description, chipColor = "primary" }) => (
  <Stack alignItems="center" textAlign="center" mb={6}>
    <Chip 
      label={chipLabel} 
      color={chipColor} 
      sx={{ mb: 2, fontWeight: 600 }} 
    />
    <Typography variant="h4" fontWeight={800} color="primary.main" mb={1}>
      {title}
    </Typography>
    {description && (
      <Typography color="text.secondary" maxWidth={600}>
        {description}
      </Typography>
    )}
  </Stack>
);

const StatsCard = ({ stat, index }) => (
  <Grid item xs={12} sm={6} md={3}>
    <motion.div variants={FADE_IN_UP} whileHover={{ y: -8 }}>
      <Card
        sx={{
          p: 3,
          textAlign: "center",
          borderRadius: 4,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 240,
          minWidth: 200,
          bgcolor: stat.bgColor,
          border: `2px solid ${stat.color}20`,
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: `0 12px 40px ${stat.color}40`,
            transform: "translateY(-8px)",
          },
        }}
      >
        <Box
          sx={{
            color: stat.color,
            mb: 2,
            display: "flex",
            justifyContent: "center",
            height: 60,
            alignItems: "center",
          }}
        >
          {stat.icon}
        </Box>
        <Typography
          variant="h3"
          fontWeight={900}
          sx={{ 
            color: stat.color, 
            mb: 1,
            fontSize: { xs: "2.5rem", md: "3rem" },
            lineHeight: 1.2,
            minHeight: 70,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {stat.value}
        </Typography>
        <Typography 
          fontWeight={600} 
          color="text.secondary"
          sx={{
            fontSize: "1.1rem",
            minHeight: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {stat.label}
        </Typography>
      </Card>
    </motion.div>
  </Grid>
);

const FeatureCard = ({ feature, index }) => (
  <Grid item xs={12} md={4}>
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03 }}
      style={{ height: '100%' }}
    >
      <Paper
        sx={{
          p: 4,
          height: "100%",
          borderRadius: 4,
          textAlign: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          transition: "all 0.3s ease",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minHeight: 300,
          "&:hover": {
            boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
          },
        }}
      >
        <Box 
          mb={3}
          sx={{
            height: 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {feature.icon}
        </Box>
        <Typography 
          variant="h6" 
          fontWeight={700} 
          mb={2}
          textAlign="center"
          sx={{ flexShrink: 0 }}
        >
          {feature.title}
        </Typography>
        <Typography 
          color="text.secondary" 
          lineHeight={1.8}
          textAlign="center"
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
          }}
        >
          {feature.desc}
        </Typography>
      </Paper>
    </motion.div>
  </Grid>
);

const TeamMemberCard = ({ member, index }) => (
  <Grid item xs={12} sm={6} md={4}>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
    >
      <Card
        sx={{
          p: 4,
          textAlign: "center",
          borderRadius: 4,
          height: "100%",
          border: "2px solid",
          borderColor: "divider",
          transition: "all 0.3s ease",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minHeight: 420,
          "&:hover": {
            borderColor: member.color,
            boxShadow: `0 12px 40px ${member.color}30`,
          },
        }}
      >
        <Box
          sx={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${member.color}, ${member.color}dd)`,
            p: "3px",
            mx: "auto",
            mb: 3,
            flexShrink: 0,
          }}
        >
          <Avatar
            src={member.img}
            alt={member.name}
            sx={{
              width: "100%",
              height: "100%",
              bgcolor: "#f5f5f5",
              color: member.color,
              fontSize: "2.5rem",
              fontWeight: 700,
              border: "4px solid white",
            }}
          >
            {member.name.charAt(0)}
          </Avatar>
        </Box>

        <Typography variant="h6" fontWeight={700} mb={0.5}>
          {member.name}
        </Typography>
        <Typography color="text.secondary" fontWeight={600} mb={2}>
          {member.role}
        </Typography>

        <Stack 
          direction="row" 
          spacing={0.5} 
          justifyContent="center" 
          flexWrap="wrap" 
          mb={2}
          sx={{ flexShrink: 0 }}
        >
          {member.skills.map((skill, idx) => (
            <Chip
              key={idx}
              label={skill}
              size="small"
              sx={{
                bgcolor: `${member.color}15`,
                color: member.color,
                fontWeight: 600,
                fontSize: "11px",
                mb: 0.5,
              }}
            />
          ))}
        </Stack>

        <Stack 
          direction="row" 
          spacing={1} 
          justifyContent="center"
          sx={{ flexShrink: 0 }}
        >
          <IconButton size="small" sx={{ color: member.color }}>
            <Email fontSize="small" />
          </IconButton>
          <IconButton size="small" sx={{ color: member.color }}>
            <LinkedIn fontSize="small" />
          </IconButton>
          <IconButton size="small" sx={{ color: member.color }}>
            <GitHub fontSize="small" />
          </IconButton>
        </Stack>
      </Card>
    </motion.div>
  </Grid>
);

// ========== MAIN COMPONENT ==========
export default function AboutPage() {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", overflowX: "hidden" }}>
      
      {/* HERO SECTION */}
      <Box
        sx={{
          position: "relative",
          py: { xs: 10, md: 16 },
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
            background: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <motion.div initial="hidden" animate="visible" variants={FADE_IN_UP}>
            <Stack alignItems="center" textAlign="center" spacing={3}>
              <Chip
                label="✨ Về chúng tôi"
                sx={{
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "14px",
                  px: 2,
                  py: 0.5,
                }}
              />
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: "2.5rem", md: "4rem" },
                  mb: 2,
                  textShadow: "0 4px 20px rgba(0,0,0,0.2)",
                }}
              >
                Aptech Slide Library
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: "1.1rem", md: "1.3rem" },
                  maxWidth: 800,
                  lineHeight: 1.8,
                  opacity: 0.95,
                }}
              >
                Nền tảng chia sẻ, học hỏi và sáng tạo bài giảng dành cho cộng đồng Aptech Việt
                Nam. Kết nối giảng viên, sinh viên và lan tỏa tri thức qua từng slide chất lượng.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={2}>
                <Button
                  onClick={() => handleNavigation("/library")}
                  variant="contained"
                  size="large"
                  startIcon={<Rocket />}
                  sx={{
                    px: 4,
                    py: 1.5,
                    bgcolor: "#fff",
                    color: "#667eea",
                    fontWeight: 700,
                    borderRadius: 3,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                    "&:hover": {
                      bgcolor: "#f5f5f5",
                      transform: "translateY(-3px)",
                      boxShadow: "0 12px 32px rgba(0,0,0,0.2)",
                    },
                  }}
                >
                  Khám phá ngay
                </Button>
                <Button
                  onClick={() => handleNavigation("/contact")}
                  variant="outlined"
                  size="large"
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderColor: "#fff",
                    color: "#fff",
                    fontWeight: 700,
                    borderRadius: 3,
                    borderWidth: 2,
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.1)",
                      borderWidth: 2,
                      transform: "translateY(-3px)",
                    },
                  }}
                >
                  Liên hệ
                </Button>
              </Stack>
            </Stack>
          </motion.div>
        </Container>
      </Box>

      {/* STATS SECTION */}
      <Container sx={{ py: { xs: 8, md: 12 }, mt: -8 }}>
        <motion.div variants={STAGGER_CONTAINER} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Grid container spacing={3}>
            {STATS_DATA.map((stat, index) => (
              <StatsCard key={index} stat={stat} index={index} />
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* MISSION & VISION */}
      <Box sx={{ bgcolor: "#fafafa", py: { xs: 8, md: 12 } }}>
        <Container>
          <Grid container spacing={8} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: 4,
                    overflow: "hidden",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                  }}
                >
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Mission"
                    sx={{
                      width: "100%",
                      height: { xs: 300, md: 450 },
                      objectFit: "cover",
                      filter: "brightness(1.05)",
                      transition: "transform 0.5s ease",
                      "&:hover": { transform: "scale(1.05)" },
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "linear-gradient(45deg, rgba(25,118,210,0.3), rgba(66,165,245,0.2))",
                    }}
                  />
                </Box>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Stack spacing={4}>
                  <Box>
                    <Chip label="💡 Sứ mệnh & Tầm nhìn" color="primary" sx={{ mb: 2, fontWeight: 600 }} />
                    <Typography variant="h4" fontWeight={800} color="primary.main" mb={2}>
                      Kiến tạo tương lai giáo dục
                    </Typography>
                  </Box>

                  <Paper
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      bgcolor: "rgba(25, 118, 210, 0.05)",
                      border: "2px solid",
                      borderColor: "primary.light",
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Visibility sx={{ color: "primary.main", fontSize: 32, mt: 0.5 }} />
                      <Box>
                        <Typography variant="h6" fontWeight={700} color="primary.main" mb={1}>
                          Tầm nhìn
                        </Typography>
                        <Typography lineHeight={1.8}>
                          Trở thành nền tảng chia sẻ slide học thuật hàng đầu của cộng đồng
                          Aptech Việt Nam, nơi tri thức được lan tỏa và phát triển không ngừng.
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>

                  <Paper
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      bgcolor: "rgba(255, 152, 0, 0.05)",
                      border: "2px solid",
                      borderColor: "secondary.light",
                    }}
                  >
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Rocket sx={{ color: "secondary.main", fontSize: 32, mt: 0.5 }} />
                      <Box>
                        <Typography variant="h6" fontWeight={700} color="secondary.main" mb={1}>
                          Sứ mệnh
                        </Typography>
                        <Typography lineHeight={1.8}>
                          Kết nối giảng viên, sinh viên, lập trình viên để lan tỏa tri thức qua
                          từng bài giảng sáng tạo và chất lượng cao.
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                </Stack>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CORE VALUES */}
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeader
            chipLabel="⭐ Giá trị cốt lõi"
            title="Những gì chúng tôi tin tưởng"
          />
        </motion.div>

        <Grid container spacing={4} alignItems="stretch">
          {VALUES_DATA.map((value, index) => (
            <Grid key={index} item xs={12} md={4}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                style={{ height: '100%' }}
              >
                <Card
                  sx={{
                    p: 4,
                    height: "100%",
                    textAlign: "center",
                    borderRadius: 4,
                    border: "2px solid",
                    borderColor: "divider",
                    transition: "all 0.3s ease",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    minHeight: 280,
                    "&:hover": {
                      borderColor: "primary.main",
                      boxShadow: "0 12px 40px rgba(25,118,210,0.15)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: "50%",
                      bgcolor: "primary.light",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 3,
                      fontSize: 40,
                      flexShrink: 0,
                    }}
                  >
                    {value.icon}
                  </Box>
                  <Typography variant="h6" fontWeight={700} mb={2}>
                    {value.title}
                  </Typography>
                  <Typography 
                    color="text.secondary" 
                    lineHeight={1.8}
                    sx={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {value.desc}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* FEATURES */}
      <Box sx={{ bgcolor: "#fafafa", py: { xs: 8, md: 12 } }}>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeader
              chipLabel="🚀 Điểm nổi bật"
              title="Tại sao chọn chúng tôi?"
              chipColor="secondary"
            />
          </motion.div>

          <Grid container spacing={4} alignItems="stretch">
            {FEATURES_DATA.map((feature, index) => (
              <FeatureCard key={index} feature={feature} index={index} />
            ))}
          </Grid>
        </Container>
      </Box>

      {/* TEAM SECTION */}
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeader
            chipLabel="👥 Đội ngũ"
            title="Gặp gỡ đội ngũ phát triển"
            description="Những con người đầy nhiệt huyết đang xây dựng nền tảng học tập tốt nhất cho cộng đồng"
          />
        </motion.div>

        <Grid container spacing={4} justifyContent="center">
          {TEAM_DATA.map((member, index) => (
            <TeamMemberCard key={index} member={member} index={index} />
          ))}
        </Grid>
      </Container>

      {/* CTA SECTION */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "#fff",
        }}
      >
        <Container>
          <Stack alignItems="center" textAlign="center" spacing={3}>
            <Typography variant="h4" fontWeight={800} maxWidth={700}>
              Sẵn sàng bắt đầu hành trình học tập cùng chúng tôi?
            </Typography>
            <Typography fontSize="1.1rem" maxWidth={600} sx={{ opacity: 0.95 }}>
              Tham gia cộng đồng ngay hôm nay để khám phá hàng nghìn bài giảng chất lượng cao
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={2}>
              <Button
                onClick={() => handleNavigation("/library")}
                variant="contained"
                size="large"
                sx={{
                  px: 5,
                  py: 1.5,
                  bgcolor: "#fff",
                  color: "#667eea",
                  fontWeight: 700,
                  borderRadius: 3,
                  "&:hover": {
                    bgcolor: "#f5f5f5",
                    transform: "translateY(-3px)",
                  },
                }}
              >
                Khám phá thư viện
              </Button>
              <Button
                onClick={() => handleNavigation("/contact")}
                variant="outlined"
                size="large"
                sx={{
                  px: 5,
                  py: 1.5,
                  borderColor: "#fff",
                  color: "#fff",
                  fontWeight: 700,
                  borderRadius: 3,
                  borderWidth: 2,
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.1)",
                    borderWidth: 2,
                  },
                }}
              >
                Liên hệ với chúng tôi
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}