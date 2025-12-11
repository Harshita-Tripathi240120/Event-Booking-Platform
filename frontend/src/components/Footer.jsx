import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white shadow-t mt-auto">
      <div className="container mx-auto px-4 py-4 text-center text-gray-500">
        &copy; {new Date().getFullYear()} Evently. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
