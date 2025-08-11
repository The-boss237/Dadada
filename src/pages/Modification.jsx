
import React, { useState } from 'react';
import { ChevronDown, Filter, Download, Info } from 'lucide-react';
import Layout from '../components/Layout';

const Modification = () => {
  const [entityFilter, setEntityFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const incidents = [
    {
      id: 'SGABS-313356',
      resume: 'CONNECT : Doublons sur frais v',
      filiale: 'SGSN',
      criticite: 'SIGNIFICATIF',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 17:51:00',
      zone: 'AFO',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313306',
      resume: 'Bourse en Ligne inaccessible p',
      filiale: 'SGCI',
      criticite: 'SIGNIFICATIF',
      application: 'CARTHAGO',
      dateIncident: '31/12/2024 12:21:00',
      zone: '',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'LIEN',
      pain: '0.00%',
      responsable: 'NGONO SYLVAIN'
    },
    {
      id: 'SGABS-313274',
      resume: 'Lenteur connexion Bourse en Li',
      filiale: 'SGCI',
      criticite: 'SIGNIFICATIF',
      application: 'CARTHAGO',
      dateIncident: '31/12/2024 10:37:00',
      zone: '',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'LIEN',
      pain: '0.00%',
      responsable: 'rakhi abdelhakim'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-313225',
      resume: 'SGMADA - Non réception OTP sur',
      filiale: 'SGMADA',
      criticite: 'MAJEURE',
      application: 'BANKUP ⚬ SGCONNECT',
      dateIncident: '31/12/2024 09:01:00',
      zone: 'AFCE',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'NON',
      pain: '0.00%',
      responsable: 'CHAFIKJ Zineb'
    },
    {
      id: 'SGABS-296492',
      resume: 'MT103 Transferts non émettés d',
      filiale: 'SGSN',
      criticite: 'SIGNIFICATIF',
      application: 'AMPLITUDE BANK',
      dateIncident: '31/07/2024 13:12:00',
      zone: 'AFO',
      etatJira: 'CLOS',
      tdc: 'NON',
      pm: 'LIEN',
      pain: '0.00%',
      responsable: 'Tarik Moumina'
    }
  ];

  const styles = {
    container: {
      padding: '20px',
      backgroundColor: '#f5f5f5',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif',
      width: '100%'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      overflow: 'hidden',
      width: '100%'
    },
    header: {
      padding: '16px',
      borderBottom: '1px solid #e5e5e5'
    },
    updateInfo: {
      fontSize: '12px',
      color: '#666',
      marginBottom: '8px'
    },
    title: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#333',
      margin: 0
    },
    infoBanner: {
      backgroundColor: '#e3f2fd',
      borderLeft: '4px solid #2196f3',
      padding: '12px 16px',
      margin: '16px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    infoText: {
      color: '#1976d2',
      fontSize: '14px',
      fontWeight: '500'
    },
    filters: {
      padding: '16px',
      borderBottom: '1px solid #e5e5e5'
    },
    filterGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '16px',
      marginBottom: '16px'
    },
    filterGroup: {
      display: 'flex',
      flexDirection: 'column'
    },
    label: {
      fontSize: '12px',
      fontWeight: '500',
      color: '#333',
      marginBottom: '4px'
    },
    select: {
      padding: '8px 12px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '14px',
      color: '#666',
      backgroundColor: 'white'
    },
    input: {
      padding: '8px 12px',
      border: '1px solid #ddd',
      borderRadius: '4px',
      fontSize: '14px'
    },
    buttonContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    filterButton: {
      backgroundColor: '#1976d2',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      borderRadius: '4px',
      fontSize: '14px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '4px'
    },
    excelButton: {
      backgroundColor: '#4caf50',
      color: 'white',
      border: 'none',
      padding: '8px 16px',
      borderRadius: '4px',
      fontSize: '14px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '4px'
    },
    totalText: {
      fontSize: '13px',
      color: '#666',
      marginLeft: '8px'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '12px',
      // minWidth: '2200px',
      tableLayout: 'fixed'
    },
    thead: {
      backgroundColor: '#dd0808ff',
      color: 'white'
    },
    td: {
      padding: '12px 20px', // ✅ nouveau : plus d'espace vertical et horizontal
      borderBottom: '1px solid #eee',
      fontSize: '13px',
      lineHeight: '1.6' // ✅ meilleur espacement ligne
   },
  th: {
    padding: '14px 20px', // ✅ idem pour les en-têtes
    textAlign: 'left',
    fontWeight: '600',
    fontSize: '12px',
    lineHeight: '1.6',
    borderBottom: '1px solid #ddd'
   },
    tdEven: {
      backgroundColor: '#fafafa'
    },
    link: {
      color: '#1976d2',
      textDecoration: 'none',
      fontWeight: '500'
    },
    badge: {
      padding: '2px 8px',
      borderRadius: '12px',
      fontSize: '10px',
      fontWeight: '600',
      textTransform: 'uppercase'
    },
    significatifBadge: {
      backgroundColor: '#e3f2fd',
      color: '#1976d2'
    },
    majeureBadge: {
      backgroundColor: '#fff3e0',
      color: '#f57c00'
    },
    closBadge: {
      backgroundColor: '#e8f5e8',
      color: '#2e7d32'
    },
    resoluBadge: {
      backgroundColor: '#e3f2fd',
      color: '#1976d2'
    },
    nonText: {
      color: '#d32f2f',
      fontWeight: '600'
    },
    lienText: {
      color: '#1976d2',
      fontWeight: '600',
      textDecoration: 'underline'
    },
    ouiText: {
      color: '#2e7d32',
      fontWeight: '600'
    },
    pmButton: {
      backgroundColor: '#000000ff',
      color: 'white',
      border: 'none',
      padding: '4px 10px',
      borderRadius: '4px',
      fontSize: '10px',
      fontWeight: 'bold'
    },
    paButton: {
      backgroundColor: '#fad503ff',
      color: 'white',
      border: 'none',
      padding: '4px 10px',
      borderRadius: '4px',
      fontSize: '10px',
      fontWeight: 'bold'
    },
    majButton: {
      backgroundColor: '#02b81bff',
      color: 'white',
      border: 'none',
      padding: '4px 10px',
      borderRadius: '4px',
      fontSize: '10px',
      fontWeight: 'bold'
    }
  };

  const getCriticalityStyle = (criticite) => {
    switch (criticite) {
      case 'MAJEURE':
        return { ...styles.badge, ...styles.majeureBadge };
      case 'SIGNIFICATIF':
        return { ...styles.badge, ...styles.significatifBadge };
      default:
        return styles.badge;
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'CLOS':
        return { ...styles.badge, ...styles.closBadge };
      case 'RESOLU':
        return { ...styles.badge, ...styles.resoluBadge };
      default:
        return styles.badge;
    }
  };

  const getTdcPmStyle = (value) => {
    switch (value) {
      case 'NON':
        return styles.nonText;
      case 'LIEN':
        return styles.lienText;
      case 'OUI':
        return styles.ouiText;
      default:
        return {};
    }
  };

  return (
    <Layout>
    <div style={{...styles.container, margin: 0, padding: '20px', boxSizing: 'border-box'}}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.updateInfo}>
            Dernier mise à jour : Date d'import le 27/02/2025 à 16:00 avec un totals de 6 incidents ajoutés et 2 incidents requalifiés
          </div>
          <h2 style={styles.title}>Tableau des incidents JIRA</h2>
        </div>

        {/* Info banner */}
        <div style={styles.infoBanner}>
          <Info size={16} color="#1976d2" />
          <span style={styles.infoText}>Consulter les incidents de Supervision</span>
        </div>

        {/* Filters */}
        <div style={styles.filters}>
          <div style={styles.filterGrid}>
            <div style={styles.filterGroup}>
              <label style={styles.label}>Entité</label>
              <select 
                style={styles.select}
                value={entityFilter}
                onChange={(e) => setEntityFilter(e.target.value)}
              >
                <option>Veuillez sélectionner une option</option>
              </select>
            </div>
            <div style={styles.filterGroup}>
              <label style={styles.label}>Date de début</label>
              <input 
                type="text" 
                placeholder="jj/mm/aaaa"
                style={styles.input}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div style={styles.filterGroup}>
              <label style={styles.label}>Date de fin</label>
              <input 
                type="text" 
                placeholder="jj/mm/aaaa"
                style={styles.input}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
          
          <div style={styles.buttonContainer}>
            <button style={styles.filterButton}>
              <Filter size={14} />
              Filtrer
            </button>
            <button style={styles.excelButton}>
              <Download size={14} />
              Excel (')
            </button>
            <span style={styles.totalText}>Total des incidents : 387</span>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto', width: '100%', maxWidth: '100vw', padding: '16px', overflowY: 'auto', maxHeight: '600px' }}>
          <table style={styles.table}>
            <thead style={styles.thead}>
              <tr>
                <th style={styles.th}>JIRASUPERVISION</th>
                <th style={styles.th}>RESUME</th>
                <th style={styles.th}>FILIALE</th>
                <th style={styles.th}>P (0+2)</th>
                <th style={styles.th}>Criticité</th>
                <th style={styles.th}>Application</th>
                <th style={styles.th}>DATE INCIDENT</th>
                <th style={styles.th}>ZONE</th>
                <th style={styles.th}>Etat JIRA</th>
                <th style={styles.th}>TDC</th>
                <th style={styles.th}>PM</th>
                <th style={styles.th}>PAIN</th>
                <th style={styles.th}>Responsable</th>
                <th style={styles.th}></th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((incident, index) => (
                <tr key={incident.id}>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    <a href="#" style={styles.link}>{incident.id}</a>
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    {incident.resume}
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}), fontWeight: '600' }}>
                    {incident.filiale}
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    P2
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    <span style={getCriticalityStyle(incident.criticite)}>
                      {incident.criticite}
                    </span>
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    {incident.application}
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    {incident.dateIncident}
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}), fontWeight: '600' }}>
                    {incident.zone}
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    <span style={getStatusStyle(incident.etatJira)}>
                      {incident.etatJira}
                    </span>
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    <span style={getTdcPmStyle(incident.tdc)}>{incident.tdc}</span>
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    <span style={getTdcPmStyle(incident.pm)}>{incident.pm}</span>
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    {incident.pain}
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    {incident.responsable}
                  </td>
                  <td style={{ ...styles.td, ...(index % 2 === 1 ? styles.tdEven : {}) }}>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '6px' }}>
                        <button style={styles.pmButton}>PA</button>
                        <button style={styles.paButton}>PA</button>
                        <button style={styles.majButton}>MAJ</button>
                    </div>
                    </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </Layout>
  );
};

export default Modification;
