import React, { useState, useEffect } from 'react';

function ApplicationForm({ onSubmit, editingId, editingApplication, onUpdate, onCancel }) {
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingApplication) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData(editingApplication);
    }
  }, [editingApplication]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required';
    }
    
    if (!formData.position.trim()) {
      newErrors.position = 'Position is required';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (editingId) {
      onUpdate(editingId, formData);
    } else {
      onSubmit(formData);
    }

    setFormData({
      company: '',
      position: '',
      status: 'Applied',
      notes: ''
    });
    setErrors({});
  };

  const handleCancel = () => {
    setFormData({
      company: '',
      position: '',
      status: 'Applied',
      notes: ''
    });
    setErrors({});
    onCancel();
  };

  return (
    <div className="form-container">
      <h2>{editingId ? 'Edit Application' : 'Add New Application'}</h2>
      <form onSubmit={handleSubmit} className="application-form">
        <div className="form-group">
          <label htmlFor="company">Company Name *</label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className={errors.company ? 'error' : ''}
            placeholder="e.g., Google, Microsoft"
          />
          {errors.company && <span className="error-message">{errors.company}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="position">Position *</label>
          <input
            type="text"
            id="position"
            name="position"
            value={formData.position}
            onChange={handleChange}
            className={errors.position ? 'error' : ''}
            placeholder="e.g., Software Engineer"
          />
          {errors.position && <span className="error-message">{errors.position}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="3"
            placeholder="Add any additional notes..."
          />
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-primary">
            {editingId ? 'Update Application' : 'Add Application'}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancel} className="btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ApplicationForm;