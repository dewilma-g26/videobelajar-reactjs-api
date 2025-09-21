import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

export async function getProducts() {
  const { data } = await axios.get(`${API_URL}/products`);
  return data;
}

export async function addProduct(product) {
  const { data } = await axios.post(`${API_URL}/products`, product);
  return data;
}

export async function updateProduct(id, product) {
  const { data } = await axios.put(`${API_URL}/products/${id}`, product);
  return data;
}

export async function deleteProduct(id) {
  await axios.delete(`${API_URL}/products/${id}`);
}