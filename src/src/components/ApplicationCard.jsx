import React from 'react';

function ApplicationCard({ application, onDelete, onEdit }) {
  const getStatusColor = (status) => {
    switch(status) {
      case 'Applied': return '#4A90E2';
      case 'Interview': return '#F5A623';
      case 'Offer': return '#7ED321';
      case 'Rejected': return '#D0021B';
      default: return '#4A90E2';
    }
  };

  return (
    <div className="application-card">
      <div className="card-header">
        <h3>{application.company}</h3>
        <span 
          className="status-badge" 
          style={{ backgroundColor: getStatusColor(application.status) }}
        >
          {application.status}
        </span>
      </div>
      
      <div className="card-body">
        <p className="position"><strong>Position:</strong> {application.position}</p>
        <p className="date"><strong>Applied:</strong> {application.dateApplied}</p>
        {application.notes && (
          <p className="notes"><strong>Notes:</strong> {application.notes}</p>
        )}
      </div>

      <div className="card-actions">
        <button 
          onClick={() => onEdit(application.id)} 
          className="btn-edit"
        >
          Edit
        </button>
        <button 
          onClick={() => onDelete(application.id)} 
          className="btn-delete"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ApplicationCard;
