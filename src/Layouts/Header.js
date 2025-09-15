import React, { useState } from 'react';
import * as RB from 'react-bootstrap';
import { FiLogOut } from 'react-icons/fi';
import { BiArrowBack } from 'react-icons/bi';
import { FiHome } from 'react-icons/fi';
import { useLocation, useNavigate } from 'react-router-dom';
import apGovtLogo from '../Images/ap-govt-logo.svg.png'; // Adjust path if needed
import '../CSSstyles/LoginForm.css'; // Your CSS file

function Header({ cusTreasId }) {
    const [showLogout, setShowLogout] = useState(false);
    const treasuryId = sessionStorage.getItem('treasuryId') || '';
    const navigate = useNavigate();
    const location = useLocation();
    const isLoginPage = location.pathname === '/LoginForm';

    const handleToggleLogout = () => setShowLogout((prev) => !prev);

    const handleLogout = (e) => {
        e.stopPropagation();
        sessionStorage.clear();
        navigate('/LoginForm');
    };

    const handleBack = () => {
        window.history.back();
    };

    const handleHome = () => {
        navigate('/');
    };

    if (isLoginPage) return null; // Hide header on login page if needed

    return (
        <RB.Container fluid className="p-0">
            <RB.Navbar collapseOnSelect expand="lg" fixed="top" className="HERB-Top-Nav shadow-sm bg-white px-3">
                <RB.Navbar.Brand className="d-flex align-items-center" style={{ gap: '1rem', cursor: 'pointer' }}>
                    <img src={apGovtLogo} alt="AP Logo" height="50" style={{ borderRadius: '6px', boxShadow: '0 2px 5px rgba(0,0,0,0.15)' }} />
                    <div className="company-name">
                        <h3 className="title_H">Andhra Pradesh New Project 2025</h3>
                        <h4 className="sub-title_H">Commissionerate of Higher Education</h4>
                    </div>
                </RB.Navbar.Brand>


                <RB.Navbar.Toggle aria-controls="responsive-navbar-nav" />
                <RB.Navbar.Collapse id="responsive-navbar-nav">
                    <RB.Nav className="me-auto">
                        {/* Left empty or add items if needed */}
                    </RB.Nav>

                    <RB.Nav className="align-items-center gap-3">
                        <RB.Nav.Link className="icon-size-header" onClick={handleBack} title="Back">
                            <BiArrowBack size={22} color="#ff0000" />
                        </RB.Nav.Link>

                        <RB.Nav.Link className="icon-size-header" onClick={handleHome} title="Home">
                            <FiHome size={22} color="#007bff" />
                        </RB.Nav.Link>


                        <div
                            className="treasury-id-container position-relative"
                            onClick={handleToggleLogout}
                            style={{ cursor: 'pointer', color: '#f3ececff' }}
                            title="Click to sign out"
                            tabIndex={0}
                            role="button"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') handleToggleLogout();
                            }}
                        >
                            Treasury ID: {treasuryId || cusTreasId || 'N/A'}

                            {showLogout && (
                                <div className="logout-container position-absolute" style={{ right: 0, background: '#fff', border: '1px solid #ddd', padding: '5px 10px', borderRadius: '4px', marginTop: '5px', zIndex: 1000 }}>
                                    <button
                                        onClick={handleLogout}
                                        className="logout-button btn btn-link p-0"
                                        aria-label="Sign out"
                                        style={{ color: '#dc3545', fontWeight: 'bold' }}
                                    >
                                        <FiLogOut style={{ marginRight: '5px' }} />
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    </RB.Nav>
                </RB.Navbar.Collapse>
            </RB.Navbar>
        </RB.Container>
    );
}

export default Header;
