import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8080/auth',
  headers: { 'Content-Type': 'application/json' },
})

export const registerUser = (data) => API.post('/register', data)

// Login endpoint (add this to your Spring Boot backend later)
// export const loginUser  = (data) => API.post('/login', data)
