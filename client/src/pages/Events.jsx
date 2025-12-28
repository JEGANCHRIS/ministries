import React, { useEffect, useState } from 'react';
import { getEvents } from '../services/api';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="events container" style={{ padding: '50px 20px' }}>
      <h1>Upcoming Events</h1>
      {loading ? (
        <p>Loading events...</p>
      ) : (
        <div className="card-grid">
          {events.map((event) => (
            <div key={event._id} className="card">
              <h3>{event.title}</h3>
              <p className="date" style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>
                {new Date(event.date).toLocaleDateString()}
              </p>
              <p className="location" style={{ fontStyle: 'italic', marginBottom: '10px' }}>
                Location: {event.location}
              </p>
              <p>{event.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Events;
