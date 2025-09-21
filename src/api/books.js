import axios from "axios";

const BASE_URL = "http://localhost:5000";
const resource = `${BASE_URL}/books`;

export const fetchBooks = async () => {
  const res = await axios.get(resource);
  return res.data;
};

export const createBook = async (book) => {
  const res = await axios.post(resource, book);
  return res.data;
};

export const updateBook = async (id, book) => {
  const res = await axios.put(`${resource}/${id}`, book);
  return res.data;
};

export const deleteBook = async (id) => {
  const res = await axios.delete(`${resource}/${id}`);
  return res.data;
};
