import React, { useState } from 'react';
import { submitPrayerRequest } from '../services/api';

const Prayer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    request: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      await submitPrayerRequest(formData);
      setMessage('Prayer request received. We will be praying for you.');
      setFormData({ name: '', email: '', request: '' });
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="prayer container" style={{ padding: '50px 20px', maxWidth: '600px' }}>
      <h1>Prayer Request</h1>
      <p style={{ marginBottom: '20px' }}>
        "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God." - Philippians 4:6
      </p>

      {message && <p className="success-message" style={{ color: 'green', marginBottom: '20px' }}>{message}</p>}
      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label>Email (Optional)</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-group">
          <label>Prayer Request</label>
          <textarea 
            name="request" 
            rows="5" 
            value={formData.request} 
            onChange={handleChange} 
            required
          ></textarea>
        </div>

        <button type="submit" className="btn">Submit Request</button>
      </form>
    </div>
  );
};

export default Prayer;
