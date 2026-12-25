(() => {
  const user = "support";
  const domain = ["lunaapplication", "com"].join(".");
  const address = `${user}@${domain}`;

  document.querySelectorAll("[data-luna-mail]").forEach((el) => {
    const query = el.getAttribute("data-mail-query") || "";
    const prefix = el.getAttribute("data-mail-prefix") || "";
    const keepLabel = el.getAttribute("data-keep-label") === "true";

    el.setAttribute("href", `mailto:${address}${query}`);
    if (!keepLabel) {
      el.textContent = `${prefix}${address}`;
    }
  });
})();
