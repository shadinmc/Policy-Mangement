import api from "./axios";

export const getAllPolicies = () =>
  api.get("/api/policies");

export const createPolicy = (adminId, policy) =>
  api.post(`/api/policies?adminId=${adminId}`, policy);

export const updatePolicy = (id, adminId, policy) =>
  api.put(`/api/policies/${id}?adminId=${adminId}`, policy);

export const deletePolicy = (id, adminId) =>
  api.delete(`/api/policies/${id}?adminId=${adminId}`);
