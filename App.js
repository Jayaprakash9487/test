import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial"
    }}>
      <h1>React App Running Successfully on EC2 🚀</h1>
      <p>This app is deployed from Git to Ubuntu EC2.</p>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          cursor: "pointer",
          borderRadius: "8px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          marginTop: "20px"
        }}
      >
        Click Count: {count}
      </button>
    </div>
  );
}

export default App;
