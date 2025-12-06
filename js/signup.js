document.addEventListener("DOMContentLoaded", function () {
    const signupForm = document.getElementById("signupForm");

    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Password not match!");
            return;
        }

        // Load existing users (array)
        const users = JSON.parse(localStorage.getItem("gimlist_users") || "[]");

        // Check if email/username exists
        if (users.some(u => u.email === email || u.username === username)) {
            alert("Email or username already exists!");
            return;
        }

        // Add new user
        users.push({ fullname, email, username, password });

        localStorage.setItem("gimlist_users", JSON.stringify(users));

        alert("Account created successfully!");

        window.location.href = "/components/signin.html";
    });
});
