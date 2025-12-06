function toggleNavbar() {
    const loggedIn = localStorage.getItem("gimlist_logged_in") === "true";
  
    const loginMenu = document.getElementById("loginMenu");
    const userDropdown = document.getElementById("userDropdown");
  
    if (!loginMenu || !userDropdown) return;
  
    if (loggedIn) {
      loginMenu.style.display = "none";
      userDropdown.style.display = "block";
    } else {
      loginMenu.style.display = "block";
      userDropdown.style.display = "none";
    }
  
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn && !logoutBtn.dataset.listenerAdded) {
      logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("gimlist_logged_in");
        window.location.href = "/index.html";
      });
      logoutBtn.dataset.listenerAdded = "true";
    }
  }
  