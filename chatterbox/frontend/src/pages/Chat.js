import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Chat() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const fetchMessages = async () => {
    const res = await API.get(`/messages/${id}`);
    setMessages(res.data);
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [id]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    await API.post(`/messages/${id}`, { content });
    setContent("");
    fetchMessages();
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>ChatterBox</h2>
        <button onClick={() => navigate("/channels")}>Channels</button>
        <button onClick={logout}>Logout</button>
      </aside>

      <main className="main">
        <div className="topbar">
          <h2>Chat</h2>
        </div>

        <div className="chat-box">
          {messages.map((msg) => (
            <div className="message" key={msg._id}>
              <strong>{msg.sender?.username || "User"}:</strong>{" "}
              {msg.content}
            </div>
          ))}
        </div>

        <form className="chat-input" onSubmit={sendMessage}>
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Type message..."
          />
          <button type="submit">Send</button>
        </form>
      </main>
    </div>
  );
}