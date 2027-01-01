import "./App.css";
import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

function App() {
  const [filter, setFilter] = useState("All");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedInUser, setLoggedInUser] = useState("");
  const [internship, setInternship] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("Newest");
  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        setLoggedInUser(data.session.user.email);
        await loadApplications();
      }
    }
    checkUser();
  }, []);
  function countFor(statusName) {
    let number = 0;
    for (const app of applications) {
      if (app.status === statusName) {
        number = number + 1;
      }
    }
    return number;
  }
  function filt() {
    const visibleApplications = applications.filter(
      (app) =>
        (filter === "All" || app.status === filter) &&
        app.company.toLowerCase().includes(search.toLowerCase())
    );
    if (sortBy === "Newest") {
      visibleApplications.sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );
    } else if (sortBy === "Oldest") {
      visibleApplications.sort(
        (a, b) => new Date(a.created_at) - new Date(b.created_at)
      );
    } else if (sortBy === "A-Z") {
      visibleApplications.sort((a, b) => a.company.localeCompare(b.company));
    }
    return visibleApplications;
  }
  async function loadApplications() {
    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) {
      alert(error.message);
      return;
    }
    setApplications(data);
  }
  async function handleLogout() {
    await supabase.auth.signOut();
    setLoggedInUser("");
    setApplications([]);
  }
  async function handleSignUp(event) {
    event.preventDefault();

    if (email === "" || password === "") {
      alert("Please fill in both fields.");
      return;
    }
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    if (error) {
      alert(error.message);
      return;
    }
    if (data.user && data.user.identities.length === 0) {
      alert("An account with this email already exists. Try logging in.");
      return;
    }
    alert("Account created! You can now log in.");
  }

  async function deleteApplication(id) {
    const newList = applications.filter((app) => app.id !== id);

    const { error } = await supabase.from("applications").delete().eq("id", id);
    if (error) {
      alert(error.message);
      return;
    }
    setApplications(newList);
  }
  async function handleSubmit(event) {
    event.preventDefault();

    if (email === "" || password === "") {
      alert("Please fill in both fields.");
      return;
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      alert(error.message);
      return;
    }
    setLoggedInUser(data.user.email);
    await loadApplications();
    setEmail("");
    setPassword("");
  }
  async function handleAdd(event) {
    event.preventDefault();

    if (internship === "" || role === "") {
      alert("Please fill in the internship and role.");
      return;
    }

    const newApplication = {
      company: internship,
      role: role,
      status: status,
    };
    const { data, error } = await supabase
      .from("applications")
      .insert(newApplication)
      .select();
    if (error) {
      alert(error.message);
      return;
    }
    setApplications([...applications, data[0]]);

    setInternship("");
    setRole("");
    setStatus("Applied");
  }
  function updateApplication(id, field, value) {
    const updatedList = applications.map((app) => {
      if (app.id === id) {
        return { ...app, [field]: value };
      }

      return app;
    });

    setApplications(updatedList);
  }
  async function saveApplication(id, field, value) {
    const { error } = await supabase
      .from("applications")
      .update({ [field]: value })
      .eq("id", id);
    if (error) {
      alert(error.message);
    }
  }
  const visibleApplications = filt();
  return (
    <div className="app">
      <header>
        <h1>Internship Tracker</h1>
        <p>Keep track of every application in one place.</p>
      </header>

      <main>
        {!loggedInUser ? (
          <div className="login-page">
            <h2>Welcome</h2>
            <p>Log in or create an account to start tracking.</p>

            <form className="login-form" onSubmit={handleSubmit}>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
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
              <button type="button" onClick={handleSignUp}>
                Sign Up
              </button>
            </form>
          </div>
        ) : (
          <>
            <div className="top-bar">
              <p>Logged in as {loggedInUser}</p>
              <button type="button" onClick={handleLogout}>
                Log Out
              </button>
            </div>
            <div className="dashboard">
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
                  <label>
                    Status
                    <select
                      value={status}
                      onChange={(event) => setStatus(event.target.value)}
                    >
                      <option value="Applied">Applied</option>
                      <option value="Interviewing">Interviewing</option>
                      <option value="Offer">Offer</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </label>

                  <button type="submit">Add</button>
                </form>
              </div>

              <div className="application-list">
                <h2>My Applications</h2>
                <label>
                  Search by company
                  <input
                    className="searching"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </label>

                <label>
                  Filter by status
                  <select
                    value={filter}
                    onChange={(event) => setFilter(event.target.value)}
                  >
                    <option value="All">All ({applications.length})</option>
                    <option value="Applied">
                      Applied ({countFor("Applied")})
                    </option>
                    <option value="Interviewing">
                      Interviewing ({countFor("Interviewing")})
                    </option>
                    <option value="Offer">Offer ({countFor("Offer")})</option>
                    <option value="Rejected">
                      Rejected ({countFor("Rejected")})
                    </option>
                  </select>
                </label>
                <label>
                  Sort
                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                  >
                    <option value="Newest">Newest</option>
                    <option value="Oldest">Oldest</option>
                    <option value="A-Z">A-Z</option>
                  </select>
                </label>
                {visibleApplications.length === 0 ? (
                  <p>No applications yet.</p>
                ) : (
                  visibleApplications.map((app) => (
                    <div className="application-card" key={app.id}>
                      <input
                        className="card-company"
                        value={app.company}
                        onChange={(event) =>
                          updateApplication(
                            app.id,
                            "company",
                            event.target.value
                          )
                        }
                        onBlur={(event) =>
                          saveApplication(app.id, "company", event.target.value)
                        }
                      />
                      <input
                        className="card-role"
                        value={app.role}
                        onChange={(event) =>
                          updateApplication(app.id, "role", event.target.value)
                        }
                        onBlur={(event) =>
                          saveApplication(app.id, "role", event.target.value)
                        }
                      />
                      <select
                        value={app.status}
                        onChange={(event) => {
                          updateApplication(
                            app.id,
                            "status",
                            event.target.value
                          );
                          saveApplication(app.id, "status", event.target.value);
                        }}
                      >
                        <option value="Applied">Applied</option>
                        <option value="Interviewing">Interviewing</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => deleteApplication(app.id)}
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
