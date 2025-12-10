import axios from "axios";

const api = axios.create({
  baseURL: "http://175.45.200.154:8080",
  timeout: 100000,
});

export default api;
