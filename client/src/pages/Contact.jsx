import React, { useState } from 'react';
import { submitContactMessage } from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');

    try {
      await submitContactMessage(formData);
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('Failed to send message.');
    }
  };

  return (
    <div className="contact container" style={{ padding: '50px 20px' }}>
      <h1>Contact Us</h1>
      
      <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        <div>
          <h3>Get in Touch</h3>
          <p>We would love to hear from you. Please fill out the form or reach us via:</p>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
            <li style={{ marginBottom: '10px' }}><strong>📍 Address:</strong> 123 Ministry Lane, Holy City</li>
            <li style={{ marginBottom: '10px' }}><strong>📞 Phone:</strong> (555) 123-4567</li>
            <li style={{ marginBottom: '10px' }}><strong>📧 Email:</strong> info@jesusministries.com</li>
          </ul>
        </div>

        <div>
          {status && <p style={{ color: status.includes('Failed') ? 'red' : 'green', marginBottom: '10px' }}>{status}</p>}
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
              <label>Email</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea 
                name="message" 
                rows="5" 
                value={formData.message} 
                onChange={handleChange} 
                required
              ></textarea>
            </div>

            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
