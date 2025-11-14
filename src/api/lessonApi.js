import axiosClient from "./axiosClient";

const lessonApi = {
  getAll: () => axiosClient.get("/lessons"),
  getById: (id) => axiosClient.get(`/lessons/${id}`),
  getByCourse: (courseId) => axiosClient.get(`/lessons/course/${courseId}`),
  createLesson: (data) => axiosClient.post("/lessons", data),
  updateLesson: (id, data) => axiosClient.put(`/lessons/${id}`, data),
  upload: (formData) => axiosClient.post("/lessons/upload", formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id) => axiosClient.delete(`/lessons/${id}`),
};

export default lessonApi;
