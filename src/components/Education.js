import React from 'react';

function Education({ educationList }) {
  return (
    <section className="resume-section">
      <h2>Education</h2>
      <table className="education-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Place</th>
            <th>Education</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {educationList.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.place}</td>
              <td>{item.education}</td>
              <td>{item.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Education;