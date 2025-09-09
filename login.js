document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("loginModal");
    const loginBtn = document.getElementById("loginBtn");
    const closeBtn = document.querySelector(".close");
    const toggleModeLink = document.getElementById("toggleMode");
    const usernameField = document.getElementById("usernameField");
    const authButton = document.getElementById("authButton");
    const modalTitle = document.getElementById("modal-title");
    const authForm = document.getElementById("authForm");

    // Open modal
    loginBtn.addEventListener("click", () => {
        modal.style.display = "block";
    });

    // Close modal
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Close when clicking outside
    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

    // Toggle between Login & Sign Up
    toggleModeLink.addEventListener("click", (e) => {
        e.preventDefault();

        if (authButton.textContent === "Login") {
            modalTitle.textContent = "Create an Account";
            authButton.textContent = "Sign Up";
            usernameField.style.display = "block";
        } else {
            modalTitle.textContent = "Login to Continue";
            authButton.textContent = "Login";
            usernameField.style.display = "none";
        }
    });

    // Handle form submit
    authForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        // Always point to backend API
        const baseURL = "http://localhost:5000";

        try {
            let endpoint = "";
            let payload = {};

            if (authButton.textContent === "Sign Up") {
                endpoint = `${baseURL}/api/auth/signup`;
                payload = { username, email, password };
            } else {
                endpoint = `${baseURL}/api/auth/login`;
                payload = { email, password };
            }

            // Debug: Show request details
            alert(`📤 Sending request:\nEndpoint: ${endpoint}\nPayload: ${JSON.stringify(payload)}`);
            console.log("📤 Sending request to:", endpoint);
            console.log("📤 Payload:", payload);

            const response = await fetch(endpoint, {
                method: "POST",
                 headers: {
                   "Content-Type": "application/json"
                },
                 body: JSON.stringify(payload)
            });



            // Debug: Log raw response before parsing
            console.log("📥 Raw response object:", response);

            let data;
            try {
                data = await response.json();
            } catch (parseError) {
                alert("⚠️ Server didn't return valid JSON!");
                console.error("❌ JSON Parse Error:", parseError);
                return;
            }

            // Debug: Log parsed JSON
            console.log("📥 Parsed response data:", data);

            if (response.ok) {
                localStorage.setItem("username", data.username);
                localStorage.setItem("token", data.token);
                modal.style.display = "none";
                location.reload();
            } else {
                alert(data.message || "Something went wrong!");
            }
        } catch (error) {
            console.error("❌ Auth error:", error);
            alert("Server error. Please try again later.");
        }
    });
});
