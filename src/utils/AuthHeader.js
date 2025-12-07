// src/utils/authHeader.js
export default function AuthHeader() {
  const token = localStorage.getItem("token");
  if (token) {
    return { Authorization: `Bearer ${token}` };
  } else {
    return {}; // Don't send the header at all if no token
  }
}
