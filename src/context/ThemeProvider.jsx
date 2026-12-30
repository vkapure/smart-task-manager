import { useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./ThemeContext";

const darkModeQuery = window.matchMedia("(prefers-color-scheme: dark)");

function ThemeProvider({ children }) {
  // "light", "dark" or "system"
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") ?? "system",
  );
  const [systemIsDark, setSystemIsDark] = useState(darkModeQuery.matches);
  const isDark = theme === "dark" || (theme === "system" && systemIsDark);

  useEffect(() => {
    const handleChange = (event) => setSystemIsDark(event.matches);
    darkModeQuery.addEventListener("change", handleChange);
    return () => darkModeQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", isDark);
  }, [theme, isDark]);

  const value = useMemo(() => ({ theme, isDark, setTheme }), [theme, isDark]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export default ThemeProvider;
