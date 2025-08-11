import React, { useState } from 'react';

const ProfileForm = ({ handleSave }) => {
  const [name, setName] = useState('');
  const [skills, setSkills] = useState('');
  const [projects, setProjects] = useState([{ title: '', description: '', link: '' }]);
  const [github, setGithub] = useState('');

  const handleProjectChange = (index, e) => {
    const newProjects = [...projects];
    newProjects[index][e.target.name] = e.target.value;
    setProjects(newProjects);
  };

  const addProject = () => {
    setProjects([...projects, { title: '', description: '', link: '' }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSave({ name, skills: skills.split(','), projects, github });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="text" placeholder="Skills (comma separated)" value={skills} onChange={(e) => setSkills(e.target.value)} />
      <input type="text" placeholder="GitHub Link" value={github} onChange={(e) => setGithub(e.target.value)} />
      {projects.map((project, index) => (
        <div key={index}>
          <input
            type="text"
            name="title"
            placeholder="Project Title"
            value={project.title}
            onChange={(e) => handleProjectChange(index, e)}
          />
          <input
            type="text"
            name="description"
            placeholder="Project Description"
            value={project.description}
            onChange={(e) => handleProjectChange(index, e)}
          />
          <input
            type="text"
            name="link"
            placeholder="Project Link"
            value={project.link}
            onChange={(e) => handleProjectChange(index, e)}
          />
        </div>
      ))}
      <button type="button" onClick={addProject}>Add Project</button>
      <button type="submit">Save Profile</button>
    </form>
  );
};

export default ProfileForm;
