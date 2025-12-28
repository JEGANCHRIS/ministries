import React, { useEffect, useState } from 'react';
import { getSermons } from '../services/api';

const Sermons = () => {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSermons = async () => {
      try {
        const data = await getSermons();
        setSermons(data);
      } catch (error) {
        console.error('Error fetching sermons:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSermons();
  }, []);

  return (
    <div className="sermons container" style={{ padding: '50px 20px' }}>
      <h1>Latest Sermons</h1>
      {loading ? (
        <p>Loading sermons...</p>
      ) : (
        <div className="card-grid">
          {sermons.map((sermon) => (
            <div key={sermon._id} className="card">
              <h3>{sermon.title}</h3>
              <p className="date" style={{ color: '#666', fontSize: '0.9rem' }}>
                {new Date(sermon.date).toLocaleDateString()}
              </p>
              <p>{sermon.description}</p>
              {sermon.videoUrl && (
                <div className="video-container" style={{ marginTop: '10px' }}>
                  <iframe 
                    width="100%" 
                    height="200" 
                    src={sermon.videoUrl.replace('watch?v=', 'embed/')} 
                    title={sermon.title} 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen>
                  </iframe>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sermons;
