import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Page1() {
  const navigate = useNavigate();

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
        throw new Error();
      }

      const data = await response.json();

      setUser(data);

      setName("");
      setEmail("");
      setPassword("");

      alert("Submitted Successfully!");
    } catch {
      alert("Submission Failed!");
    }
  };

  return (
    <div>
      <h1>Page 1</h1>

      <form onSubmit={handleSubmit}>
        <p>Name</p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <p>Email</p>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <p>Password</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br />
        <br />

        <button type="submit">Submit</button>

        <button
          type="button"
          onClick={() => navigate("/")}
          style={{ marginLeft: "10px" }}
        >
          Home
        </button>
      </form>

      <hr />

      {user && (
        <>
          <h3>Submitted Data</h3>
          <p>ID : {user.id}</p>
          <p>Name : {user.name}</p>
          <p>Email : {user.email}</p>
          <p>Password : {user.password}</p>
        </>
      )}
    </div>
  );
}

export default Page1;