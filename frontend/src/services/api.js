import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const uploadDocument = async (file) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post("/upload", formData);

  return response.data;
};

export const askQuestion = async (question, documentId) => {
  const response = await api.post("/chat", {
    question: question,
    document_id: documentId,
  });

  return response.data;
};