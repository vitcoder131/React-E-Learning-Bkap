import axiosClient from "./axiosClient";

const notificationApi = {
  // Get all notifications
  getAll: () => axiosClient.get("/api/v1/notification"),
  
  // Get notification by ID
  getById: (id) => axiosClient.get(`/api/v1/notification/${id}`),
  
  // Create a new notification
  create: (data) => axiosClient.post("/api/v1/notification", data),
  
  // Update notification
  update: (id, data) => axiosClient.put(`/api/v1/notification/${id}`, data),
  
  // Delete notification
  delete: (id) => axiosClient.delete(`/api/v1/notification/${id}`),
};

export default notificationApi;
