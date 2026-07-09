import { useState } from "react";

function From() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newUser = {
      name,
      email,
      password,
    };

    try {
      const response = await fetch(
        "https://662203b327fcd16fa6c87950.mockapi.io/api/v1/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add user");
      }

      const data = await response.json();

      // Display returned data
      setUser(data);

      // Clear input fields
      setName("");
      setEmail("");
      setPassword("");

      alert("User added successfully!");
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  };

  const handleClear = () => {
    setName("");
    setEmail("");
    setPassword("");
    setUser(null);
  };

  return (
    <section style={{ padding: "20px" }}>
      <form onSubmit={handleSubmit}>
        <h3>Name</h3>
        <input
          type="text"
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <h3>Email</h3>
        <input
          type="email"
          placeholder="abc@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <h3>Password</h3>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br />
        <br />

        <button type="submit">Submit</button>

        <button
          type="button"
          onClick={handleClear}
          style={{ marginLeft: "10px" }}
        >
          Clear
        </button>
      </form>

      <hr />

      {user && (
        <div>
          <h2>Submitted Data</h2>

          <p>
            <strong>ID:</strong> {user.id}
          </p>

          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Password:</strong> {user.password}
          </p>
        </div>
      )}
    </section>
  );
}

export default From;