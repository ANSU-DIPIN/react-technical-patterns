import { useState } from "react";

export default function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div style={{ textAlign: "center", margin: "10px 0" }}>
      <h4 style={{ color: isOn ? "green" : "red" }}>
        Status: {isOn ? "ACTIVE" : "INACTIVE"}
      </h4>
      <button onClick={() => setIsOn(!isOn)}>
        {isOn ? "Switch Off" : "Switch On"}
      </button>
    </div>
  );
}
