import "./App.css";
import { useState } from "react";
function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedInUser, setLoggedInUser] = useState("");
  const [internship, setInternship] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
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
  function handleAdd(event) {
    event.preventDefault();

    if (internship === "") {
      alert("Please enter an internship.");
      return;
    }

    console.log("Added:", internship);
    setInternship("");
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

        <div className="internships">
          <h2>Internships</h2>
          <form className="create-internship" onSubmit={handleAdd}>
            <label>
              Internship
              <input
                type="text"
                name="internship"
                value={internship}
                onChange={(event) => setInternship(event.target.value)}
              />
            </label>
            <label>
              Role
              <input
                type="text"
                name="role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              />
            </label>
          </form>
        </div>

        <p>No applications yetlllll.</p>
      </main>
    </div>
  );
}

export default App;
