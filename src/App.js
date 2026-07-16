import React, { useState } from 'react';
import Header from './components/Header/Header'
import Home from './components/Home/Home'
import WhoUs from './components/who us/who_us'
import Print from './components/Printing/print';
import Contact from './components/contact/contact';
import Social from './components/social media/social_media';
import './App.css';
import './components/responsive.css';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home setCurrentView={setCurrentView} />;
      case 'who_us':
        return <WhoUs setCurrentView={setCurrentView} />;
      case 'print':
        return <Print setCurrentView={setCurrentView} />;
      case 'contact':
        return <Contact />;
      case 'social':
        return <Social setCurrentView={setCurrentView} />;
      default:
        return <Home setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="App">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      {renderView()}
    </div>
  );
}

export default App;