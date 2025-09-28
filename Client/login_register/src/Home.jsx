import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <h2>Welcome to the App</h2>
      <p className="mb-4">Please choose an option:</p>
      <div className="d-flex gap-2">
        <button
          className="btn btn-success"
          onClick={() => navigate("/register")}
        >
          Register
        </button>
        <button className="btn btn-primary" onClick={() => navigate("/login")}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Home;
