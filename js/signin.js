$(function () {
    const $form = $("#loginForm");
    const $username = $("#username");
    const $password = $("#password");
    const $remember = $("#remember");
    const $err = $("#loginErr");

    $username.on("focus", function () { $(this).addClass("focused"); });
    $username.on("blur", function () { $(this).removeClass("focused"); });

    $form.on("submit", function (e) {
        e.preventDefault();

        const id = $username.val().trim();
        const pw = $password.val();

        const users = JSON.parse(localStorage.getItem("gimlist_users") || "[]");

        // Find user by username OR email
        const user = users.find(u => u.username === id || u.email === id);

        if (!user) {
            $err.text("No account with that username/email");
            return;
        }

        if (user.password !== pw) {
            $err.text("Invalid password");
            return;
        }

        // Login success
        localStorage.setItem("gimlist_logged_in", "true");

        if ($remember.is(":checked")) {
            localStorage.setItem("gimlist_remember", user.username);
        } else {
            localStorage.removeItem("gimlist_remember");
        }

        setTimeout(() => {
            if (typeof toggleNavbar === "function") toggleNavbar();
        }, 150);

        window.location.href = "/index.html";
    });
});
