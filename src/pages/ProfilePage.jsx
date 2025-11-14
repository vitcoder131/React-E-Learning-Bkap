import React, { useState, useRef } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  Grid,
  Container,
  Stack,
  TextField,
  Typography,
  Snackbar,
  Divider,
  IconButton,
  Chip,
  LinearProgress,
  Alert,
  InputAdornment,
} from "@mui/material";
import {
  PhotoCamera,
  SaveAlt,
  Person,
  Email,
  Phone,
  Cake,
  Edit,
  Verified,
  LocationOn,
  Work,
  School,
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
} from "@mui/icons-material";

export default function ProfilePage() {
  const [form, setForm] = useState({
    name: "Nguyễn Văn A",
    email: "a@example.com",
    phone: "0912345678",
    birthday: "1990-01-01",
    avatarUrl: "https://i.pravatar.cc/150?img=3",
    location: "Hà Nội, Việt Nam",
    occupation: "Full Stack Developer",
    company: "Aptech Vietnam",
    bio: "Passionate developer with 5+ years of experience in web development. Love creating beautiful and functional applications.",
    facebook: "facebook.com/user",
    linkedin: "linkedin.com/in/user",
    twitter: "twitter.com/user",
    instagram: "instagram.com/user",
  });

  const [snack, setSnack] = useState({ open: false, message: "", type: "success" });
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef();

  const onChange = (key) => (e) => setForm((s) => ({ ...s, [key]: e.target.value }));

  const handleAvatarClick = () => fileInputRef.current.click();

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setForm((s) => ({ ...s, avatarUrl: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setSnack({ open: true, message: "Đã lưu thông tin cá nhân thành công!", type: "success" });
    setIsEditing(false);
  };

  const profileCompleteness = 85;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        py: 6,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={3}>

          {/* ------------------------------------------------------ */}
          {/* LEFT COLUMN — PROFILE + ACTIVITIES */}
          {/* ------------------------------------------------------ */}
          <Grid item xs={12} md={4} lg={3}>
            <Stack spacing={3}>

              {/* PROFILE CARD */}
              <Card
                sx={{
                  borderRadius: 4,
                  boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
                  overflow: "visible",
                  position: "relative",
                }}
              >
                <Box
                  sx={{
                    height: 120,
                    background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
                    borderRadius: "16px 16px 0 0",
                  }}
                />

                <Stack alignItems="center" sx={{ mt: -8, px: 3, pb: 3 }}>
                  <Box
                    sx={{
                      position: "relative",
                      cursor: "pointer",
                      "&:hover .overlay": { opacity: 1 },
                    }}
                    onClick={handleAvatarClick}
                  >
                    <Avatar
                      src={form.avatarUrl}
                      sx={{
                        width: 140,
                        height: 140,
                        border: "5px solid #fff",
                        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                        transition: "0.3s",
                      }}
                    />
                    <Box
                      className="overlay"
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        bgcolor: "rgba(0,0,0,0.5)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        opacity: 0,
                        transition: "0.3s",
                        borderRadius: "50%",
                      }}
                    >
                      <PhotoCamera sx={{ fontSize: 32 }} />
                    </Box>

                    <input type="file" hidden ref={fileInputRef} onChange={handleAvatarChange} />

                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 5,
                        right: 5,
                        bgcolor: "#1976d2",
                        borderRadius: "50%",
                        p: 0.5,
                        border: "3px solid #fff",
                      }}
                    >
                      <Verified sx={{ fontSize: 24, color: "#fff" }} />
                    </Box>
                  </Box>

                  <Typography variant="h5" mt={2} fontWeight={700}>
                    {form.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {form.occupation}
                  </Typography>

                  <Stack direction="row" spacing={1} mt={2}>
                    <Chip label="Pro Member" size="small" sx={{ bgcolor: "#ff9800", color: "#fff" }} />
                    <Chip label="Verified" size="small" color="primary" />
                  </Stack>

                  <Divider sx={{ width: "100%", my: 3 }} />

                  <Box sx={{ width: "100%" }}>
                    <Stack direction="row" justifyContent="space-between" mb={1}>
                      <Typography fontWeight={600}>Hoàn thiện hồ sơ</Typography>
                      <Typography fontWeight={700} color="primary">{profileCompleteness}%</Typography>
                    </Stack>
                    <LinearProgress value={profileCompleteness} variant="determinate" sx={{ height: 8, borderRadius: 4 }} />
                  </Box>

                  <Divider sx={{ width: "100%", my: 3 }} />

                  <Stack spacing={2} width="100%">
                    <Stack direction="row" spacing={1.5}>
                      <Email sx={{ fontSize: 20 }} />
                      <Typography>{form.email}</Typography>
                    </Stack>

                    <Stack direction="row" spacing={1.5}>
                      <Phone sx={{ fontSize: 20 }} />
                      <Typography>{form.phone}</Typography>
                    </Stack>

                    <Stack direction="row" spacing={1.5}>
                      <LocationOn sx={{ fontSize: 20 }} />
                      <Typography>{form.location}</Typography>
                    </Stack>
                  </Stack>
                </Stack>
              </Card>

            </Stack>
          </Grid>

          {/* ------------------------------------------------------ */}
          {/* RIGHT COLUMN — FORMS */}
          {/* ------------------------------------------------------ */}
          <Grid item xs={12} md={8} lg={9}>
            <Stack spacing={3}>

              {/* Header */}
              <Card sx={{ p: 3 }}>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  alignItems={{ xs: "flex-start", sm: "center" }}
                >
                  <Box>
                    <Typography variant="h5" fontWeight={700}>Thông tin cá nhân</Typography>
                    <Typography color="text.secondary">Quản lý hồ sơ của bạn</Typography>
                  </Box>

                  <Button
                    variant={isEditing ? "outlined" : "contained"}
                    startIcon={<Edit />}
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? "Hủy" : "Chỉnh sửa"}
                  </Button>
                </Stack>
              </Card>

              {/* Basic Info */}
              <Card sx={{ p: 4 }}>
                <Typography variant="h6" fontWeight={700} mb={3}>
                  <Person sx={{ color: "primary.main" }} /> Thông tin cơ bản
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Họ và tên" disabled={!isEditing}
                      value={form.name} onChange={onChange("name")}
                      InputProps={{ startAdornment: <InputAdornment position="start"><Person /></InputAdornment> }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Email" disabled value={form.email}
                      InputProps={{ startAdornment: <InputAdornment position="start"><Email /></InputAdornment> }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Số điện thoại" disabled={!isEditing}
                      value={form.phone} onChange={onChange("phone")}
                      InputProps={{ startAdornment: <InputAdornment position="start"><Phone /></InputAdornment> }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth type="date" label="Ngày sinh" disabled={!isEditing}
                      InputLabelProps={{ shrink: true }}
                      value={form.birthday} onChange={onChange("birthday")}
                      InputProps={{ startAdornment: <InputAdornment position="start"><Cake /></InputAdornment> }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField fullWidth label="Địa chỉ" disabled={!isEditing}
                      value={form.location} onChange={onChange("location")}
                      InputProps={{ startAdornment: <InputAdornment position="start"><LocationOn /></InputAdornment> }}
                    />
                  </Grid>
                </Grid>
              </Card>

              {/* Job Info */}
              <Card sx={{ p: 4 }}>
                <Typography variant="h6" fontWeight={700} mb={3}>
                  <Work sx={{ color: "primary.main" }} /> Thông tin nghề nghiệp
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth disabled={!isEditing}
                      value={form.occupation} onChange={onChange("occupation")}
                      label="Nghề nghiệp"
                      InputProps={{ startAdornment: <InputAdornment position="start"><Work /></InputAdornment> }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth disabled={!isEditing}
                      value={form.company} onChange={onChange("company")}
                      label="Công ty"
                      InputProps={{ startAdornment: <InputAdornment position="start"><School /></InputAdornment> }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField fullWidth multiline rows={4} disabled={!isEditing}
                      value={form.bio} onChange={onChange("bio")}
                      label="Giới thiệu bản thân"
                    />
                  </Grid>
                </Grid>
              </Card>

              {/* Social Links */}
              <Card sx={{ p: 4 }}>
                <Typography variant="h6" fontWeight={700} mb={3}>
                  🔗 Liên kết mạng xã hội
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth disabled={!isEditing}
                      value={form.facebook} onChange={onChange("facebook")}
                      label="Facebook"
                      InputProps={{ startAdornment: <InputAdornment position="start"><Facebook /></InputAdornment> }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth disabled={!isEditing}
                      value={form.linkedin} onChange={onChange("linkedin")}
                      label="LinkedIn"
                      InputProps={{ startAdornment: <InputAdornment position="start"><LinkedIn /></InputAdornment> }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth disabled={!isEditing}
                      value={form.twitter} onChange={onChange("twitter")}
                      label="Twitter"
                      InputProps={{ startAdornment: <InputAdornment position="start"><Twitter /></InputAdornment> }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth disabled={!isEditing}
                      value={form.instagram} onChange={onChange("instagram")}
                      label="Instagram"
                      InputProps={{ startAdornment: <InputAdornment position="start"><Instagram /></InputAdornment> }}
                    />
                  </Grid>
                </Grid>
              </Card>

              {/* Save Buttons */}
              {isEditing && (
                <Stack direction="row" spacing={2} justifyContent="flex-end">
                  <Button variant="outlined" onClick={() => setIsEditing(false)}>Hủy bỏ</Button>
                  <Button variant="contained" startIcon={<SaveAlt />} onClick={handleSave}>
                    Lưu thay đổi
                  </Button>
                </Stack>
              )}

            </Stack>
          </Grid>
        </Grid>

        {/* Snackbar */}
        <Snackbar
          open={snack.open}
          autoHideDuration={3000}
          onClose={() => setSnack({ ...snack, open: false })}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert severity={snack.type}>{snack.message}</Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}
