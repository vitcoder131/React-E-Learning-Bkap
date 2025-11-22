import axiosClient from "./axiosClient";

const lessonApi = {
  // Get all lessons
  getAll: async () => {
    const response = await axiosClient.get("/api/v1/lesson");
    // Backend returns { data: [...], status, message }
    return response.data?.data || response.data || [];
  },
  
  // Get lesson by ID
  getById: async (id) => {
    const response = await axiosClient.get(`/api/v1/lesson/${id}`);
    return response.data?.data || response.data;
  },
  
  // Get lessons by course (filter by courseId)
  getByCourse: async (courseId) => {
    try {
      const response = await axiosClient.get("/api/v1/lesson");
      const allLessons = response.data?.data || response.data || [];
      
      // Filter by courseId
      return allLessons.filter(lesson => lesson.course?.id === courseId);
    } catch (error) {
      console.error('Error fetching lessons:', error);
      return [];
    }
  },
  
  // Create a new lesson
  createLesson: async (data) => {
    const response = await axiosClient.post("/api/v1/lesson", data);
    return response.data?.data || response.data;
  },
  
  // Update lesson
  updateLesson: async (id, data) => {
    const response = await axiosClient.put(`/api/v1/lesson/${id}`, data);
    return response.data?.data || response.data;
  },
  
  // Delete lesson
  delete: async (id) => {
    const response = await axiosClient.delete(`/api/v1/lesson/${id}`);
    return response.data?.data || response.data;
  },
  
  // Upload lesson file
  upload: async (formData) => {
    const response = await axiosClient.post("/api/v1/lesson/upload", formData, { 
      headers: { 'Content-Type': 'multipart/form-data' } 
    });
    return response.data?.data || response.data;
  },
};

export default lessonApi;
