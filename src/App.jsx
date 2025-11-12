import { useState } from "react";

export default function App() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Hello, React!</h1>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide Message" : "Show Message"}
      </button>
      {show && <p>🚀 You just deployed your first React app!</p>}
    </div>
  );
}
