import React, { useState } from "react";
import "./signup.css";
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    agency: ""
  });

  const [error, setError] = useState({});

  const changes = (e) => {
    const { name, value } = e.target;

    setUserData({
      ...userData,
      [name]: value
    });
  };

  const submit = (e) => {
    e.preventDefault();

    let newError = {};

    if (!userData.name) {
      newError.name = "Invalid name";
    }

    if (!userData.phone) {
      newError.phone = "Invalid phone number";
    }

    if (!userData.email) {
      newError.email = "Invalid email";
    }

    if (!userData.password) {
      newError.password = "Invalid password";
    }

    setError(newError);

    if (Object.keys(newError).length === 0) {
      alert("Registration Successful ✅");
      navigate("/account",{ state: userData});
    }
  };

  return (
    <div className="signup-container">

      <h1 className="signup-title">Create your popX account</h1>

      <form onSubmit={submit}>

        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Mary Doe"
          onChange={changes}
        />
        {error.name && <p className="error">{error.name}</p>}


        <label>Phone Number</label>
        <input
          type="numbers"
          name="phone"
          placeholder="+91 92xxxxxxxx"
          onChange={changes}
        />
        {error.phone && <p className="error">{error.phone}</p>}


        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="maryDoe@gmail.com"
          onChange={changes}
        />
        {error.email && <p className="error">{error.email}</p>}


        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Create a strong password"
          onChange={changes}
        />
        {error.password && <p className="error">{error.password}</p>}


        <label>Agency Name</label>
        <input
          type="text"
          name="agency"
          placeholder="Enter valid agency name"
          onChange={changes}
        />


        <button type="submit" className="createAcc-btn">
          Create Account
        </button>

      </form>


      <p className="signup-ins">
        Already have an account{" "}
        <button onClick={() => navigate("/signin")}>
          Login
        </button>
      </p>

    </div>
  );
};

export default Signup;