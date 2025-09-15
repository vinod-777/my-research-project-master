// MainLayout.js
import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import '../CSSstyles/LoginForm.css';

function MainLayout({ children }) {
    return (
        <div className="main-layout">
            {/* Fixed Header */}
            <Header />

            <div className="layout-body">
                {/* Fixed Sidebar */}
                <div className="sidebar">
                    <Sidebar />
                </div>

                {/* Main Content */}
                <div className="layout-content">
                    {children}
                </div>
            </div>

            {/* Fixed/Sticky Footer */}
            <Footer />
        </div>
    );
}

export default MainLayout;
