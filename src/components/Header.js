import React, { Component } from 'react';

class Header extends Component {
  render() {
    const { name, address, phone, email } = this.props;

    return (
      <header className="resume-header">
        <h1>Resume Details</h1>
        <div className="details-grid">
          <div className="detail-row">
            <span className="detail-label">Name:</span>
            <span className="detail-value">{name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Address:</span>
            <span className="detail-value">{address}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Phone No:</span>
            <span className="detail-value">{phone}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Email ID:</span>
            <span className="detail-value">{email}</span>
          </div>
        </div>
      </header>
    );
  }
}

export default Header;