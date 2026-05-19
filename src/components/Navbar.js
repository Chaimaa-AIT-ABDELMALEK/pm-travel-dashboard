import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
    const location = useLocation();

    const links = [
        { path: '/', label: '🏠 Accueil' },
        { path: '/prospection', label: '🔍 Prospection' },
    ];

    return (
        <nav style={styles.nav}>
            <div style={styles.logo}>
                <span style={styles.logoText}>PM Travel</span>
                <span style={styles.logoSub}>Dashboard</span>
            </div>
            <div style={styles.links}>
                {links.map(link => (
                    <Link
                        key={link.path}
                        to={link.path}
                        style={{
                            ...styles.link,
                            ...(location.pathname === link.path ? styles.linkActive : {})
                        }}
                    >
                        {link.label}
                    </Link>
                ))}
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        background: '#1D9E75',
        padding: '0 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '60px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    logo: {
        display: 'flex',
        flexDirection: 'column'
    },
    logoText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: '16px',
        lineHeight: 1
    },
    logoSub: {
        color: '#E1F5EE',
        fontSize: '11px',
        lineHeight: 1.4
    },
    links: {
        display: 'flex',
        gap: '8px'
    },
    link: {
        color: '#E1F5EE',
        textDecoration: 'none',
        padding: '6px 16px',
        borderRadius: '6px',
        fontSize: '14px',
        transition: 'background 0.2s'
    },
    linkActive: {
        background: 'rgba(255,255,255,0.2)',
        color: '#ffffff'
    }
};

export default Navbar;