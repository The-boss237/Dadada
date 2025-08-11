import React from 'react'
import { ChevronDown } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Outlet, Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import logo from '../images/logo.png';
import Layout from '../components/Layout';

function Sidebar() {
    const location = useLocation();

    const menuItems = [
        { icon: '📊', label: 'Dashboard AFS-ADI', path: '/', active: true },
        { icon: '📊', label: 'Dashboard AFS', path: '/afs', active: true },
        { icon: '📊', label: 'Dashboard ADI', path: '/adi', active: true },
        { icon: '📊', label: 'Dashboard POST MORTEM', path: '/postmortem', active: true },

    ];

    const incidentItems = [
        { icon: '👁️', label: 'Consultation', path: '/consultation', active: true },
        { icon: '✏️', label: 'Modification', path: '/modification', active: true },
        { icon: '👁️', label: 'Suivi des incidents', path: '/suivie', active: true },
        { icon: '❌', label: 'Status incohérent', path: '/incident/status', active: true },
        { icon: '🔔', label: 'Ajouter une Alerte', path: '/incident/alerte', active: true },
        { icon: '📊', label: 'Incidents Mensuel', path: '/incident/mensuel', active: true },
    ];

    const morningCheckItems = [
        { icon: '📊', label: 'Dashboard Morning Check', path: '/morning-check/dashboard' },
        { icon: '📁', label: 'Import File', path: '/morning-check/import' },
    ];

    const kpisItems = [
        { icon: '📊', label: 'APIs Applicatifs', path: '/kpis/api-applicatifs' },
    ];

    const userManagementItems = [
        { icon: '👥', label: 'Consultation', path: '/gestion-utilisateurs/consultation' },
        { icon: '👤', label: 'ADMIN', path: '/gestion-utilisateurs/admin' },
    ];

    // Fonction pour déterminer si un élément est actif
    const isItemActive = (path) => {
        return path === '/' 
            ? location.pathname === '/' 
            : location.pathname.startsWith(path);
    };

    return (
        <>
            {/* Sidebar */}
            <div className="bg-white shadow-sm sidebar-scroll" style={{ width: '220px', position: 'fixed', zIndex: 1000, left: 0, top: 0, bottom: 0 }}>
                <div className="p-3 border-bottom">
                    <div className="d-flex align-items-center mb-3">
                        <img src={logo} alt="Logo" className="me-2" style={{ width: '120px', height: '120px' }} />
                    </div>
                </div>

                <div className="p-3">
                    {/* Section Dashboard */}
                    <div className="mb-4">
                        <h6 className="text-muted mb-3" style={{ fontSize: '12px', fontWeight: '600' }}>
                            DASHBOARD INCIDENTS
                        </h6>
                        {menuItems.map((item, index) => (
                            <Link 
                                key={index} 
                                to={item.path} 
                                className="text-decoration-none"
                            >
                                <div 
                                    className={`d-flex align-items-center p-2 mb-1 rounded ${
                                        isItemActive(item.path) 
                                            ? 'bg-primary text-white' 
                                            : 'text-dark hover-bg-light'
                                    }`}
                                >
                                    <span className="me-2">{item.icon}</span>
                                    <span style={{ fontSize: '14px' }}>{item.label}</span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Section Incident */}
                    <div className="mb-4">
                        <h6 className="text-muted mb-3" style={{ fontSize: '12px', fontWeight: '600' }}>
                            INCIDENT
                        </h6>
                        {incidentItems.map((item, index) => (
                            <Link 
                                key={index} 
                                to={item.path} 
                                className="text-decoration-none"
                            >
                                <div 
                                    className={`d-flex align-items-center p-2 mb-1 rounded ${
                                        isItemActive(item.path) 
                                            ? 'bg-primary text-white' 
                                            : 'text-dark hover-bg-light'
                                    }`}
                                >
                                    <span className="me-2">{item.icon}</span>
                                    <span style={{ fontSize: '14px' }}>{item.label}</span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Section Morning Check */}
                    <div className="mb-4">
                        <h6 className="text-muted mb-3" style={{ fontSize: '12px', fontWeight: '600' }}>
                            MORNING CHECK
                        </h6>
                        {morningCheckItems.map((item, index) => (
                            <Link 
                                key={index} 
                                to={item.path} 
                                className="text-decoration-none"
                            >
                                <div 
                                    className={`d-flex align-items-center p-2 mb-1 rounded ${
                                        isItemActive(item.path) 
                                            ? 'bg-primary text-white' 
                                            : 'text-dark hover-bg-light'
                                    }`}
                                >
                                    <span className="me-2">{item.icon}</span>
                                    <span style={{ fontSize: '14px' }}>{item.label}</span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Section KPIS */}
                    <div className="mb-4">
                        <h6 className="text-muted mb-3" style={{ fontSize: '12px', fontWeight: '600' }}>
                            KPIS
                        </h6>
                        {kpisItems.map((item, index) => (
                            <Link 
                                key={index} 
                                to={item.path} 
                                className="text-decoration-none"
                            >
                                <div 
                                    className={`d-flex align-items-center p-2 mb-1 rounded ${
                                        isItemActive(item.path) 
                                            ? 'bg-primary text-white' 
                                            : 'text-dark hover-bg-light'
                                    }`}
                                >
                                    <span className="me-2">{item.icon}</span>
                                    <span style={{ fontSize: '14px' }}>{item.label}</span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Section Gestion Utilisateurs */}
                    <div className="mb-4">
                        <h6 className="text-muted mb-3" style={{ fontSize: '12px', fontWeight: '600' }}>
                            GESTION UTILISATEURS
                        </h6>
                        {userManagementItems.map((item, index) => (
                            <Link 
                                key={index} 
                                to={item.path} 
                                className="text-decoration-none"
                            >
                                <div 
                                    className={`d-flex align-items-center p-2 mb-1 rounded ${
                                        isItemActive(item.path) 
                                            ? 'bg-primary text-white' 
                                            : 'text-dark hover-bg-light'
                                    }`}
                                >
                                    <span className="me-2">{item.icon}</span>
                                    <span style={{ fontSize: '14px' }}>{item.label}</span>
                                    {item.label === 'ADMIN' && <ChevronDown size={16} className="ms-auto" />}
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Sidebar