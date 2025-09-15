import React from 'react';
import '../CSSstyles/LoginForm.css'; // Optional custom styles

function Sidebar() {
    return (
        <div className="d-flex flex-column flex-shrink-0 p-0 text-white bg-dark vh-100" style={{ width: '400px' }}>
            {/* Sidebar Header */}
            <a href="#" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
                <i className="bi bi-list me-2 fs-4"></i>
                <span className="fs-4">Contrast</span>
            </a>


            <hr />

            {/* Sidebar Menu */}
            <ul className="nav nav-pills flex-column mb-auto">
                <li className="nav-item">
                    <a href="#" className="nav-link text-white">
                        <i className="bi bi-columns-gap me-2"></i>
                        Dashboard
                    </a>
                </li>
                <li>
                    <a href="#" className="nav-link text-white">
                        <i className="bi bi-stickies me-2"></i>
                        Components
                    </a>
                </li>
                <li>
                    <a href="#" className="nav-link text-white">
                        <i className="bi bi-credit-card-2-front-fill me-2"></i>
                        Metrics
                    </a>
                </li>
            </ul>

            <hr />
        </div>
    );
}

export default Sidebar;
