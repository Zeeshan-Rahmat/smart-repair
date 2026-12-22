import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

const savedTheme = localStorage.getItem("smart_repair_theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const resolved =
  savedTheme === "light" || savedTheme === "dark"
    ? savedTheme
    : prefersDark
      ? "dark"
      : "light";
document.documentElement.classList.toggle("dark", resolved === "dark");
document.documentElement.setAttribute("data-theme", resolved);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
