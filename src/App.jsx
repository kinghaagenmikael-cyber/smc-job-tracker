import React, { useState, useEffect } from 'react';
import './App.css';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';
import Header from './components/Header';

function App() {
  const [applications, setApplications] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('all');

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('jobApplications');
    if (saved) {
      setApplications(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage whenever applications change
  useEffect(() => {
    localStorage.setItem('jobApplications', JSON.stringify(applications));
  }, [applications]);

  const addApplication = (application) => {
    const newApp = {
      ...application,
      id: Date.now(),
      dateApplied: new Date().toLocaleDateString()
    };
    setApplications([...applications, newApp]);
  };

  const updateApplication = (id, updatedApp) => {
    setApplications(applications.map(app => 
      app.id === id ? { ...updatedApp, id } : app
    ));
    setEditingId(null);
  };

  const deleteApplication = (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      setApplications(applications.filter(app => app.id !== id));
    }
  };

  const startEdit = (id) => {
    setEditingId(id);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  return (
    <div className="App">
      <Header />
      
      <div className="container">
        <ApplicationForm 
          onSubmit={addApplication}
          editingId={editingId}
          editingApplication={applications.find(app => app.id === editingId)}
          onUpdate={updateApplication}
          onCancel={cancelEdit}
        />

        <div className="filter-section">
          <h3>Filter by Status:</h3>
          <div className="filter-buttons">
            <button 
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All ({applications.length})
            </button>
            <button 
              className={filter === 'Applied' ? 'active' : ''}
              onClick={() => setFilter('Applied')}
            >
              Applied ({applications.filter(a => a.status === 'Applied').length})
            </button>
            <button 
              className={filter === 'Interview' ? 'active' : ''}
              onClick={() => setFilter('Interview')}
            >
              Interview ({applications.filter(a => a.status === 'Interview').length})
            </button>
            <button 
              className={filter === 'Offer' ? 'active' : ''}
              onClick={() => setFilter('Offer')}
            >
              Offer ({applications.filter(a => a.status === 'Offer').length})
            </button>
            <button 
              className={filter === 'Rejected' ? 'active' : ''}
              onClick={() => setFilter('Rejected')}
            >
              Rejected ({applications.filter(a => a.status === 'Rejected').length})
            </button>
          </div>
        </div>

        <ApplicationList 
          applications={filteredApplications}
          onDelete={deleteApplication}
          onEdit={startEdit}
        />
      </div>
    </div>
  );
}

export default App;