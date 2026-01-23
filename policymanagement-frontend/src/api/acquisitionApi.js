import api from "./axios";

export const acquirePolicy = (userId, policyId) =>
  api.post(`/api/acquire?userId=${userId}&policyId=${policyId}`);

export const getMyPolicies = (userId) =>
  api.get(`/api/my-policies/${userId}`);
