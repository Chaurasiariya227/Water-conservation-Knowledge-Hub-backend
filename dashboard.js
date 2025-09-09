const API_BASE = "http://localhost:5000/api";

document.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("You must be logged in to view the dashboard.");
    window.location.href = "index.html";
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "Error loading dashboard");
      return;
    }

    document.getElementById("username").textContent = data.username;
    document.getElementById("email").textContent = data.email;
    document.getElementById("joined").textContent = new Date(data.joined).toDateString();
    document.getElementById("postCount").textContent = data.postCount;

  } catch (err) {
    console.error(err);
    alert("Failed to load dashboard");
  }

  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    window.location.href = "index.html";
  });
});
