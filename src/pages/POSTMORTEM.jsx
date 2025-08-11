import React from 'react'
import { Building, BarChart2, Globe } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ReactCountryFlag from 'react-country-flag';
import { useState } from "react";

function PMTDC() {

    const statsData = [
        
        { number: 19, label: 'PM au niveau GA', etablis: 6, Taux_progression: 7, color: 'primary' },
        { number: 0, label: 'PM au niveau TDC',  etablis: 10, Taux_progression: 19, color: 'secondary' },
        { number: 387, label: 'Total Action définits', Action_fermés: 149, Taux_progression: 230, color: 'warning' },

    ];

    const entiteData = [
  {
    entite: 'BL_Etranger_Cash_Management(BL-ECM)',
    total: 155,
    ga: 0,
    gaProgress: 0,
    tdc: 0,
    tdcProgress: 0,
  },
  {
    entite: 'BL Monétique (BL-MO)',
    total: 76,
    ga: 1,
    gaProgress: 0,
    tdc: 0,
    tdcProgress: 0,
  },
  {
    entite: 'BL Engagement et Risques (BL-ER)',
    total: 57,
    ga: 8,
    gaProgress: 14.04,
    tdc: 18,
    tdcProgress: 31.58,
  },
  {
    entite: 'Referentiel et Maintenance CBS (RM-CMS)',
    total: 52,
    ga: 0,
    gaProgress: 0,
    tdc: 0,
    tdcProgress: 0,
  },
  {
    entite: 'BL Canaux et Conformité (BL-CC)',
    total: 47,
    ga: 1,
    gaProgress: 0,
    tdc: 1,
    tdcProgress: 2,
},
];
    const applicationsData = [
    { rank: 1, app: 'AMPLITUDE', incidents: 91, percentage: '24.01%' },
    { rank: 2, app: 'CARTHAGO', incidents: 55, percentage: '14.51%' },
    { rank: 3, app: 'OCRE (OCTROI DE CREDIT)', incidents: 52, percentage: '13.72%' },
    { rank: 4, app: 'BANKUP 💎 SGCONNECT', incidents: 33, percentage: '8.71%' },
    { rank: 5, app: 'GED / DOCUBASE', incidents: 30, percentage: '7.92%' },
    { rank: 6, app: 'BANKUP 💎 SGCONNECT', incidents: 28, percentage: '7.39%' },
    { rank: 7, app: 'IBOS 💠 MARKET', incidents: 22, percentage: '5.80%' },
    { rank: 8, app: 'NEXTGEN - MYBUSINESS', incidents: 21, percentage: '5.54%' },
    { rank: 9, app: 'IBE - SOGECASHNET', incidents: 16, percentage: '4.22%' },
    { rank: 10, app: 'APP 10', incidents: 15, percentage: '3.90%' },
    { rank: 11, app: 'APP 11', incidents: 14, percentage: '3.50%' },
    { rank: 12, app: 'APP 12', incidents: 13, percentage: '3.10%' },
    { rank: 13, app: 'APP 13', incidents: 12, percentage: '2.80%' },
    { rank: 14, app: 'APP 14', incidents: 11, percentage: '2.60%' },
    { rank: 15, app: 'APP 15', incidents: 10, percentage: '2.30%' },
    { rank: 16, app: 'APP 16', incidents: 9, percentage: '2.00%' },
    { rank: 17, app: 'APP 17', incidents: 8, percentage: '1.80%' },
    { rank: 18, app: 'APP 18', incidents: 7, percentage: '1.60%' },
    { rank: 19, app: 'APP 19', incidents: 6, percentage: '1.40%' },
    { rank: 20, app: 'APP 20', incidents: 5, percentage: '1.20%' },
];


    const componentsData = [
        { rank: 1, component: '', incidents: 122, percentage: '32.19%' },
        { rank: 2, component: 'CARTHAGO', incidents: 37, percentage: '9.76%' },
        { rank: 3, component: 'IBOS 💠 MARKET', incidents: 23, percentage: '6.07%' },
        { rank: 4, component: 'NEXTGEN - MYBUSINESS', incidents: 14, percentage: '3.69%' },
        { rank: 5, component: 'AMPLITUDE BANK', incidents: 11, percentage: '2.90%' },
        { rank: 6, component: 'OCRE', incidents: 10, percentage: '2.64%' },
        { rank: 7, component: 'File System', incidents: 10, percentage: '2.64%' },
        { rank: 8, component: 'Powercard', incidents: 9, percentage: '2.37%' },
        { rank: 9, component: 'IBE - SOGECASHNET', incidents: 9, percentage: '2.37%' },
        { rank: 6, component: 'OCRE', incidents: 10, percentage: '2.64%' },
        { rank: 7, component: 'File System', incidents: 10, percentage: '2.64%' },
        { rank: 8, component: 'Powercard', incidents: 9, percentage: '2.37%' },
        { rank: 9, component: 'IBE - SOGECASHNET', incidents: 9, percentage: '2.37%' },
        
    ];

    const zoneData = [
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
         { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },
        { rank: 1, zone: 'AFO', incidents: 242, percentage: '63.85%' },

    ];

    const subsidiaryData = [
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
        { rank: 1, subsidiary: 'SGBF', country: 'BURKINA FASO', incidents: 15, percentage: '46.88%' },
    ];
    
    const lastIncidents = [
        { entité: 'BL_Etranger', app: 'AMPLITUDE BANK', criticity: 'MAJEUR', state: 'EN COURS', filiale: 'SGABSA' },
        { entité: 'SGABS-320248', app: 'AMPLITUDE BANK', criticity: 'SIGNIFICATIF', state: 'EN COURS', filiale: 'SGBCI' },
        { ref: 'SGABS-320208', app: 'BANKUP 💎 SGCONNECT', criticity: 'MAJEUR', state: 'EN COURS', filiale: 'SGBCI' },
        { ref: 'SGABS-320156', app: 'AMPLITUDE BANK', criticity: 'SIGNIFICATIF', state: 'EN COURS', filiale: 'SGBCI' },
        { ref: 'SGABS-319950', app: 'IBOS 💠 MARKET', criticity: 'MAJEUR', state: 'EN COURS', filiale: 'SGBCI' },
        { ref: 'SGABS-319891', app: 'OCRE (OCTROI DE CREDIT)', criticity: 'SIGNIFICATIF', state: 'EN COURS', filiale: 'SGBCI' },
        { ref: 'SGABS-319844', app: 'IBOS 💠 MARKET', criticity: 'SIGNIFICATIF', state: 'EN COURS', filiale: 'NIGER' },
         { ref: 'SGABS-320208', app: 'BANKUP 💎 SGCONNECT', criticity: 'MAJEUR', state: 'EN COURS', filiale: 'SGBCI' },
        { ref: 'SGABS-320156', app: 'AMPLITUDE BANK', criticity: 'SIGNIFICATIF', state: 'EN COURS', filiale: 'SGBCI' },
        { ref: 'SGABS-319950', app: 'IBOS 💠 MARKET', criticity: 'MAJEUR', state: 'EN COURS', filiale: 'SGBCI' },
        { ref: 'SGABS-319891', app: 'OCRE (OCTROI DE CREDIT)', criticity: 'SIGNIFICATIF', state: 'EN COURS', filiale: 'SGBCI' },
        { ref: 'SGABS-319844', app: 'IBOS 💠 MARKET', criticity: 'SIGNIFICATIF', state: 'EN COURS', filiale: 'NIGER' },

    ]; 
    
        const statsRows = [
    statsData.slice(0, 3),  // 4 premiers
    statsData.slice(3, 7),  // 4 suivants
    statsData.slice(7, 11), // 3 derniers
    ];

    const [showFilter, setShowFilter] = useState(false);
    return (
<Layout>
          <div className="d-flex flex-column" style={{ height: '100vh' }}>
      <div className="mb-4 d-flex gap-2">
        <button className="btn btn-success" onClick={() => setShowFilter(true)}>
          Faire un filtre
        </button>
        <button className="btn btn-secondary" onClick={() => setShowFilter(false)}>
          Initialiser
        </button>
      </div>

      {showFilter && (
        <div className="card p-4 mb-4">
          <div className="row g-3">
            <div className="col-md-3">
              <label>Date de début</label>
              <input type="date" className="form-control" />
            </div>
            <div className="col-md-3">
              <label>Date de fin</label>
              <input type="date" className="form-control" />
            </div>
            <div className="col-md-3">
              <label>Business Lines</label>
              <select className="form-select">
                <option>Toutes</option>
                <option>Line 1</option>
                <option>Line 2</option>
              </select>
            </div>
            <div className="col-md-3">
              <label>Criticité</label>
              <select className="form-select">
                <option>Toutes</option>
                <option>Majeur</option>
                <option>Significatif</option>
              </select>
            </div>
          </div>
        </div>
      )}
    <div className="flex-grow-1 d-flex flex-column">
        {/* Header */}
        <div className="bg-white border-bottom p-3 " >
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <p className="mb-0 " style={{ fontSize: '14px', color: '#E60028' }}>Dernier mise à jour :</p>
                        <p className="mb-0" style={{ fontSize: '14px' }}>Date d'import : Le 27/02/2025 à 16:00 avec un totals de 6 incidents ajoutés et 2 incidents requalifiés</p>
                    </div>
                    <div className="text-muted" style={{ fontSize: '12px' }}>
                        20°C<br />
                        Casablanca
                    </div>
                </div>
            </div>

                        <div className="p-4 flex-grow-1 sidebar-scroll">
                    {statsRows.map((row, rowIndex) => (
                        <div className={`row g-3 mb-4 ${rowIndex === 2 ? 'justify-content-center' : ''}`} key={rowIndex}>
                        {row.map((stat, index) => {
                            const isTotal = stat.label?.toLowerCase().includes('total');
                            const cardStyle = isTotal
                            ? {
                                background: 'linear-gradient(185deg, #E60028 20%,rgb(0, 0, 0) 100%)',
                                color: '#fff',
                                }
                            : {};

        return (
          <div key={index} className="col-sm-6 col-md-3">
            <div className="card h-100 border-0" style={cardStyle}>
              <div className="card-body d-flex flex-column align-items-center justify-content-center text-center p-4">
                {stat.iso ? (
                  <ReactCountryFlag
                    countryCode={stat.iso}
                    svg
                    style={{
                      width: '70px',
                      height: '46px',
                      borderRadius: '8px',
                      objectFit: 'cover',
                      marginBottom: '12px',
                    }}
                    title={stat.label}
                  />
                ) : (
                  <>
                    {stat.label?.toLowerCase().includes('total') ? (
                      <BarChart2 size={48} style={{ marginBottom: '12px' }} />
                    ) : (
                      <Building size={48} style={{ marginBottom: '12px' }} />
                    )}
                  </>
                )}

               <h2 className="fw-bold mb-1" style={{ fontSize: '1.75rem' }}>{stat.number}</h2>
                    <p className="mb-2" style={{ fontSize: '20px', opacity: 1 }}>
                    <strong>{stat.label}</strong>
                    </p>
                    <div className="d-flex justify-content-center gap-3" style={{ fontSize: '12px' }}>
                    {stat.label.includes("Total") ? (
                        <>
                        <span>● Taux progression: {stat.Taux_progression}</span>
                        <span>● Action_fermés: {stat.Action_fermés}</span>
                        </>
                    ) : (
                        <>
                        <span>● Etablis: {stat.etablis}</span>
                        <span>● Taux progression: {stat.Taux_progression}</span>
                        </>
                    )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
    ))}

                {/* Tables Section */}
                <div className="row g-4">
                    {/* Applications impactées */}
                    <div className="col-md-6">
                        <div className="card">
                            <div className="card-header text-white" style={{ background: '#E60028' }} >
                                <h6 className="mb-0">Les applications impactées</h6>
                            </div>
                            <div className="card-body p-0">
                           <div className="table-responsive" style={{ maxHeight: '270px', overflowY: 'auto' }}>
                                <table className="table table-sm mb-0">
                                    <thead className="table-light">
                                        <tr style={{ fontSize: '12px' }}>
                                            <th>#</th>
                                            <th>Application</th>
                                            <th>Nombre total d'incidents</th>
                                            <th>Pourcentage</th>
                                            <th>Progression</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {applicationsData.map((app, index) => (
                                            <tr key={index} style={{ fontSize: '12px' }}>
                                                <td>{app.rank}</td>
                                                <td>{app.app}</td>
                                                <td>{app.incidents}</td>
                                                <td>{app.percentage}</td>
                                                <td>
                                                    <div className="progress" style={{ height: '8px', width: '60px' }}>
                                                        <div className="progress-bar bg-primary" style={{ width: app.percentage }}></div>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        </div>
                    </div>

                    {/* Incidents par Composant */}
                    <div className="col-md-6">
                        <div className="card">
                            <div className="card-header text-white" style={{ background: '#111111' }} >
                                <h6 className="mb-0">Incidents par Composant/Service Impacté</h6>
                            </div>
                            <div className="card-body p-0">
                                <div className="table-responsive" style={{ maxHeight: '270px', overflowY: 'auto' }}>
                                    <table className="table table-sm mb-0">
                                        <thead className="table-light">
                                            <tr style={{ fontSize: '12px' }}>
                                                <th>#</th>
                                                <th>Composant</th>
                                                <th>Nombre total d'incidents</th>
                                                <th>Pourcentage</th>
                                                <th>Progression</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {componentsData.map((comp, index) => (
                                                <tr key={index} style={{ fontSize: '12px' }}>
                                                    <td>{comp.rank}</td>
                                                    <td>{comp.component}</td>
                                                    <td>{comp.incidents}</td>
                                                    <td>{comp.percentage}</td>
                                                    <td>
                                                        <div className="progress" style={{ height: '8px', width: '60px' }}>
                                                            <div className="progress-bar bg-primary" style={{ width: comp.percentage }}></div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Liste des incidents par zone */}
                    <div className="col-md-6">
                        <div className="card">
                            <div className="card-header text-white" style={{ background: '#111111' }} >
                                <h6 className="mb-0">Liste des incidents par zone</h6>
                            </div>
                            <div className="card-body p-0">
                                <div className="table-responsive" style={{ maxHeight: '270px', overflowY: 'auto' }}>
                                    <table className="table table-sm mb-0">
                                        <thead className="table-light">
                                            <tr style={{ fontSize: '12px' }}>
                                                <th>#</th>
                                                <th>Zone</th>
                                                <th>Nombre total d'incidents</th>
                                                <th>Pourcentage</th>
                                                <th>Progression</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {zoneData.map((zone, index) => (
                                                <tr key={index} style={{ fontSize: '12px' }}>
                                                    <td>{zone.rank}</td>
                                                    <td>{zone.zone}</td>
                                                    <td>{zone.incidents}</td>
                                                    <td>{zone.percentage}</td>
                                                    <td>
                                                        <div className="progress" style={{ height: '8px', width: '60px' }}>
                                                            <div className="progress-bar bg-primary" style={{ width: zone.percentage }}></div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Liste des incidents des Filiales */}
                    <div className="col-md-6">
                        <div className="card">
                            <div className="card-header text-white" style={{ background: '#E60028' }} >
                                <h6 className="mb-0">Liste des incidents des Filiales Cédées</h6>
                            </div>
                            <div className="card-body p-0">
                                <div className="table-responsive" style={{ maxHeight: '270px', overflowY: 'auto' }}>
                                    <table className="table table-sm mb-0">
                                        <thead className="table-light">
                                            <tr style={{ fontSize: '12px' }}>
                                                <th>#</th>
                                                <th>Filiale</th>
                                                <th>Pays</th>
                                                <th>Nombre d'incidents</th>
                                                <th>Pourcentage</th>
                                                <th>Progression</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {subsidiaryData.map((sub, index) => (
                                                <tr key={index} style={{ fontSize: '12px' }}>
                                                    <td>{sub.rank}</td>
                                                    <td>{sub.subsidiary}</td>
                                                    <td>{sub.country}</td>
                                                    <td>{sub.incidents}</td>
                                                    <td>{sub.percentage}</td>
                                                    <td>
                                                        <div className="progress" style={{ height: '8px', width: '60px' }}>
                                                            <div className="progress-bar bg-primary" style={{ width: sub.percentage }}></div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    

                    <div className="col-12">
                        <div className="card">
                            <div className="card-header text-white" style={{ background: '#111111' }}>
                            <h6 className="mb-0">Les derniers incidents Critique et leurs États</h6>
                            </div>
                            <div className="card-body p-0">
                            <div className="table-responsive" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                <table className="table table-sm mb-0">
                                <thead className="table-light">
                                    <tr style={{ fontSize: '12px' }}>
                                    <th>Référence</th>
                                    <th>Application</th>
                                    <th>Criticité</th>
                                    <th>État</th>
                                    <th>Filiale</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {lastIncidents.map((item, index) => (
                                    <tr key={index} style={{ fontSize: '12px' }}>
                                        <td>{item.entité}</td>
                                        <td>{item.app}</td>
                                        <td>
                                        <span className={`badge ${item.criticity === 'MAJEUR' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                                            {item.criticity}
                                        </span>
                                        </td>
                                        <td>
                                        <span className="badge bg-success">{item.state}</span>
                                        </td>
                                        <td>{item.filiale}</td>
                                    </tr>
                                    ))}
                                </tbody>
                                </table>
                            </div>
                            </div>
                        </div>
                        </div>
                </div>
            </div></div>
        </div></Layout>);
}

export default PMTDC