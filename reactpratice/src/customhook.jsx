import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default function App() {
  const [name, setName] = useLocalStorage("username", "");

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name..." />
      <p>Saved in localStorage: {name}</p>
    </div>
  );
}