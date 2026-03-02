import { useState } from "react";

export default function ListApp() {
  const [items, setItems] = useState(["React", "Python"]);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text) {
      setItems([...items, text]); // Create a new array with the new item
      setText(""); // Reset the input field
    }
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a skill..."
      />
      <button onClick={handleAdd}>Add to List</button>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
