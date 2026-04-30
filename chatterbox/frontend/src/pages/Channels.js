import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Channels() {
  const [channels, setChannels] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const fetchChannels = async () => {
    const res = await API.get("/channels/public");
    setChannels(res.data);
  };

  useEffect(() => {
    fetchChannels();
  }, []);

  const createChannel = async (e) => {
    e.preventDefault();
    await API.post("/channels", form);
    setForm({ name: "", description: "" });
    fetchChannels();
  };

  const joinChannel = async (id) => {
    await API.post(`/channels/${id}/join`);
    navigate(`/chat/${id}`);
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
          <h2>Channels</h2>
        </div>

        <div className="content">
          <form onSubmit={createChannel}>
            <input
              placeholder="Channel name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <button type="submit">Create</button>
          </form>

          <hr />

          {channels.map((ch) => (
            <div className="channel-card" key={ch._id}>
              <h4>{ch.name}</h4>
              <p>{ch.description}</p>
              <button onClick={() => joinChannel(ch._id)}>
                Join / Open
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}