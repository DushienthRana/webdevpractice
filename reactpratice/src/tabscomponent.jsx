import { useState } from "react";

const tabs = [
  { label: "Home", content: "Welcome to the Home tab." },
  { label: "Profile", content: "Here is your Profile info." },
  { label: "Settings", content: "Adjust your Settings here." },
];

export default function Tabs() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div>
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            onClick={() => setActiveIndex(index)}
            style={{ fontWeight: activeIndex === index ? "bold" : "normal" }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div style={{ marginTop: "10px" }}>{tabs[activeIndex].content}</div>
    </div>
  );
}