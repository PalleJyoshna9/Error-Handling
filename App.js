import { useEffect, useState } from "react";

function App() {
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/error")
      .then(res => res.json())
      .then(data => {
        if (data.error) setError(data.error);
      })
      .catch(() => setError("Server not reachable"));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Error Handling Demo</h2>
      {error ? <p style={{ color: "red" }}>{error}</p> : "No Error"}
    </div>
  );
}

export default App;
