import axiosClient from "./axiosClient";

const activityApi = {
  // Activity logs
  getAllActivities: () => axiosClient.get("/activities"),
  getUserActivities: (userId) => axiosClient.get(`/users/${userId}/activities`),
  logActivity: (data) => axiosClient.post("/activities", data),

  // View tracking
  getAllViews: () => axiosClient.get("/views"),
  getLessonViews: (lessonId) => axiosClient.get(`/lessons/${lessonId}/views`),
  getUserViews: (userId) => axiosClient.get(`/users/${userId}/views`),
  trackView: (data) => axiosClient.post("/views", data),
};

export default activityApi;