import { useState, useEffect } from "react";

const API = "https://testonlineback.onrender.com"; 
// وقت تنشر بدلو برابط render

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);

  const checkAuth = async () => {
    try {
      const res = await fetch(`${API}/me`, {
        credentials: "include"
      });

      if (!res.ok) throw new Error();

      const data = await res.json();
      setUser(data);
    } catch {
      setUser(null);
    }
  };

  const login = async () => {
    await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ username })
    });

    checkAuth();
  };

  const logout = async () => {
    await fetch(`${API}/logout`, {
      method: "POST",
      credentials: "include"
    });

    setUser(null);
  };

  useEffect(() => {
    checkAuth(); // مهم جدًا باش يخدم بعد refresh
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h2>React Auth Test 🚀</h2>

      {!user ? (
        <>
          <input
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button onClick={login}>Login</button>
        </>
      ) : (
        <>
          <h3>Logged in as: {user.username}</h3>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </div>
  );
}

export default App;
