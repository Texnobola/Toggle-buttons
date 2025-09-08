import React from 'react';
import './App.css';

import logo from './logo.png';
import pixel from './Pixel.png';
import animation from './Animation.png';

function App() {
  function toggleTheme() {
    document.body.classList.toggle('dark-theme');
  }
  const [lang, setLang] = React.useState('ENG');

  const uzText = {
    title: "Shoxrux mitti",
    desc: "Maymun"
  };

  const engText = {
    title: "Welcome to React",
    desc: "This is a simple React application with a navigation bar."
  };

  const text = lang === 'UZ' ? uzText : engText;

  return (
    <div className="App">
      <div className='navbar'>
        <img className='logo' src={logo} alt="Logo" />
        <img className='logotext_image' src={pixel} alt="Pixel" />
        <img className='logotext_image' src={animation} alt="animation" />
        <div className='day_and_night'>
          <button onClick={toggleTheme} className='toggle_button'>🔄</button>
        </div>
        <div className='translate' onClick={() => setLang('UZ')}>UZ</div>
        <div className='translate2' onClick={() => setLang('ENG')}>ENG</div>
      </div>
      <div className='content'>
        <h1>{text.title}</h1>
        <p>{text.desc}</p>
      </div>
    </div>
  );
}

export default App;
