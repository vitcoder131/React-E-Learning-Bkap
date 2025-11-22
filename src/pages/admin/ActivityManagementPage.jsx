import React, { useEffect, useState } from "react";
import {
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from "@mui/material";
import { useScrollToTop } from "../../hooks/useScrollToTop";
import activityApi from "../../api/activityApi";

export default function ActivityManagementPage() {
  useScrollToTop();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    try {
      const res = await activityApi.getAllActivities();
      setActivities(res.data || []);
    } catch (err) {
      console.error("Lỗi khi tải hoạt động:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <CircularProgress />;

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6">Quản Lý Hoạt Động Người Dùng</Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
          Xem nhật ký hoạt động của các người dùng hệ thống
        </Typography>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Người Dùng ID</TableCell>
              <TableCell>Hành Động</TableCell>
              <TableCell>Thời Gian</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {activities.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  Không có hoạt động nào
                </TableCell>
              </TableRow>
            ) : (
              activities.map((activity) => (
                <TableRow key={activity.id}>
                  <TableCell>{activity.id}</TableCell>
                  <TableCell>{activity.user_id}</TableCell>
                  <TableCell>{activity.action}</TableCell>
                  <TableCell>
                    {new Date(activity.timestamp).toLocaleString("vi-VN")}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}