import { useState } from "react";
import api from "../../api/api";
import Loader from "../shared/Loader";

function Chat() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!prompt.trim()) return;

    try {
      setLoading(true);
      const res = await api.post("/api/chat", {
        prompt,
      });
      setResponse(res.data.data.response);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>AI Chat Assistant</h2>

      <textarea
        rows="5"
        placeholder="Ask anything..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button className="primary-btn" onClick={askAI}>
        Ask AI
      </button>

      {loading && <Loader />}
      {response && <div className="response-box">{response}</div>}
    </div>
  );
}

export default Chat;
