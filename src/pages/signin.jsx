import React from "react";
import "./signin.css";
import { useNavigate } from "react-router-dom";

const Signin = () => {

    const navigate = useNavigate();   


  return (
    <div className="login-container">
      <div className="login-description">
        <h1 className="loginTitle">
          Signin into your <br /> PopX account
        </h1>

        <p className="subtitle">
          Enter email id and password
        </p>

        <div className="form-container">
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter email address"
            />
          </div>

          <div className="input-group">
            <label >Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter password"
            />
          </div>

          <p className="signup-ins">
            Don't have an account{" "}
            <button onClick={() => navigate("/signup")}>
              Signup
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signin;