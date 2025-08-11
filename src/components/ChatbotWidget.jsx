// src/components/ChatbotWidget.jsx
import React, { useState } from 'react';
import StaticChatbot from './Chatbot';
import { MessageCircle } from 'lucide-react'; // Icône de bulle (optionnel, à installer)

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Bouton flottant en bas à droite */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          backgroundColor: '#007bff',
          color: '#fff',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 9999,
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
        }}
        title="Chat avec nous"
      >
        <MessageCircle size={28} />
      </div>

      {/* Fenêtre de chatbot */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '90px',
            right: '20px',
            width: '350px',
            maxHeight: '500px',
            backgroundColor: '#fff',
            borderRadius: '10px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
            zIndex: 9999,
            overflowY: 'auto',
          }}
        >
          <StaticChatbot />
        </div>
      )}
    </div>
  );
}
