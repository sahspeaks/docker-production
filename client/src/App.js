import React, { useEffect, useState } from "react";
import "./App.css";

// Configure API base URL via env; fallback to backend on localhost:5001
const API_BASE = (process.env.REACT_APP_API_URL || "http://localhost:5001/api").replace(/\/$/, "");


function App() {
  const [apiData, setApiData] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "" });


  // Fetch API info
  useEffect(() => {
    fetch(`${API_BASE}`)
      .then(res => res.json())
      .then(data => setApiData(data))
      .catch(err => console.error(err));
  }, []);


  // Fetch users
  useEffect(() => {
    fetchUsers();
  }, []);


  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_BASE}/users`);
      const data = await response.json();
      setUsers(data.users || []);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setFormData({ name: "", email: "" });
        fetchUsers();
      }
    } catch (err) {
      console.error(err);
    }
  };


  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 MERN Stack with Docker & NGINX</h1>
        <p className="subtitle">Production-Ready Architecture</p>


        {apiData && (
          <div className="api-info">
            <p>✅ {apiData.message}</p>
            <p>Version: {apiData.version}</p>
          </div>
        )}


        <div className="container">
          <div className="form-section">
            <h2>Add New User</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
              <button type="submit">Add User</button>
            </form>
          </div>


          <div className="users-section">
            <h2>Users List</h2>
            {loading ? (
              <p>Loading...</p>
            ) : error ? (
              <p className="error">Error: {error}</p>
            ) : users.length === 0 ? (
              <p>No users yet. Add one above!</p>
            ) : (
              <ul className="users-list">
                {users.map(user => (
                  <li key={user._id}>
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>


        <footer>
          <p>🐳 Powered by Docker | NGINX | MongoDB</p>
        </footer>
      </header>
    </div>
  );
}


export default App;