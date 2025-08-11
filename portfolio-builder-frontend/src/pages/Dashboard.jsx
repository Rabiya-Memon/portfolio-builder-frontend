// src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [profile, setProfile] = useState(null);

  // Fetch user profile data (mock example)
  useEffect(() => {
    const fetchProfile = async () => {
      // In a real application, you'd fetch this from an API
      const userProfile = {
        name: 'John Doe',
        skills: ['JavaScript', 'React', 'Node.js'],
        github: 'https://github.com/johndoe',
        projects: [
          { title: 'Portfolio Website', description: 'My personal website', link: 'https://portfolio.com' },
          { title: 'React App', description: 'A React-based web app', link: 'https://reactapp.com' }
        ]
      };
      setProfile(userProfile);
    };

    fetchProfile();
  }, []);

  return (
    <div className="dashboard">
      <h1>Your Dashboard</h1>
      {profile ? (
        <>
          <h2>{profile.name}'s Profile</h2>
          <p><strong>Skills:</strong> {profile.skills.join(', ')}</p>
          <p><strong>GitHub:</strong> <a href={profile.github} target="_blank" rel="noopener noreferrer">{profile.github}</a></p>

          <h3>Projects</h3>
          <ul>
            {profile.projects.map((project, index) => (
              <li key={index}>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
              </li>
            ))}
          </ul>

          <div className="links">
            <Link to="/">Go Back to Home</Link>
          </div>
        </>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  );
};

export default Dashboard;
