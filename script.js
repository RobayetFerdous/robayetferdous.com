const page = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");

function applyTheme(theme) {
  page.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "light"));
}

try {
  if (localStorage.getItem("portfolio-theme") === "light") {
    applyTheme("light");
  }
} catch {
  // The theme still works for the current page when storage is unavailable.
}

themeToggle.addEventListener("click", () => {
  const theme = page.dataset.theme === "light" ? "dark" : "light";
  applyTheme(theme);

  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // Keep the selected theme even if it cannot be saved.
  }
});

for (const button of document.querySelectorAll("[data-dialog]")) {
  const dialog = document.getElementById(button.dataset.dialog);
  button.addEventListener("click", () => dialog.showModal());
}

async function copyFooterEmail(address) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(address);
    return;
  }

  const focusedElement = document.activeElement;
  const selectionField = document.createElement("textarea");
  selectionField.value = address;
  selectionField.readOnly = true;
  selectionField.className = "visually-hidden";
  document.body.append(selectionField);

  try {
    selectionField.select();
    if (!document.execCommand("copy")) {
      throw new Error("Clipboard copy failed.");
    }
  } finally {
    selectionField.remove();
    focusedElement?.focus({ preventScroll: true });
  }
}

for (const emailLink of document.querySelectorAll('.footer-links a[href^="mailto:"]')) {
  const emailRow = emailLink.parentElement;
  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.className = "copy-email";
  copyButton.setAttribute("aria-label", "Copy email address");
  copyButton.title = "Copy email address";

  const feedback = document.createElement("span");
  feedback.className = "copy-email-feedback";
  feedback.setAttribute("role", "status");

  emailRow.classList.add("footer-email");
  emailRow.append(copyButton, feedback);

  let feedbackTimer;

  copyButton.addEventListener("click", async () => {
    feedback.textContent = "";

    try {
      await copyFooterEmail(emailLink.textContent.trim());
      feedback.textContent = "Email copied";
    } catch {
      feedback.textContent = "Couldn’t copy email";
    }

    window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(() => {
      feedback.textContent = "";
    }, 2000);
  });
}
