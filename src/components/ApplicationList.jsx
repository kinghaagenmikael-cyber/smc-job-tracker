import React from 'react';
import ApplicationCard from './ApplicationCard';

function ApplicationList({ applications, onDelete, onEdit }) {
  if (applications.length === 0) {
    return (
      <div className="empty-state">
        <h3>No applications yet</h3>
        <p>Start tracking your job applications by adding one above!</p>
      </div>
    );
  }

  return (
    <div className="applications-list">
      <h2>Your Applications ({applications.length})</h2>
      <div className="cards-grid">
        {applications.map(app => (
          <ApplicationCard
            key={app.id}
            application={app}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}

export default ApplicationList;
