import { useState } from "react";

export default function CharCounter() {
  const [text, setText] = useState("");
  const maxLength = 100;

  return (
    <div>
      <textarea
        maxLength={maxLength}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a short bio..."
      />
      <p>{text.length} / {maxLength} characters</p>
    </div>
  );
}