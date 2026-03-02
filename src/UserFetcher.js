import { useState, useEffect } from "react";

export default function UserFetcher() {
  const [user, setUser] = useState("Loading...");

  useEffect(() => {
    // This runs once when the component appears on screen
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => res.json())
      .then((data) => setUser(data.name))
      .catch(() => setUser("Failed to load"));
  }, []); // The empty brackets are the "Only once" trigger

  return (
    <div
      style={{ background: "#f4f4f4", padding: "10px", borderRadius: "8px" }}
    >
      <strong>Fetched User:</strong> {user}
    </div>
  );
}
