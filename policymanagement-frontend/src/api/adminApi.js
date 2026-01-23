import api from "./axios";

export const getAllCustomers = () =>
  api.get("/api/admin/customers");

export const getCustomerPolicies = (customerId) =>
  api.get(`/api/admin/customer-policies/${customerId}`);
