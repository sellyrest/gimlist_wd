document.addEventListener("DOMContentLoaded", () => {
  const includes = document.querySelectorAll("[data-include]");

  includes.forEach(async (el) => {
    const file = el.getAttribute("data-include");

    try {
      const res = await fetch(file);
      const html = await res.text();

      // Create container to parse HTML
      const temp = document.createElement("div");
      temp.innerHTML = html;

      // Extract scripts inside included file (navbar scripts)
      const scripts = temp.querySelectorAll("script");

      // Replace element with HTML content
      el.innerHTML = temp.innerHTML;

      // Evaluate any script tags inside included file
      scripts.forEach((scr) => {
        const newScript = document.createElement("script");
        if (scr.src) newScript.src = scr.src;
        else newScript.textContent = scr.textContent;
        document.body.appendChild(newScript);
      });

      // Navbar detected → run toggleNavbar
      if (file.includes("navbar")) {
        setTimeout(() => {
          if (typeof toggleNavbar === "function") {
            toggleNavbar();
          }
        }, 100); // delay ensures DOM updated
      }

    } catch (err) {
      el.innerHTML = `<p style="color:red">Component failed to load: ${file}</p>`;
    }
  });
});
