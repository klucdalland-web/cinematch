const root = () => document.getElementById("toast-root");

export function showToast(message, duration = 2400) {
  const container = root();
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add("toast--out");
    toast.addEventListener("animationend", () => toast.remove(), { once: true });
  }, duration);
}
