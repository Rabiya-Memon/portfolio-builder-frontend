// src/pages/Home.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [userName, setUserName] = useState('');
  const [userSkills, setUserSkills] = useState('');

  // This would be retrieved from an API in a real app
  const userProfile = { name: userName, skills: userSkills };

  return (
    <div className="home">
      <h1>Welcome to the Portfolio Builder!</h1>
      <p>Build and showcase your professional portfolio with ease.</p>

      {/* Simple form to add user profile */}
      <div className="profile-form">
        <input
          type="text"
          placeholder="Enter your name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter your skills"
          value={userSkills}
          onChange={(e) => setUserSkills(e.target.value)}
        />
        <button>Save Profile</button>
      </div>

      {/* Preview profile */}
      <div className="profile-preview">
        <h2>Profile Preview</h2>
        <p><strong>Name:</strong> {userProfile.name}</p>
        <p><strong>Skills:</strong> {userProfile.skills}</p>
      </div>

      <div className="links">
        <Link to="/dashboard">Go to Dashboard</Link>
      </div>
    </div>
  );
};

export default Home;
