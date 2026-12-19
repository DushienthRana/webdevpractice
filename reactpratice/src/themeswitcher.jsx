import { useState } from "react";

export default function ThemeSwitcher() {
  const [dark, setDark] = useState(false);

  const styles = {
    backgroundColor: dark ? "#1a1a1a" : "#f5f5f5",
    color: dark ? "#ffffff" : "#1a1a1a",
    padding: "20px",
    minHeight: "100px",
  };

  return (
    <div style={styles}>
      <p>Current theme: {dark ? "Dark" : "Light"}</p>
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
    </div>
  );
}