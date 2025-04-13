import React, { useState, useEffect } from 'react';

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button after scrolling down
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Scroll to top when button clicked
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <button
      onClick={scrollToTop}
      className="btn btn-outline-primary"
      style={{
        position: 'fixed',
        bottom: '100px',
        right: '38px',
        display: isVisible ? 'block' : 'none',
        zIndex: 999,
        width:'50px',
        height:'50px',
        borderRadius: '50%',
        padding: '12px 15px',
        boxShadow: '0px 4px 10px rgba(0,0,0,0.2)'
      }}
    >
      ↑ 
    </button>
  );
};

export default BackToTopButton;
