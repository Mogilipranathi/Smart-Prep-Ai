import React from 'react';

const Welcome = () => {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>Welcome to AI Smart Prep</h1>
        <p style={styles.subtitle}>
          Master your skills with personalized AI-powered learning.
        </p>
        <button style={styles.button} onClick={() => alert('Get Started clicked!')}>
          Get Started
        </button>
      </div>
      <svg 
        style={styles.backgroundBlob} 
        viewBox="0 0 600 600" 
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g transform="translate(300,300)">
          <path fill="#7F5AF0" fillOpacity="0.3" d="
          M120,-157.8C152.1,-141.5,171.6,-103,171.2,-68.4C170.7,-33.8,150.3,-2,134.3,32.4C118.3,66.7,106.7,104.7,81.1,131.6C55.4,158.5,15.7,174.4,-25.2,187.1C-66,199.9,-107.3,209.6,-140.4,191.5C-173.5,173.4,-198.4,127.4,-196.4,84.2C-194.3,41,-165.5,0.5,-151.5,-38.3C-137.4,-77.1,-138.1,-114.2,-117.9,-134.9C-97.8,-155.6,-56.8,-160,-19.8,-153.3C17.2,-146.6,34.4,-128.1,120,-157.8Z
          " />
        </g>
      </svg>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh', // Full height of the viewport
    width: '100vw', // Full width of the viewport
    padding: '20px',
    backgroundColor: '#1E1E2F',
    color: '#FFFFFF',
    position: 'relative',
    overflow: 'hidden',
    textAlign: 'center',
  },
  content: {
    zIndex: 10,
    maxWidth: 400, // Adjusted max width for better appearance
    width: '100%', // Ensure it takes full width on small screens
    padding: '20px', // Added padding for better spacing
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '1rem',
    lineHeight: 1.2,
  },
  subtitle: {
    fontSize: '1.125rem',
    color: '#A6A6A6',
    marginBottom: '2rem',
    lineHeight: 1.4,
  },
  button: {
    padding: '14px 28px',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#1E1E2F',
    background: '#7F5AF0',
    border: 'none',
    borderRadius: '30px',
    cursor: 'pointer',
    boxShadow: '0 8px 15px rgba(127, 90, 240, 0.3)',
    transition: 'all 0.3s ease',
    userSelect: 'none',
  },
  buttonHover: {
    background: '#693dff',
    boxShadow: '0 15px 20px rgba(105, 61, 255, 0.4)',
    transform: 'translateY(-3px)',
  },
  backgroundBlob: {
    position: 'absolute',
    width: '600px',
    height: '600px',
    bottom: '-20%',
    right: '-40%',
    zIndex: 1,
    filter: 'blur(70px)',
  },
};

export default Welcome;
