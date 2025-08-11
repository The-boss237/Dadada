import React, { useState } from 'react';

const flow = {
  start: {
    message: "👋 Bienvenue sur le chatbot SGABS. Dites-nous quel incident vous rencontrez en ce moment.",
    options: [
      { label: "📩 SMS non reçu", next: "selectFiliale", incident: "sms" },
      { label: "💸 Problème de virement", next: "selectFiliale", incident: "virement" },
      { label: "📉 Application lente", next: "selectFiliale", incident: "lenteur" }
    ]
  },
  selectFiliale: {
    message: "🧭 De quelle filiale s'agit-il ?",
    options: [
      { label: "SGCAM", next: "resolve" },
      { label: "SGCI", next: "resolve" },
      { label: "SGMADA", next: "resolve" },
      { label: "SGBF", next: "resolve" }
    ]
  }
};

const resolutions = {
  sms: [
    "Étape 1 : Connectez-vous à Postman.",
    "Étape 2 : Récupérez le numéro de téléphone et le client ID.",
    "Étape 3 : Vérifiez le type de contrat du client.",
    "Étape 4 : Vérifiez le dernier envoi via INFOBIP.",
  ],
  virement: [
    "Étape 1 : Accédez à l'application SGConnect.",
    "Étape 2 : Recherchez la transaction dans l'onglet 'Historique'.",
    "Étape 3 : Vérifiez l'état du virement dans le Core Banking.",
    "Étape 4 : En cas de doute, contactez le service Trésorerie.",
  ],
  lenteur: [
    "Étape 1 : Identifiez l'application concernée.",
    "Étape 2 : Vérifiez les logs dans Kibana.",
    "Étape 3 : Contrôlez l'utilisation mémoire sur les serveurs.",
    "Étape 4 : Ouvrez un ticket à l'équipe Infra si besoin.",
  ]
};

export default function SGABSChatbot() {
  const [step, setStep] = useState('start');
  const [incidentType, setIncidentType] = useState('');
  const [history, setHistory] = useState([]);

  const handleClick = (option) => {
    const next = option.next;
    if (step === 'start') {
      setIncidentType(option.incident);
    }
    setHistory([...history, { from: step, selected: option.label }]);
    setStep(next);
  };

  const renderResolution = () => {
    const resolutionSteps = resolutions[incidentType] || [];
    return (
      <div style={{ marginTop: '10px' }}>
        <div className="bot-message">✅ Voici la méthode de résolution :</div>
        {resolutionSteps.map((line, index) => (
          <div key={index} className="bot-message">🔹 {line}</div>
        ))}
      </div>
    );
  };

  const current = flow[step];

  return (
    <div className="chatbot" style={{ maxWidth: '600px', margin: '2rem auto', fontFamily: 'Arial' }}>
      <div className="chatbox" style={{ background: '#f7f7f7', padding: '20px', borderRadius: '10px' }}>
        {history.map((step, index) => (
          <div key={index}>
            <div style={{ background: '#e0e0e0', padding: '10px', borderRadius: '10px', margin: '5px 0' }}>
              {flow[step.from]?.message}
            </div>
            <div style={{ background: '#d1f4ff', padding: '10px', borderRadius: '10px', margin: '5px 0', textAlign: 'right' }}>
              {step.selected}
            </div>
          </div>
        ))}

        {step !== 'resolve' && (
          <>
            <div style={{ background: '#e0e0e0', padding: '10px', borderRadius: '10px', margin: '5px 0' }}>
              {current?.message}
            </div>
            <div className="options">
              {current.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleClick(option)}
                  style={{ margin: '5px', padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '8px' }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'resolve' && renderResolution()}
      </div>
    </div>
  );
}
