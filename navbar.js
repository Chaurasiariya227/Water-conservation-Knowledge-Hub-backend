document.addEventListener('DOMContentLoaded', () => {
  const navRight = document.querySelector('.nav-right');
  const username = localStorage.getItem('username');

  if (username) {
    // Show welcome link to dashboard and logout
    navRight.innerHTML = `
      <li><a href="dashboard.html" id="welcomeLink">Welcome, ${username}</a></li>
      <li><a href="#" id="logoutBtn">Logout</a></li>
    `;

    document.getElementById('logoutBtn').addEventListener('click', () => {
      localStorage.removeItem('username');
      localStorage.removeItem('token');
      window.location.reload(); // Refresh to update navbar
    });

  } else {
    // Show login button that opens modal
    navRight.innerHTML = `<li><button id="loginBtn" class="login-btn" type="button">Login</button></li>`;

    const loginBtn = document.getElementById('loginBtn');
    const modal = document.getElementById('loginModal');
    const closeBtn = modal?.querySelector('.close');

    if (loginBtn && modal) {
      loginBtn.addEventListener('click', () => {
        modal.style.display = 'block';
      });

      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          modal.style.display = 'none';
        });
      }

      window.addEventListener('click', (event) => {
        if (event.target === modal) {
          modal.style.display = 'none';
        }
      });
    }
  }
});
