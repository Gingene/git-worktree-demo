import { useState, useEffect } from "react";

/**
 * 自定義 hook：管理亮色／暗色主題
 * - 初始化時讀取 localStorage，若無則依 OS 偏好設定
 * - 提供 theme state 與 toggleTheme function
 * - 每次切換同步寫入 localStorage 並更新 document.documentElement
 */
function useTheme() {
  const getInitialTheme = () => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    // 讀取 OS 偏好
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    return prefersDark ? "dark" : "light";
  };

  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return { theme, toggleTheme };
}

export default useTheme;
