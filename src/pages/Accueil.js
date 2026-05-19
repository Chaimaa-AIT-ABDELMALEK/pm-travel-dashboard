import React from 'react';
import { Link } from 'react-router-dom';

function Accueil() {
    return (
        <div style={styles.container}>
            <div style={styles.hero}>
                <h1 style={styles.title}>PM Travel Dashboard</h1>
                <p style={styles.subtitle}>
                    Plateforme de gestion et d'automatisation pour PM Travel Agency
                </p>
            </div>
            <div style={styles.modules}>
                <Link to="/prospection" style={styles.moduleCard}>
                    <div style={styles.moduleIcon}>🔍</div>
                    <h3 style={styles.moduleTitle}>Prospection B2B</h3>
                    <p style={styles.moduleDesc}>
                        Gestion des prospects collectés par le scraper Google Maps
                    </p>
                    <span style={styles.moduleStatus}>✅ Actif</span>
                </Link>
                <div style={{ ...styles.moduleCard, opacity: 0.5 }}>
                    <div style={styles.moduleIcon}>📧</div>
                    <h3 style={styles.moduleTitle}>Email Marketing</h3>
                    <p style={styles.moduleDesc}>
                        Campagnes email personnalisées avec Claude AI
                    </p>
                    <span style={{ ...styles.moduleStatus, background: '#f0f0f0', color: '#888' }}>
                        🔒 Module 2
                    </span>
                </div>
                <div style={{ ...styles.moduleCard, opacity: 0.5 }}>
                    <div style={styles.moduleIcon}>📱</div>
                    <h3 style={styles.moduleTitle}>Réseaux Sociaux</h3>
                    <p style={styles.moduleDesc}>
                        Publication automatique sur Instagram, Facebook, LinkedIn
                    </p>
                    <span style={{ ...styles.moduleStatus, background: '#f0f0f0', color: '#888' }}>
                        🔒 Module 3
                    </span>
                </div>
                <div style={{ ...styles.moduleCard, opacity: 0.5 }}>
                    <div style={styles.moduleIcon}>🤖</div>
                    <h3 style={styles.moduleTitle}>Agents IA</h3>
                    <p style={styles.moduleDesc}>
                        Orchestration des agents intelligents
                    </p>
                    <span style={{ ...styles.moduleStatus, background: '#f0f0f0', color: '#888' }}>
                        🔒 Module 4
                    </span>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: { padding: '2rem', fontFamily: 'Arial, sans-serif', background: '#fafafa', minHeight: '100vh' },
    hero: { textAlign: 'center', padding: '3rem 0 2rem' },
    title: { fontSize: '32px', fontWeight: '700', color: '#222', margin: '0 0 12px' },
    subtitle: { fontSize: '16px', color: '#888', margin: 0 },
    modules: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', maxWidth: '800px', margin: '0 auto' },
    moduleCard: { background: '#fff', border: '1px solid #eee', borderRadius: '12px', padding: '1.5rem', textDecoration: 'none', color: 'inherit', display: 'block', transition: 'box-shadow 0.2s' },
    moduleIcon: { fontSize: '32px', marginBottom: '12px' },
    moduleTitle: { fontSize: '18px', fontWeight: '600', color: '#222', margin: '0 0 8px' },
    moduleDesc: { fontSize: '13px', color: '#888', margin: '0 0 16px', lineHeight: 1.5 },
    moduleStatus: { fontSize: '12px', background: '#E1F5EE', color: '#085041', padding: '4px 12px', borderRadius: '20px', fontWeight: '500' }
};

export default Accueil;