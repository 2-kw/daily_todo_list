import axios from "axios";

// API 통신 공통 설정
export const apiClient = axios.create({
    baseURL: "http://192.168.11.17:8080/api",
    timeout: 10000,
})