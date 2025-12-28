import React from 'react';

const About = () => {
  return (
    <div className="about container" style={{ padding: '50px 20px' }}>
      <h1>About Jesus Ministries</h1>
      
      <div className="about-section" style={{ margin: '30px 0' }}>
        <h2>Our Vision</h2>
        <p>To see lives transformed by the power of the Holy Spirit and to raise up disciples who will impact the world for Christ.</p>
      </div>

      <div className="about-section" style={{ margin: '30px 0' }}>
        <h2>Our Pastor</h2>
        <p>Pastor John Doe has been serving the Lord for over 20 years. With a passion for teaching the Bible and a heart for people, he leads Jesus Ministries with humility and grace.</p>
      </div>

      <div className="about-section" style={{ margin: '30px 0' }}>
        <h2>What We Believe</h2>
        <ul>
          <li><strong>The Bible:</strong> The inspired, infallible Word of God.</li>
          <li><strong>The Trinity:</strong> One God in three persons: Father, Son, and Holy Spirit.</li>
          <li><strong>Salvation:</strong> By grace through faith in Jesus Christ alone.</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
