import "./App.css";
import { useState } from "react";
function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedInUser, setLoggedInUser] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (username === "" || password === "") {
      alert("Please fill in both fields.");
      return;
    }

    setLoggedInUser(username);
    setUsername("");
    setPassword("");
  }
  return (
    <div className="app">
      <header>
        <h1>Internship Tracker</h1>
        <p>Keep track of every application in one place.</p>
      </header>

      <main>
        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Username
            <input
              type="text"
              name="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          <button type="submit">Log In</button>
        </form>
        {loggedInUser && <p>Logged in as {loggedInUser}</p>}

        <p>No applications yet.</p>
      </main>
    </div>
  );
}

export default App;
