(() => {
  const codeBlocks = document.querySelectorAll(".highlight");

  codeBlocks.forEach((block) => {
    const code = block.querySelector("pre code");

    if (!code) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-code-button";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy code to clipboard");

    const status = document.createElement("span");
    status.className = "visually-hidden";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    status.setAttribute("aria-atomic", "true");

    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = "Copied!";
        status.textContent = "Code copied to clipboard.";
      } catch {
        button.textContent = "Copy failed";
        status.textContent = "Unable to copy code to clipboard.";
      }

      window.setTimeout(() => {
        button.textContent = "Copy";
        status.textContent = "";
      }, 2000);
    });

    block.append(button, status);
  });
})();
