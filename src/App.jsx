import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import ThemeSwitcher from "./ThemeSwitcher";
import "./App.css";

export default function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme === "dark" ? "dark-mode" : "light-mode"}>
      <div className="card">
        <h1>Global Theme Switcher</h1>
        <p>Current theme: {theme}</p>
        <p>
          This app uses React Context API to share the theme across components.
        </p>
        <ThemeSwitcher />
      </div>
    </div>
  );
}
