import React, { useEffect, useRef, useState } from 'react';
import './App.css';

function App() {
  const videoRef = useRef(null);
  const [videoEnded, setVideoEnded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [stickFigureHovered, setStickFigureHovered] = useState(false);
  const [cloudImage, setCloudImage] = useState("/KoutnAssets/ttmCloud1.png");
  const [buttonHovered, setButtonHovered] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    video.play();
    video.playbackRate = 1.5;

    const handleVideoEnd = () => {
      video.pause();
      video.currentTime = video.duration;
      setVideoEnded(true);
    };

    video.addEventListener('ended', handleVideoEnd);

    return () => {
      video.removeEventListener('ended', handleVideoEnd);
    };
  }, []);

  return (
    <div className="App">
      {/* Video Background */}
      <video ref={videoRef} className="video-background" src="/KoutnAssets/file.mp4" muted playsInline />

      {/* Main Content Overlay */}
      {videoEnded && (
        <div className="content-overlay">
          {/* Event Card */}
          <div 
            className="event-card"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <img 
              src={hovered ? "/KoutnAssets/ttmEventIdCard1.png" : "/KoutnAssets/ttmEventIdCard2.png"} 
              alt="Event Card" 
              className="event-image" 
            />
          </div>
        </div>
      )}
      {videoEnded && (
        <div 
          className="stick-figure-container"
        >
          <div 
            className="stick-figure-hover-area"
            onMouseEnter={() => setStickFigureHovered(true)}
            onMouseLeave={() => setStickFigureHovered(false)}
          />
          <img 
            src={stickFigureHovered ? "/KoutnAssets/ttmStickFigure1.png" : "/KoutnAssets/ttmStickFigure2.png"} 
            alt="Stick Figure" 
            className="stick-figure-image"
          />
        </div>
      )}
      {videoEnded && (
        <div className="cloud-container" style={{ position: 'absolute', top: 0, right: 0 }}>
          <img 
            src={cloudImage} 
            alt="Cloud" 
            className="cloud-image"
            onMouseEnter={() => setCloudImage("/KoutnAssets/ttmCloud1.png")}
            onMouseLeave={() => setCloudImage("/KoutnAssets/ttmCloud1.png")}
            onClick={() => setCloudImage("/KoutnAssets/ttmCloudLightning1.png")}
          />
        </div>
      )}
      {videoEnded && (
        <div className="button-container" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 10 }}>
          <button 
            className="custom-button"
            onMouseEnter={() => setButtonHovered(true)}
            onMouseLeave={() => setButtonHovered(false)}
            style={{
              backgroundImage: buttonHovered ? "url('/KoutnAssets/ttm1.jpg')" : 'none',
              backgroundSize: buttonHovered ? '225%' : 'cover',
              backgroundPosition: 'center',
              width: '20vw',
              height: '15vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              whiteSpace: 'nowrap'
            }}
          >
            {buttonHovered ? '' : 'Talk to me'}
          </button>
        </div>
      )}
    </div>
  );
}

export default App;

