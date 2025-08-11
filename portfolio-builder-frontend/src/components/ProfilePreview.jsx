import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ProfilePreview = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('You need to log in first');
          return;
        }

        const res = await axios.get('http://localhost:5000/api/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });

        setProfile(res.data);
        setLoading(false);
      } catch (err) {
        setError('Error fetching profile');
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="profile-preview">
      <h2>{profile.name}'s Portfolio</h2>
      <div className="profile-info">
        <h3>Skills</h3>
        <ul>
          {profile.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
      <div className="profile-projects">
        <h3>Projects</h3>
        {profile.projects.length === 0 ? (
          <p>No projects added yet</p>
        ) : (
          profile.projects.map((project, index) => (
            <div key={index} className="project-item">
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                View Project
              </a>
            </div>
          ))
        )}
      </div>
      <div className="profile-github">
        <h3>GitHub</h3>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          {profile.github}
        </a>
      </div>
    </div>
  );
};

export default ProfilePreview;
