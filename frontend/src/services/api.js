import axios from "axios";

export default axios.create({
  baseURL: "http://172.18.0.183:5000", // your backend server
});