import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Jesus Ministries. All rights reserved.</p>
        <p>Sharing the Gospel of Jesus Christ.</p>
      </div>
    </footer>
  );
};

export default Footer;
