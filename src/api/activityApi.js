import axiosClient from "./axiosClient";

const activityApi = {
  // Lấy toàn bộ hoạt động
  getAll: () => axiosClient.get("/api/v1/log_activity"),

  // Lấy hoạt động theo ID
  getById: (id) => axiosClient.get(`/api/v1/log_activity/${id}`),

  // Tạo mới hoạt động
  create: (data) => axiosClient.post("/api/v1/log_activity", data),

  // Cập nhật hoạt động
  update: (id, data) => axiosClient.put(`/api/v1/log_activity/${id}`, data),

  // Xóa hoạt động
  delete: (id) => axiosClient.delete(`/api/v1/log_activity/${id}`),
};

export default activityApi;
