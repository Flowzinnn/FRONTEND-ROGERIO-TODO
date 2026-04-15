import './Environment.css';
import boingSound from '../assets/2-5-mola-boing.mp3';

const Environment = ({ isDarkMode, toggleTheme }) => {
  const handleSunClick = () => {
    const audio = new Audio(boingSound);
    audio.play();
    toggleTheme();
  };

  return (
    <div className="environment-container">
      <div 
        className={`celestial-body sun ${isDarkMode ? 'hidden' : 'visible'}`}
        onClick={handleSunClick}
        title="Alternar para Modo Escuro"
      >
        <div className="sun-inner"></div>
      </div>
      <div 
        className={`celestial-body moon ${isDarkMode ? 'visible' : 'hidden'}`}
        onClick={toggleTheme}
        title="Alternar para Modo Claro"
      >
        <div className="moon-inner"></div>
      </div>
      <div className="cloud cloud-1"></div>
      <div className="cloud cloud-2"></div>
      <div className="cloud cloud-3"></div>
      <div className="cloud cloud-4"></div>
      <div className="cloud cloud-5"></div>
      <div className="cloud cloud-6"></div>
    </div>
  );
};

export default Environment;
