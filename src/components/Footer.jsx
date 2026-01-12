import React from "react";
export default function Footer() {
  return (
    <footer className="py-12 text-center text-sm text-gray-400">
      © {new Date().getFullYear()} — Shiv Sonwane • Built with React • Vite •
      Tailwind
    </footer>
  );
}
