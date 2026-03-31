import { useEffect, useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
      return;
    }

    if (
      !savedTheme &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");

    const isDark = document.documentElement.classList.contains("dark");
    setDarkMode(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="py-7 fixed shadow-md w-full z-50">
      <div className="container">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img className="size-8" src="/apple-touch-icon.webp" alt="logo" />
            <span className="text-xl font-bold">MyApp</span>
          </div>

          <nav className="headerNav">
            <ul className={menuOpen ? "open" : ""}>
              <li>
                <a href="#home" onClick={closeMenu}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={closeMenu}>
                  About
                </a>
              </li>
              <li>
                <a href="#services" onClick={closeMenu}>
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" onClick={closeMenu}>
                  Contact
                </a>
              </li>
              <li>
                <button type="button" id="themeToggle" onClick={toggleTheme}>
                  {darkMode ? "☀️" : "🌙"}
                </button>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className={`toggleMenu ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div
            className={`transparent ${menuOpen ? "open" : ""}`}
            onClick={closeMenu}
          ></div>
        </div>
      </div>
    </header>
  );
}