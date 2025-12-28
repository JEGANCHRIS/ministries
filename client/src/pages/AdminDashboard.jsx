import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSermons, getEvents } from '../services/api';

// Simple API helpers for Admin actions (POST/DELETE) within the component for now
const API_URL = 'http://localhost:5000/api';
const getToken = () => localStorage.getItem('token');

const deleteItem = async (endpoint, id) => {
  await fetch(`${API_URL}/${endpoint}/${id}`, {
    method: 'DELETE',
    headers: { 'x-auth-token': getToken() }
  });
};

const createItem = async (endpoint, data) => {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'x-auth-token': getToken()
    },
    body: JSON.stringify(data)
  });
  return response.json();
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('sermons');
  const [sermons, setSermons] = useState([]);
  const [events, setEvents] = useState([]);
  const [prayers, setPrayers] = useState([]);
  const [contacts, setContacts] = useState([]);

  // Forms
  const [sermonForm, setSermonForm] = useState({ title: '', description: '', videoUrl: '', date: '' });
  const [eventForm, setEventForm] = useState({ title: '', description: '', date: '', location: '' });

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
    } else {
      fetchData();
    }
  }, [navigate]);

  const fetchData = async () => {
    const token = getToken();
    if (!token) return;

    // Fetch Sermons
    try {
      const s = await getSermons();
      setSermons(s);
    } catch(e) {}

    // Fetch Events
    try {
      const ev = await getEvents();
      setEvents(ev);
    } catch(e) {}

    // Fetch Prayers (Protected)
    try {
      const p = await fetch(`${API_URL}/prayers`, { headers: { 'x-auth-token': token } }).then(res => res.json());
      setPrayers(p);
    } catch(e) {}

    // Fetch Contacts (Protected)
    try {
      const c = await fetch(`${API_URL}/contacts`, { headers: { 'x-auth-token': token } }).then(res => res.json());
      setContacts(c);
    } catch(e) {}
  };

  const handleCreateSermon = async (e) => {
    e.preventDefault();
    await createItem('sermons', sermonForm);
    setSermonForm({ title: '', description: '', videoUrl: '', date: '' });
    fetchData();
  };

  const handleDeleteSermon = async (id) => {
    if(window.confirm('Delete this sermon?')) {
      await deleteItem('sermons', id);
      fetchData();
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    await createItem('events', eventForm);
    setEventForm({ title: '', description: '', date: '', location: '' });
    fetchData();
  };

  const handleDeleteEvent = async (id) => {
    if(window.confirm('Delete this event?')) {
      await deleteItem('events', id);
      fetchData();
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="admin container" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Admin Dashboard</h1>
        <button onClick={logout} className="btn" style={{ backgroundColor: 'red' }}>Logout</button>
      </div>

      <div className="tabs" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button className={`btn ${activeTab !== 'sermons' ? 'btn-secondary' : ''}`} onClick={() => setActiveTab('sermons')}>Sermons</button>
        <button className={`btn ${activeTab !== 'events' ? 'btn-secondary' : ''}`} onClick={() => setActiveTab('events')}>Events</button>
        <button className={`btn ${activeTab !== 'prayers' ? 'btn-secondary' : ''}`} onClick={() => setActiveTab('prayers')}>Prayers</button>
        <button className={`btn ${activeTab !== 'contacts' ? 'btn-secondary' : ''}`} onClick={() => setActiveTab('contacts')}>Messages</button>
      </div>

      <div className="tab-content">
        {activeTab === 'sermons' && (
          <div>
            <h2>Manage Sermons</h2>
            <form onSubmit={handleCreateSermon} style={{ marginBottom: '30px', padding: '20px', background: '#fff', borderRadius: '8px' }}>
              <h3>Add New Sermon</h3>
              <div className="form-group"><input placeholder="Title" value={sermonForm.title} onChange={e => setSermonForm({...sermonForm, title: e.target.value})} required /></div>
              <div className="form-group"><input placeholder="Description" value={sermonForm.description} onChange={e => setSermonForm({...sermonForm, description: e.target.value})} required /></div>
              <div className="form-group"><input placeholder="Video URL (YouTube)" value={sermonForm.videoUrl} onChange={e => setSermonForm({...sermonForm, videoUrl: e.target.value})} required /></div>
              <div className="form-group"><input type="date" value={sermonForm.date} onChange={e => setSermonForm({...sermonForm, date: e.target.value})} /></div>
              <button className="btn">Add Sermon</button>
            </form>
            <div className="list">
              {sermons.map(item => (
                <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ddd', padding: '10px 0' }}>
                  <span>{item.title}</span>
                  <button onClick={() => handleDeleteSermon(item._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div>
             <h2>Manage Events</h2>
            <form onSubmit={handleCreateEvent} style={{ marginBottom: '30px', padding: '20px', background: '#fff', borderRadius: '8px' }}>
              <h3>Add New Event</h3>
              <div className="form-group"><input placeholder="Title" value={eventForm.title} onChange={e => setEventForm({...eventForm, title: e.target.value})} required /></div>
              <div className="form-group"><input placeholder="Description" value={eventForm.description} onChange={e => setEventForm({...eventForm, description: e.target.value})} required /></div>
              <div className="form-group"><input placeholder="Location" value={eventForm.location} onChange={e => setEventForm({...eventForm, location: e.target.value})} required /></div>
              <div className="form-group"><input type="date" value={eventForm.date} onChange={e => setEventForm({...eventForm, date: e.target.value})} required /></div>
              <button className="btn">Add Event</button>
            </form>
             <div className="list">
              {events.map(item => (
                <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ddd', padding: '10px 0' }}>
                  <span>{item.title} - {new Date(item.date).toLocaleDateString()}</span>
                  <button onClick={() => handleDeleteEvent(item._id)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'prayers' && (
          <div>
            <h2>Prayer Requests</h2>
            <div className="list">
              {prayers.map(item => (
                <div key={item._id} style={{ background: '#fff', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
                  <strong>{item.name}</strong> <span style={{ color: '#888', fontSize: '0.8rem' }}>{new Date(item.date).toLocaleDateString()}</span>
                  <p>{item.request}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'contacts' && (
          <div>
            <h2>Contact Messages</h2>
            <div className="list">
              {contacts.map(item => (
                <div key={item._id} style={{ background: '#fff', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
                  <strong>{item.name} ({item.email})</strong> <span style={{ color: '#888', fontSize: '0.8rem' }}>{new Date(item.date).toLocaleDateString()}</span>
                  <p>{item.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
