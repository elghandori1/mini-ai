import { useState } from "react";
import axiosClient from "./api/Apis";

function App() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const { data } = await axiosClient.post("/api/chat", {
        message: message.trim(),
      });

      setReply(data.reply);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 500 }}>
      <h1>AI Chat</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something..."
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Send"}
        </button>
      </form>

      <div style={{ marginTop: 20 }}>
        <strong>AI Reply:</strong>
        <p>{reply || "No reply yet"}</p>
      </div>
    </div>
  );
}

export default App;