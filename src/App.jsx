import React, { useState, useEffect, useRef } from 'react';
import { FaGithub, FaInstagram, FaRegEnvelope } from 'react-icons/fa';
import backgroundMusic from './assets/background-music.mp3'; 

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isMainContentVisible, setIsMainContentVisible] = useState(false);
  const audioRef = useRef(null);

  const handleEnterSite = () => {
    setHasEntered(true);
    
    if (audioRef.current) {
      audioRef.current.play().catch(err => {
        console.log("Audio playback failed:", err);
      });
    }

    setTimeout(() => {
      setIsMainContentVisible(true);
    }, 400);
  };

  const industrialChromeStyle = {
    background: 'linear-gradient(135deg, #ffffff 0%, #a6a6a6 30%, #555555 50%, #d9d9d9 75%, #ffffff 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  return (
    <div style={{ height: '100vh', width: '100vw', backgroundColor: '#000000', position: 'relative', overflow: 'hidden' }}>
      <audio ref={audioRef} src={backgroundMusic} loop />

      <div 
        onClick={handleEnterSite}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: '#000000',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10,
          cursor: 'pointer',
          transform: hasEntered ? 'translateY(-100%)' : 'translateY(0)',
          transition: 'transform 0.8s cubic-bezier(0.85, 0, 0.15, 1)',
        }}
      >
        <p 
          style={{
            color: '#666666',
            fontFamily: "'CyberSigil', sans-serif",
            fontSize: '1.1rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}
        >
          [ click to enter ]
        </p>
      </div>

      <div 
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          opacity: isMainContentVisible ? 1 : 0,
          transition: 'opacity 5s ease-in-out',
          textAlign: 'center',
          padding: '0 20px'
        }}
      >

        <div className="glitch-wrapper">
          <h1 
            className="glitch-text"
            style={{
              ...industrialChromeStyle,
              fontFamily: "'CyberSigil', sans-serif",
              fontSize: '7vw', 
              fontWeight: 'normal',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              marginBottom: '40px'
            }}
          >
            Nafis Zaman
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '35px', alignItems: 'center' }}>
          <a 
            href="https://github.com/terrafluxx" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#888888', fontSize: '2.2rem', transition: 'color 0.2s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#888888'}
          >
            <FaGithub />
          </a>

          <a 
            href="https://instagram.com/nafisx" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#888888', fontSize: '2.2rem', transition: 'color 0.2s' }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#888888'}
          >
            <FaInstagram />
          </a>

          <span style={{ color: '#444444', fontSize: '2.2rem', cursor: 'default' }}>
            <FaRegEnvelope />
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;