import React from 'react';
import Header from './components/Header';
import Education from './components/Education';
import Experience from './components/Experience';
import './App.css';

function App() {
  const personalInfo = {
    name: 'ABC',
    address: 'Somewhere in India',
    phone: '1234567890',
    email: 'email@example.com',
  };

  const educationData = [
    {
      id: 1,
      name: 'XYZ High School',
      place: 'Somewhere in India',
      education: '10th',
      grade: 'O+',
    },
    {
      id: 2,
      name: 'ABC College',
      place: 'Somewhere in India',
      education: 'Under Graduate',
      grade: '10.0',
    },
  ];

  const experienceData = [
    {
      id: 1,
      role: 'Full Stack Intern',
      company: 'Tech Solutions Pvt. Ltd.',
      location: 'Bengaluru',
      duration: 'Jun 2026 - Aug 2026',
      description:
        'Built REST APIs using Node.js and Express and created reusable React UI components.',
    },
    {
      id: 2,
      role: 'Web Development Trainee',
      company: 'CodeLab Academy',
      location: 'Remote',
      duration: 'Jan 2026 - Apr 2026',
      description:
        'Developed responsive web pages using HTML, CSS, JavaScript, and React.',
    },
  ];

  return (
    <div className="resume-container">
      <Header
        name={personalInfo.name}
        address={personalInfo.address}
        phone={personalInfo.phone}
        email={personalInfo.email}
      />
      <Education educationList={educationData} />
      <Experience experienceList={experienceData} />
    </div>
  );
}

export default App;