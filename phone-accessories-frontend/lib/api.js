import axios from "axios";

const API_BASE = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

// accessoires (مش accessories)
export const getAccessories = () => api.get("/accessoires");
export const getAccessory = (id) => api.get(`/accessoires/${id}`);
export const createAccessory = (data) => api.post("/accessoires", data);
export const updateAccessory = (id, data) => api.put(`/accessoires/${id}`, data);
export const deleteAccessory = (id) => api.delete(`/accessoires/${id}`);

// marques (مش brands)
export const getBrands = () => api.get("/marques");
export const getBrand = (id) => api.get(`/marques/${id}`);
export const createBrand = (data) => api.post("/marques", data);
export const updateBrand = (id, data) => api.put(`/marques/${id}`, data);
export const deleteBrand = (id) => api.delete(`/marques/${id}`);

// ── Categories ──
export const getCategories = () => api.get("/categories");
export const getCategory = (id) => api.get(`/categories/${id}`);
export const createCategory = (data) => api.post("/categories", data);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

