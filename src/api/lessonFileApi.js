import axiosClient from "./axiosClient";

const lessonFileApi = {
  // Get all lesson files
  getAll: () => axiosClient.get("/api/v1/lesson_file"),
  
  // Get lesson file by ID
  getById: (id) => axiosClient.get(`/api/v1/lesson_file/${id}`),
  
  // Create a new lesson file
  create: (data) => axiosClient.post("/api/v1/lesson_file", data),
  
  // Update lesson file
  update: (id, data) => axiosClient.put(`/api/v1/lesson_file/${id}`, data),
  
  // Delete lesson file
  delete: (id) => axiosClient.delete(`/api/v1/lesson_file/${id}`),
  
  // Upload ZIP file with lesson content (video, HTML, etc.)
  // @param file: MultipartFile (ZIP file)
  // @param lessonId: Long (lesson ID)
  uploadZip: (file, lessonId) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("lessonId", lessonId);
    
    return axiosClient.post("/api/v1/lesson_file/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
  },
};

export default lessonFileApi;
