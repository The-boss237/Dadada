import React from 'react'
import { Building, BarChart2, Globe } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ReactCountryFlag from 'react-country-flag';
import { useState } from "react";
import Layout from "../components/Layout";

function Suivie() {

    const applicationsData = [
    { rank: 1, entite: 'BL Canaux et COnformite(BL-CC)', total: 91, rest: '24', etat: '0' },
    { rank: 2, entite: 'CARTHAGO', total: 55, rest: '14', etat: '0' },
    { rank: 3, entite: 'OCRE (OCTROI DE CREDIT)', total: 52, rest: '13', etat: '0' },
    { rank: 4, entite: 'BANKUP 💎 SGCONNECT', total: 33, rest: '8', etat: '0' },
    { rank: 5, entite: 'GED / DOCUBASE', total: 30, rest: '7', etat: '0' },
    { rank: 6, entite: 'BANKUP 💎 SGCONNECT', total: 28, rest: '39', etat: '0' },
    { rank: 7, entite: 'AMPLITUDE BANK', total: 27, rest: '11', etat: '0' },
    { rank: 8, entite: 'IBOS 💠 MARKET', total: 25, rest: '6', etat: '0' },
    { rank: 9, entite: 'NEXTGEN - MYBUSINESS', total: 20, rest: '5', etat: '0' },
    { rank: 10, entite: 'OCRE', total: 19, rest: '5', etat: '0' },
    { rank: 11, entite: 'File System', total: 18, rest: '4', etat: '0' },
    { rank: 12, entite: 'Powercard', total: 17, rest: '48', etat: '0' },
    { rank: 13, entite: 'IBE - SOGECASHNET', total: 16, rest: '4', etat: '0' },
];


    const componentsData = [
        { rank: 2, entite: 'CARTHAGO', total: 37},
        { rank: 3, entite: 'IBOS 💠 MARKET', total: 23 },
        { rank: 4, entite: 'NEXTGEN - MYBUSINESS', total: 14 },
        { rank: 5, entite: 'AMPLITUDE BANK', total: 11 },
        { rank: 6, entite: 'OCRE', total: 10 },
        { rank: 7, entite: 'File System', total: 10 },
        { rank: 8, entite: 'Powercard', total: 9 },
        { rank: 9, entite: 'IBE - SOGECASHNET', total: 9 },
        { rank: 6, entite: 'OCRE', total: 10 },
        { rank: 7, entite: 'File System', total: 10 },
        { rank: 8, entite: 'Powercard', total: 9 },
        { rank: 9, entite: 'IBE - SOGECASHNET', total: 9 },

    ];

    
    const lastIncidents = [
        { rank: 1, resp: 'Amadou Traoré', total: '60'},
        { rank: 2, resp: 'AMPLITUDE BANK', total: '52'},
        { rank: 3, resp: 'IBOS 💠 MARKET', total: '48'},
        { rank: 4, resp: 'OCRE (OCTROI DE CREDIT)', total: '45'},
        { rank: 5, resp: 'BANKUP 💎 SGCONNECT', total: '40'},
        { rank: 6, resp: 'GED / DOCUBASE', total: '35'},
        { rank: 7, resp: 'File System', total: '30'},
        { rank: 8, resp: 'Powercard', total: '25'},
        { rank: 9, resp: 'IBE - SOGECASHNET', total: '20'},
        { rank: 10, resp: 'OCRE', total: '15'},
        { rank: 11, resp: 'NEXTGEN - MYBUSINESS', total: '10'},
        { rank: 12, resp: 'IBOS 💠 MARKET', total: '5'}
    ];
    

    
    return (

        <Layout>
      <div className="d-flex flex-column" style={{ minHeight: '100vh', padding: '24px', boxSizing: 'border-box' }}>
       <div className="flex-grow-1 d-flex flex-column" style={{ width: '100%', maxWidth: '100vw', padding: '0 16px', boxSizing: 'border-box' }}>

            {/* Header */}
            <div className="bg-white border-bottom p-4 " style={{ padding: '24px' }}>
                <div className="d-flex justify-content-between align-items-center" >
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

                     

                {/* Tables Section */}
                <div className="row gx-4 gy-4" style={{ gap: '0 24px', paddingTop: '24px' }}>
                    {/* Applications impactées */}
                    <div className="col-md-6" style={{ flex: 1, minWidth: '0' }}>
                        <div className="card">
                            <div className="card-header text-white" style={{ background: '#E60028' }} >
                                <h6 className="mb-0">Les incidents à modifier</h6>
                            </div>
                            <div className="card-body p-0">
                           <div className="table-responsive" style={{ maxHeight: '270px', overflowY: 'auto' }}>
                                <table className="table table-sm mb-0 " style={{ width: '100%' }}>
                                    <thead className="table-light" style={{ width: '100%' }}>
                                        <tr style={{ fontSize: '12px' }}>
                                            <th>#</th>
                                            <th>Entité</th>
                                            <th>Total</th>
                                            <th>Reste à modifier</th>
                                            <th>Etat Jira EN COUR</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {applicationsData.map((app, index) => (
                                            <tr key={index} style={{ fontSize: '12px' }}>
                                                <td>{app.rank}</td>
                                                <td>{app.entite}</td>
                                                <td>{app.total}</td>
                                                <td>{app.rest}</td>
                                                <td>{app.etat}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        </div>
                    </div>

                    {/* Incidents par Composant */}
                    <div className="col-md-6" style={{ flex: 1, minWidth: '0' }}>
                        <div className="card">
                            <div className="card-header text-white" style={{ background: '#111111' }} >
                                <h6 className="mb-0">Incidents requalifiés sur Jira P0-P2</h6>
                            </div>
                            <div className="card-body p-0">
                                <div className="table-responsive" style={{ maxHeight: '270px', overflowY: 'auto' }}>
                                    <table className="table table-sm mb-0" style={{ width: '100%' }}>
                                        <thead className="table-light">
                                            <tr style={{ fontSize: '12px' }}>
                                                <th>#</th>
                                                <th>Entité</th>
                                                <th>Total</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {componentsData.map((comp, index) => (
                                                <tr key={index} style={{ fontSize: '12px' }}>
                                                    <td>{comp.rank}</td>
                                                    <td>{comp.entite}</td>
                                                    <td>{comp.total}</td>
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
                                    <th>#</th>
                                    <th>Responsable</th>
                                    <th>Total</th>
                                    
                                    </tr>
                                </thead>
                                <tbody>
                                    {lastIncidents.map((item, index) => (
                                    <tr key={index} style={{ fontSize: '12px' }}>
                                        <td>{item.rank}</td>
                                        <td>{item.resp}</td>
                                        <td>{item.total}</td>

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
        
         </Layout>
         );
}

export default Suivie;