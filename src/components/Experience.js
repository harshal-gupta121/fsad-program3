import React from 'react';

function Experience({ experienceList }) {
  return (
    <section className="resume-section">
      <h2>Experience</h2>
      <div className="experience-list">
        {experienceList.map((job) => (
          <div className="experience-card" key={job.id}>
            <div className="exp-top">
              <h3>{job.role}</h3>
              <span className="exp-duration">{job.duration}</span>
            </div>
            <p className="exp-company">
              {job.company} — {job.location}
            </p>
            <p className="exp-desc">{job.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;