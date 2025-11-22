import axiosClient from "./axiosClient";

const userApi = {
  register: (data) => axiosClient.post("/api/v1/users/register", data),
  login: (data) => axiosClient.post("/api/v1/users/login", data),
  getAll: () => axiosClient.get("/api/v1/users"),
  getById: (id) => axiosClient.get(`/api/v1/users/${id}`),
  create: (data) => axiosClient.post("/api/v1/users", data),
  update: (id, data) => axiosClient.put(`/api/v1/users/${id}`, data),
  delete: (id) => axiosClient.delete(`/api/v1/users/${id}`),
};

export default userApi;
