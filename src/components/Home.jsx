import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>React Forms Demo</h1>

      <button onClick={() => navigate("/page1")}>
        Form Page 1
      </button>

      <br />
      <br />

      <button onClick={() => navigate("/page2")}>
        Form Page 2
      </button>

      <br />
      <br />

      <button onClick={() => navigate("/page3")}>
        Form Page 3
      </button>
    </div>
  );
}

export default Home;