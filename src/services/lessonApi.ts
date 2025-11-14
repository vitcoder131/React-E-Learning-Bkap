import axiosClient from '../api/axiosClient';
import { Lesson, LessonFile } from '../types';

const lessonApi = {
  // Lessons
  getAllLessons: () => axiosClient.get('/lessons'),
  getLessonById: (id: number) => axiosClient.get(`/lessons/${id}`),
  createLesson: (data: Omit<Lesson, 'id'>) => axiosClient.post('/lessons', data),
  updateLesson: (id: number, data: Partial<Lesson>) => axiosClient.put(`/lessons/${id}`, data),
  deleteLesson: (id: number) => axiosClient.delete(`/lessons/${id}`),

  // Lesson files
  getLessonFiles: (lessonId: number) => axiosClient.get(`/lessons/${lessonId}/files`),
  uploadFile: (lessonId: number, formData: FormData) => 
    axiosClient.post(`/lessons/${lessonId}/files`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  deleteFile: (lessonId: number, fileId: number) => 
    axiosClient.delete(`/lessons/${lessonId}/files/${fileId}`),
  
  // Download file
  downloadFile: (lessonId: number, fileId: number) => 
    axiosClient.get(`/lessons/${lessonId}/files/${fileId}/download`, {
      responseType: 'blob'
    }),
};

export default lessonApi;