import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Jesus Ministries</h1>
          <p>"For God so loved the world that he gave his one and only Son..." - John 3:16</p>
          <div className="hero-buttons">
            <Link to="/sermons" className="btn" style={{ marginRight: '10px' }}>Watch Sermons</Link>
            <Link to="/prayer" className="btn btn-secondary">Request Prayer</Link>
          </div>
        </div>
      </section>

      <section className="container" style={{ padding: '50px 20px', textAlign: 'center' }}>
        <h2>Our Mission</h2>
        <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem' }}>
          We exist to share the love of Jesus Christ with the world, teaching His word, and serving our community. 
          Join us in worship and fellowship as we grow together in faith.
        </p>
      </section>
    </div>
  );
};

export default Home;
