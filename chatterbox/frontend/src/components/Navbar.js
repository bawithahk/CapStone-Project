import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      <h3>ChatterBox</h3>
      <button onClick={() => navigate("/channels")}>Channels</button>
      <button onClick={logout}>Logout</button>
      <hr />
    </div>
  );
}