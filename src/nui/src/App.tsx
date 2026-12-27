import { useState } from "react";
import { useNuiEvent } from "./hooks/useNuiEvent";

export default function App() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState("NUI ready");

  useNuiEvent<{ message: string }>("show", (data) => {
    setMessage(data.message);
    setVisible(true);
  });

  useNuiEvent("hide", () => setVisible(false));

  if (!visible) return null;

  return (
    <div style={{
      position: "fixed",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      background: "rgba(0,0,0,0.8)",
      color: "white",
      padding: "20px",
      borderRadius: "8px",
      fontFamily: "system-ui, sans-serif",
    }}>
      {message}
    </div>
  );
}
