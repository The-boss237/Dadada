import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dashboard from './components/Dashboard'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DashboardAFC from './pages/DashboardAFC'
import ADI from './pages/ADI';
import POSTMORTEM from './pages/POSTMORTEM';
import Consultation from './pages/consultation';
import Suivie from './pages/Suivie';
import Modification from './pages/Modification';

// ✅ Importation du chatbot statique
import StaticChatbot from './components/Chatbot';
import ChatbotWidget from './components/ChatbotWidget';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />}>
          <Route index element={<Home />} />
          <Route path="afs" element={<DashboardAFC />} />
          <Route path="adi" element={<ADI />} />
          <Route path="postmortem" element={<POSTMORTEM />} />
          <Route path="consultation" element={<Consultation />} />
          <Route path="suivie" element={<Suivie />} />
          <Route path="modification" element={<Modification />} />
          <Route path="chatbot" element={<StaticChatbot />} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Route>
      </Routes>

      {/* ✅ Icône de chat toujours visible */}
      <ChatbotWidget />
    </BrowserRouter>
  );
}
export default App;
