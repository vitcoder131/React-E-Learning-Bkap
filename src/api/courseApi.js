import axiosClient from './axiosClient';

const courseApi = {
  // Lấy tất cả khóa học
  getAll: () => axiosClient.get('/api/v1/courses')
    .then((response) => {
      console.log('courseApi.getAll response:', response.data);
      // Backend trả về ApiResponse<List<Courses>>
      // Format: { data: [...], success: boolean, message: string, error: null }
      return response.data;
    })
    .catch((error) => {
      console.error('Error fetching courses:', error);
      throw error;
    }),

  // Lấy khóa học theo ID
  getById: (id) => axiosClient.get(`/api/v1/courses/${id}`)
    .then((response) => {
      console.log(`courseApi.getById(${id}) response:`, response.data);
      return response.data;
    })
    .catch((error) => {
      console.error(`Error fetching course with ID ${id}:`, error);
      throw error;
    }),

  // Tạo khóa học mới
  create: (data) => axiosClient.post('/api/v1/courses', data)
    .then((response) => {
      console.log('courseApi.create response:', response.data);
      return response.data;
    })
    .catch((error) => {
      console.error('Error creating course:', error);
      throw error;
    }),

  // Cập nhật khóa học
  update: (id, data) => axiosClient.put(`/api/v1/courses/${id}`, data)
    .then((response) => {
      console.log(`courseApi.update(${id}) response:`, response.data);
      return response.data;
    })
    .catch((error) => {
      console.error(`Error updating course with ID ${id}:`, error);
      throw error;
    }),

  // Xóa khóa học
  delete: (id) => axiosClient.delete(`/api/v1/courses/${id}`)
    .then((response) => {
      console.log(`courseApi.delete(${id}) response:`, response.data);
      return response.data;
    })
    .catch((error) => {
      console.error(`Error deleting course with ID ${id}:`, error);
      throw error;
    }),

  // Giảng viên lấy khóa học của mình
  // NOTE: Backend chưa có endpoint riêng, nên tạm dùng getAll()
  getByInstructor: async () => {
    try {
      // Cố gắng gọi endpoint instructor trước
      const response = await axiosClient.get('/api/v1/courses/instructor');
      console.log('courseApi.getByInstructor response:', response.data);
      return response.data?.data || response.data || [];
    } catch (error) {
      console.warn('⚠️ Instructor endpoint không tồn tại, fallback getAll():', error.message);
      // Fallback: lấy tất cả courses
      try {
        const response = await axiosClient.get('/api/v1/courses');
        console.log('courseApi.getAll (fallback) response:', response.data);
        return response.data?.data || response.data || [];
      } catch (fallbackError) {
        console.error('❌ Error fetching courses:', fallbackError);
        return [];
      }
    }
  },
};

export default courseApi;
