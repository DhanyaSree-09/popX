import React from "react";
import "./account.css";
import { useLocation } from "react-router-dom";

const Account = () => {

  const location = useLocation();
  const user = location.state;

  return (
    <div className="account-container">

      <div className="account-header">
        <h1>Account Settings</h1>
      </div>


      <div className="account-card">
          <div className="profile-avatar">
            {user?.name?.charAt(0)}
          </div>

          <div className="profile-info">
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
          </div>


        <p className="profile-desc">
          Full-stack developer passionate about creating intuitive user
          experiences with React. I love turning complex problems into simple
          and beautiful designs.
        </p>

        <div className="info-card">
          <p>📧 {user?.email}</p>
          <p>📞 {user?.phone}</p>
          <p>📍 India</p>
          <p>📅 Joined 2026</p>
        </div>

      </div>

    </div>
  );
};

export default Account;