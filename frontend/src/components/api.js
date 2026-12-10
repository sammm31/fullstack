
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5001"
    //baseURL: "https://fullstack-6y3i.vercel.app"
})

export default API
